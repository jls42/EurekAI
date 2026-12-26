import { addCostDelta } from './cost-utils';
import { captureAiKey, withAiHeaders } from './ai-fetch';
import { hashFile, findExistingDuplicate } from './source-dedup';
import { mergeSourceModerations, requestSourceModeration } from './moderation-gate';
import { syncConsigneAfterDelete } from './consigne';
import type { AppContext, AppState } from './app-context';
import type { Source } from '../../types';

type UploadResult = 'applied' | 'ignored' | 'failed' | 'duplicate';
type UploadSession = AppState['uploadSessions'][number];
type UploadFile = UploadSession['files'][number];

const TOAST_ERROR = 'toast.error';

/**
 * Session encore suivie : ni terminée et retirée, ni abandonnée avec son cours supprimé. Un import
 * CONTINUE tant que sa session vit, même si l'utilisateur change de cours (comme une génération) :
 * jusqu'en v1.7.11, changer de cours vidait les sessions et arrêtait l'import après le fichier en
 * cours d'envoi, sans rien dire (vécu le 2026-10-21 : 2 fichiers sur plusieurs importés).
 */
export function _isSessionAlive(ctx: AppContext, session: UploadSession): boolean {
  return ctx.uploadSessions.some((s: UploadSession) => s.id === session.id);
}

/**
 * Session vivante du cours affiché : ses résultats s'appliquent à l'écran (sources, sélection, coût,
 * toasts par fichier). Un import d'un autre cours continue sans toucher à l'écran courant.
 */
export function _isSessionActive(ctx: AppContext, session: UploadSession): boolean {
  return _isSessionAlive(ctx, session) && ctx.currentProjectId === session.projectId;
}

export async function _resolveHttpError(
  ctx: AppContext,
  session: UploadSession,
  res: Response,
): Promise<string | null> {
  try {
    const err = await res.json();
    if (!_isSessionAlive(ctx, session)) return null;
    return ctx.resolveError(err.error || res.statusText);
  } catch {
    if (!_isSessionAlive(ctx, session)) return null;
    return res.statusText;
  }
}

export function _applyUploadSuccess(
  ctx: AppContext,
  session: UploadSession,
  file: UploadFile,
  newSources: Source[],
) {
  file.file = null;
  file.status = 'done';
  void ctx.$nextTick(() => ctx.refreshIcons());
  // Import d'un autre cours : rien à afficher ici, ses sources et son coût seront relus au retour.
  if (!_isSessionActive(ctx, session)) return;
  // Retour sur le cours pendant l'import : selectProject a pu relire la source déjà persistée.
  const fresh = newSources.filter((n: Source) => !ctx.sources.some((s: Source) => s.id === n.id));
  ctx.sources.push(...fresh);
  ctx.selectedIds.push(...fresh.map((s: Source) => s.id));
  for (const s of fresh) addCostDelta(ctx, s.estimatedCost, 'sources/upload');
  if (newSources.some((s: Source) => s.moderation?.status === 'pending')) {
    setTimeout(() => {
      if (_isSessionActive(ctx, session)) void ctx.refreshModeration();
    }, 2000);
  }
}

export async function _handleUploadHttpError(
  ctx: AppContext,
  session: UploadSession,
  file: UploadFile,
  res: Response,
): Promise<UploadResult> {
  const resolved = await _resolveHttpError(ctx, session, res);
  if (resolved === null) return 'ignored';
  file.status = 'error';
  file.errorMsg = resolved;
  void ctx.$nextTick(() => ctx.refreshIcons());
  if (_isSessionActive(ctx, session))
    ctx.showToast(ctx.t(TOAST_ERROR, { error: resolved }), 'error');
  return 'failed';
}

export function _handleUploadException(
  ctx: AppContext,
  session: UploadSession,
  file: UploadFile,
  e: unknown,
): UploadResult {
  if (!_isSessionAlive(ctx, session)) return 'ignored';
  console.error('[sources:upload]', file.name, e);
  file.status = 'error';
  file.errorMsg = ctx.t('sources.uploadError.generic');
  void ctx.$nextTick(() => ctx.refreshIcons());
  if (_isSessionActive(ctx, session)) {
    ctx.showToast(ctx.t('toast.uploadError', { filename: file.name }), 'error');
  }
  return 'failed';
}

export async function _uploadSingleFile(
  this: AppContext,
  session: UploadSession,
  fileId: string,
): Promise<UploadResult> {
  if (!_isSessionAlive(this, session)) return 'ignored';
  const file = session.files.find((f: UploadFile) => f.id === fileId);
  if (!file?.file) return 'ignored';

  // Re-upload d'un fichier déjà marqué doublon = décision explicite « Importer quand même ».
  const forced = file.status === 'duplicate';
  file.status = 'uploading';
  file.errorMsg = null;
  void this.$nextTick(() => this.refreshIcons());

  const formData = new FormData();
  formData.append('files', file.file, file.name);
  // Langue et clé du lancement de l'import (même après un changement de profil), sinon celles
  // affichées (session créée sans elles).
  formData.append('lang', session.lang ?? this.locale);
  if (forced) formData.append('allowDuplicates', 'true');

  try {
    const res = await fetch(
      `/api/projects/${session.projectId}/sources/upload`,
      withAiHeaders({ method: 'POST', body: formData }, { keyOverride: session.aiKey }),
    );
    if (!_isSessionAlive(this, session)) return 'ignored';
    return await _handleUploadResponse(this, session, file, res);
  } catch (e: unknown) {
    return _handleUploadException(this, session, file, e);
  }
}

// Garde serveur : réponse { sources, failures, duplicates } quand le fichier est un doublon (OCR
// skippé). Sinon array nu (full success). On normalise AVANT le push (spread d'un objet = crash).
async function _handleUploadResponse(
  ctx: AppContext,
  session: UploadSession,
  file: UploadFile,
  res: Response,
): Promise<UploadResult> {
  if (!res.ok) return _handleUploadHttpError(ctx, session, file, res);
  const payload = await res.json();
  if (!_isSessionAlive(ctx, session)) return 'ignored';
  if (_responseHasDuplicate(payload, file.name)) {
    file.status = 'duplicate';
    void ctx.$nextTick(() => ctx.refreshIcons());
    return 'duplicate';
  }
  _applyUploadSuccess(ctx, session, file, _extractSources(payload));
  return 'applied';
}

/** Réponse upload normalisée : array nu (full success) ou objet { sources, failures, duplicates }. */
function _extractSources(payload: unknown): Source[] {
  if (Array.isArray(payload)) return payload as Source[];
  return (payload as { sources?: Source[] }).sources ?? [];
}

function _responseHasDuplicate(payload: unknown, filename: string): boolean {
  if (Array.isArray(payload)) return false;
  const dups = (payload as { duplicates?: Array<{ filename: string }> }).duplicates ?? [];
  return dups.some((d) => d.filename === filename);
}

export function _createUploadSession(
  ctx: AppContext,
  fileList: FileList,
  projectId: string,
): UploadSession | null {
  const sessionId = crypto.randomUUID();
  const files = Array.from(fileList).map((f) => ({
    id: crypto.randomUUID(),
    name: f.name,
    file: f,
    status: 'pending' as const,
    errorMsg: null as string | null,
  }));
  const projectName = ctx.currentProject?.meta.name ?? '';
  ctx.uploadSessions.push({
    id: sessionId,
    projectId,
    projectName,
    // Capturées au lancement : les fichiers restants partent avec la langue et la clé du profil
    // qui a lancé l'import, même s'il a changé entre-temps (clé '' = clé d'env, jamais l'active).
    lang: ctx.locale,
    aiKey: captureAiKey(),
    files,
    cleanupScheduled: false,
  });
  void ctx.$nextTick(() => ctx.refreshIcons());
  return ctx.uploadSessions.find((s: UploadSession) => s.id === sessionId) ?? null;
}

export interface UploadLoopOutcome {
  applied: number;
  failed: number;
  interrupted: boolean;
}

export async function _runUploadLoop(
  ctx: AppContext,
  session: UploadSession,
): Promise<UploadLoopOutcome> {
  let applied = 0;
  let failed = 0;
  let interrupted = false;
  // Un fichier à la fois, même si l'utilisateur change de cours ; arrêt seulement quand la session
  // disparaît (cours supprimé pendant l'import).
  for (const fileEntry of session.files) {
    // Pré-check client : un doublon déjà détecté n'est PAS uploadé (zéro coût OCR). L'utilisateur le
    // force via « Importer quand même » (retryFile) qui rappelle _uploadSingleFile avec allowDuplicates.
    if (fileEntry.status === 'duplicate') continue;
    // eslint-disable-next-line no-await-in-loop -- arrêt dès qu'une réponse est ignorée, cf. ci-dessus
    const result = await _uploadSingleFile.call(ctx, session, fileEntry.id);
    if (result === 'ignored') {
      interrupted = true;
      break;
    }
    if (result === 'applied') applied++;
    if (result === 'failed') failed++;
  }
  return { applied, failed, interrupted };
}

/**
 * Pré-check client (best-effort) : hash chaque fichier et marque 'duplicate' ceux qui dupliquent une
 * source existante ou un fichier antérieur du même lot. Statut transitoire 'hashing' pendant le calcul.
 * Si `crypto.subtle` est absent (hash null), aucun marquage : le garde serveur prend le relais.
 */
export async function _markClientDuplicates(
  ctx: AppContext,
  session: UploadSession,
): Promise<void> {
  const seen = new Set<string>();
  // Un fichier à la fois : `seen` repère les doublons du lot dans l'ordre, et le calcul s'arrête dès
  // que la session n'est plus active.
  for (const f of session.files) {
    if (!f.file) continue;
    f.status = 'hashing';
    void ctx.$nextTick(() => ctx.refreshIcons());
    // eslint-disable-next-line no-await-in-loop -- doublons du lot repérés dans l'ordre, cf. ci-dessus
    const hash = await hashFile(f.file);
    // Cours changé pendant le calcul : `ctx.sources` n'est plus celui du lot ; les fichiers restants
    // partent tels quels, la garde serveur repère les doublons.
    if (!_isSessionActive(ctx, session)) {
      f.status = 'pending';
      return;
    }
    const existing = findExistingDuplicate(hash, f.name, ctx.sources);
    const intraBatch = hash ? seen.has(hash) : false;
    if (existing || intraBatch) {
      f.status = 'duplicate';
    } else {
      f.status = 'pending';
      if (hash) seen.add(hash);
    }
  }
  void ctx.$nextTick(() => ctx.refreshIcons());
}

function _notifyDuplicates(ctx: AppContext, session: UploadSession): void {
  const n = session.files.filter((f: UploadFile) => f.status === 'duplicate').length;
  if (n > 0) ctx.showToast(ctx.t('sources.duplicateWarning', { n: String(n) }), 'warning');
}

// Import terminé pendant qu'un autre cours est affiché : un toast nomme le cours (nombre de fichiers
// ajoutés, puis en erreur) ; les détails restent dans la liste d'import de ce cours.
const notifyBackgroundUpload = (
  ctx: AppContext,
  outcome: UploadLoopOutcome,
  session: UploadSession,
) => {
  const project = session.projectName ?? '';
  if (outcome.applied > 0) {
    const params = { project, n: String(outcome.applied) };
    ctx.showToast(ctx.t('toast.importDoneIn', params), 'success');
  }
  if (outcome.failed > 0) {
    const params = { project, n: String(outcome.failed) };
    ctx.showToast(ctx.t('toast.importErrorsIn', params), 'warning');
  }
};

export function _maybeFinalizeUpload(
  ctx: AppContext,
  outcome: UploadLoopOutcome,
  session: UploadSession,
): void {
  if (outcome.interrupted) return;
  if (ctx.currentProjectId !== session.projectId) {
    notifyBackgroundUpload(ctx, outcome, session);
    return;
  }
  if (outcome.applied > 0) {
    ctx.showToast(ctx.t('toast.sourcesAdded'), 'success');
    _scheduleConsigneRefresh.call(ctx, session.projectId);
  }
}

export function _scheduleConsigneRefresh(this: AppContext, projectId: string) {
  setTimeout(() => {
    if (this.currentProjectId === projectId) void this.refreshConsigne();
  }, 3000);
}

export function _maybeCleanupSession(this: AppContext, sessionId: string) {
  const session = this.uploadSessions.find((s: UploadSession) => s.id === sessionId);
  if (!session || session.cleanupScheduled || session.files.length === 0) return;
  if (session.files.every((f: UploadFile) => f.status === 'done')) {
    session.cleanupScheduled = true;
    setTimeout(() => {
      this.uploadSessions = this.uploadSessions.filter((s: UploadSession) => s.id !== sessionId);
      void this.$nextTick(() => this.refreshIcons());
    }, 3000);
  }
}

// Statuts d'un fichier encore en cours d'import : 'hashing' = pré-check en cours. 'duplicate' = en
// attente de décision (Importer quand même / Ignorer) → PAS bloquant, exclu pour ne pas figer l'UI.
const UPLOADING_STATUSES: ReadonlySet<UploadFile['status']> = new Set([
  'pending',
  'hashing',
  'uploading',
]);

const sessionIsUploading = (session: UploadSession): boolean => {
  return session.files.some((f: UploadFile) => UPLOADING_STATUSES.has(f.status));
};

// ─────────────────────────────────────────────────────────────────────────────
// Helpers extraits de createSources.addText pour rester sous CCN 8 (Lizard).
// ─────────────────────────────────────────────────────────────────────────────

const startAddTextSession = function (state: AppContext, projectId: string): UploadSession | null {
  const sessionId = crypto.randomUUID();
  state.uploadSessions.push({
    id: sessionId,
    projectId,
    cleanupScheduled: false,
    files: [
      {
        id: crypto.randomUUID(),
        name: 'text',
        file: null,
        status: 'uploading' as const,
        errorMsg: null,
      },
    ],
  });
  return state.uploadSessions.find((s: UploadSession) => s.id === sessionId) ?? null;
};

const handleAddTextResponse = async function (
  state: AppContext,
  session: UploadSession,
  res: Response,
): Promise<void> {
  if (!_isSessionActive(state, session)) return;
  if (!res.ok) {
    const err = await res.json();
    if (!_isSessionActive(state, session)) return;
    state.showToast(
      state.t(TOAST_ERROR, { error: state.resolveError(err.error || res.statusText) }),
      'error',
    );
    return;
  }
  const source = await res.json();
  if (!_isSessionActive(state, session)) return;
  state.sources.push(source);
  state.selectedIds.push(source.id);
  state.textInput = '';
  state.showTextInput = false;
  state.showToast(state.t('toast.textAdded'), 'success');
  void state.$nextTick(() => state.refreshIcons());
  // Projet seulement : la session est déjà retirée (finally de runAddText) quand la relecture part,
  // et c'est elle qui enchaîne sur la consigne détectée en fond (followConsigneDetection).
  setTimeout(() => {
    if (state.currentProjectId === session.projectId) void state.refreshModeration();
  }, 2000);
};

const runAddText = async function (state: AppContext): Promise<void> {
  const text = state.textInput.trim();
  const projectId = state.currentProjectId;
  if (!text || !projectId) return;
  const session = startAddTextSession(state, projectId);
  if (!session) return;
  try {
    const res = await fetch(
      state.apiBase() + '/sources/text',
      withAiHeaders({
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, lang: state.locale }),
      }),
    );
    await handleAddTextResponse(state, session, res);
  } catch (e: unknown) {
    if (!_isSessionActive(state, session)) return;
    const msg = e instanceof Error ? e.message : String(e);
    state.showToast(state.t(TOAST_ERROR, { error: msg }), 'error', () => state.addText());
  } finally {
    state.uploadSessions = state.uploadSessions.filter((s: UploadSession) => s.id !== session.id);
  }
};

export function createSources() {
  return {
    // Imports du cours affiché (liste d'avancement) : ceux d'un autre cours continuent en arrière-plan
    // sans s'y montrer. MÉTHODE, pas getter : le `...createState()` de app() fige les getters.
    projectUploadSessions(this: AppContext): UploadSession[] {
      return this.uploadSessions.filter(
        (s: UploadSession) => s.projectId === this.currentProjectId,
      );
    },

    // Import du cours affiché en cours : bloc « Générer » masqué, « Ajouter » (texte) désactivé.
    // MÉTHODE : le getter `uploading` de createState était figé à false dans l'app réelle depuis #14
    // (`...createState()` copie la valeur d'un getter) ; ni l'un ni l'autre ne réagissaient.
    isUploading(this: AppContext): boolean {
      return this.uploadSessions.some(
        (s: UploadSession) => s.projectId === this.currentProjectId && sessionIsUploading(s),
      );
    },

    handleDrop(this: AppContext, e: DragEvent) {
      this.dragging = false;
      void this.handleFiles(e.dataTransfer?.files);
    },

    async handleFiles(this: AppContext, fileList: FileList | undefined | null) {
      const projectId = this.currentProjectId;
      if (!fileList || fileList.length === 0 || !projectId) return;
      const session = _createUploadSession(this, fileList, projectId);
      if (!session) return;
      await _markClientDuplicates(this, session);
      if (!_isSessionAlive(this, session)) return;
      const outcome = await _runUploadLoop(this, session);
      if (this.currentProjectId === projectId) _notifyDuplicates(this, session);
      _maybeFinalizeUpload(this, outcome, session);
      _maybeCleanupSession.call(this, session.id);
    },

    async retryFile(this: AppContext, sessionId: string, fileId: string) {
      const session = this.uploadSessions.find((s: UploadSession) => s.id === sessionId);
      if (!session) return;
      const file = session.files.find((f: UploadFile) => f.id === fileId);
      if (file?.status !== 'error' && file?.status !== 'duplicate') return;

      const result = await _uploadSingleFile.call(this, session, fileId);
      if (result === 'applied') {
        this.showToast(this.t('toast.sourcesAdded'), 'success');
        _scheduleConsigneRefresh.call(this, session.projectId);
      }
      _maybeCleanupSession.call(this, sessionId);
    },

    dismissFailedFile(this: AppContext, sessionId: string, fileId: string) {
      const session = this.uploadSessions.find((s: UploadSession) => s.id === sessionId);
      if (!session) return;
      const file = session.files.find((f: UploadFile) => f.id === fileId);
      if (file?.status !== 'error' && file?.status !== 'duplicate') return;

      session.files = session.files.filter((f: UploadFile) => f.id !== fileId);
      if (session.files.length === 0) {
        this.uploadSessions = this.uploadSessions.filter((s: UploadSession) => s.id !== sessionId);
      } else {
        _maybeCleanupSession.call(this, sessionId);
      }
      void this.$nextTick(() => this.refreshIcons());
    },

    async addText(this: AppContext) {
      await runAddText(this);
    },

    async deleteSource(this: AppContext, id: string) {
      await runDeleteSource(this, id);
    },

    openSourceDialog(this: AppContext, src: Source) {
      this.viewSource = src;
      this.viewSourceDraft = null;
      this.viewSourceError = '';
      // Chaque ouverture repart masquée (profil modéré, source non sûre) : révélation à refaire.
      this.revealedSourceIds = [];
      this.viewSourceMode = 'ocr';
      this.viewSourceZoom = 1;
      this.viewSourceRotation = this.viewSourceRotations[src.id] || 0;
      this.viewSourcePanX = 0;
      this.viewSourcePanY = 0;
      const dialog = document.querySelector('[x-ref="sourceDialog"]') as HTMLDialogElement;
      if (dialog) dialog.showModal();
      void this.$nextTick(() => this.refreshIcons());
    },

    zoomIn(this: AppContext) {
      this.viewSourceZoom = Math.min(3, this.viewSourceZoom + 0.25);
      this.viewSourcePanX = 0;
      this.viewSourcePanY = 0;
    },
    zoomOut(this: AppContext) {
      this.viewSourceZoom = Math.max(0.5, this.viewSourceZoom - 0.25);
      this.viewSourcePanX = 0;
      this.viewSourcePanY = 0;
    },
    resetZoom(this: AppContext) {
      this.viewSourceZoom = 1;
      this.viewSourceRotation = 0;
      if (this.viewSource) delete this.viewSourceRotations[this.viewSource.id];
      this.viewSourcePanX = 0;
      this.viewSourcePanY = 0;
    },
    rotateLeft(this: AppContext) {
      if (!this.viewSource) return;
      this.viewSourceRotation -= 90;
      this.viewSourceRotations[this.viewSource.id] = this.viewSourceRotation;
      this.viewSourcePanX = 0;
      this.viewSourcePanY = 0;
    },
    rotateRight(this: AppContext) {
      if (!this.viewSource) return;
      this.viewSourceRotation += 90;
      this.viewSourceRotations[this.viewSource.id] = this.viewSourceRotation;
      this.viewSourcePanX = 0;
      this.viewSourcePanY = 0;
    },

    startDrag(this: AppContext, e: MouseEvent | TouchEvent) {
      if (this.viewSourceZoom <= 1 && this.viewSourceRotation % 360 === 0) return;
      this.viewSourceDragging = true;
      const point = 'touches' in e ? e.touches[0] : e;
      this.viewSourceDragStart = { x: point.clientX, y: point.clientY };
      this.viewSourcePanStart = { x: this.viewSourcePanX, y: this.viewSourcePanY };
      e.preventDefault();
    },
    onDrag(this: AppContext, e: MouseEvent | TouchEvent) {
      if (!this.viewSourceDragging) return;
      const point = 'touches' in e ? e.touches[0] : e;
      this.viewSourcePanX =
        this.viewSourcePanStart.x + (point.clientX - this.viewSourceDragStart.x);
      this.viewSourcePanY =
        this.viewSourcePanStart.y + (point.clientY - this.viewSourceDragStart.y);
      e.preventDefault();
    },
    stopDrag(this: AppContext) {
      this.viewSourceDragging = false;
    },

    // Appelé aussi par l'événement `close` du <dialog> (Échap) : toute fermeture remasque le
    // contenu révélé, aperçu de la carte compris.
    closeSourceDialog(this: AppContext) {
      (this.$refs.sourceDialog as HTMLDialogElement | undefined)?.close();
      this.viewSource = null;
      this.viewSourceDraft = null;
      this.viewSourceError = '';
      this.revealedSourceIds = [];
    },

    revealSourceContent(this: AppContext, src: Source) {
      runRevealSourceContent(this, src);
    },

    async refreshModeration(this: AppContext, retries = 3) {
      await runRefreshModeration(this, retries);
    },

    canRecheckModeration,

    async recheckSourceModeration(this: AppContext, src: Source) {
      await runRecheckSourceModeration(this, src);
    },
  };
}

// Refus d'une suppression : code du corps (`{ error }`, ex. rate_limited), sinon le statut HTTP,
// traduit par resolveError.
const reportDeleteSourceError = async (state: AppContext, res: Response): Promise<void> => {
  const body: unknown = await res.json().catch(() => null);
  const code = (body as { error?: unknown } | null)?.error;
  const error = state.resolveError(typeof code === 'string' && code ? code : res.statusText);
  state.showToast(state.t(TOAST_ERROR, { error }), 'error');
};

// DELETE d'une source affichée du projet ouvert, null pour tout autre id : forme `if
// (allowedUrls.includes(url)) { fetch(url, …) }` reconnue par Codacy rule-node-ssrf (cf. confirm.ts).
const deleteSourceRequest = async (state: AppContext, id: string): Promise<Response | null> => {
  const allowedUrls = state.sources.map((s: Source) => state.apiBase() + '/sources/' + s.id);
  const url = state.apiBase() + '/sources/' + id;
  if (allowedUrls.includes(url)) {
    return await fetch(url, { method: 'DELETE' });
  }
  return null;
};

// Suppression d'une source, puis consigne resynchronisée sur la réponse (le serveur efface celle
// qui dépendait de la source), sauf si le projet a changé entre-temps. Refus du serveur (ex. 429) :
// source gardée et erreur traduite, jamais un faux « Source supprimée » ; 404 = déjà supprimée
// (autre onglet), retirée comme un succès.
const runDeleteSource = async function (state: AppContext, id: string): Promise<void> {
  const projectId = state.currentProjectId;
  const res = await deleteSourceRequest(state, id);
  if (!res) return;
  if (!res.ok && res.status !== 404) {
    await reportDeleteSourceError(state, res);
    return;
  }
  state.sources = state.sources.filter((s: Source) => s.id !== id);
  state.selectedIds = state.selectedIds.filter((sid: string) => sid !== id);
  if (state.currentProjectId === projectId) await syncConsigneAfterDelete(state, res);
  state.showToast(state.t('toast.sourceDeleted'), 'info');
};

// « Revérifier » : proposé pour une source en attente ou en erreur (statut affiché), profil modéré
// seulement — sans modération, aucune source ne bloque.
const canRecheckModeration = function (this: AppContext, src: Source): boolean {
  if (!this.currentProfile?.useModeration) return false;
  const status = this.moderationStatus(src);
  return status === 'pending' || status === 'error';
};

// « Afficher (parent) » dans l'encart d'une source masquée : PIN du profil COURANT via
// requireProfilePin (requireParentalAccess dépend d'editingProfile, null hors de l'Espace parent :
// il laisserait passer sans PIN) ; profil sans PIN → révélation directe. La source n'est révélée
// que si le dialogue la montre encore une fois le PIN vérifié (fermé entre-temps : rien).
const runRevealSourceContent = (state: AppContext, src: Source): void => {
  const profileId = state.currentProfile?.id;
  if (!profileId) return;
  state.requireProfilePin(profileId, () => {
    if (state.viewSource?.id !== src.id || state.revealedSourceIds.includes(src.id)) return;
    state.revealedSourceIds.push(src.id);
    void state.$nextTick(() => state.refreshIcons());
  });
};

// Même route que le pré-contrôle des générations, pour cette seule source ; bouton désactivé
// pendant la vérification. Échec (réseau, HTTP) : toast « Modération indisponible ».
const runRecheckSourceModeration = async function (state: AppContext, src: Source): Promise<void> {
  const projectId = state.currentProjectId;
  if (!projectId || state.recheckingSources[src.id]) return;
  state.recheckingSources[src.id] = true;
  state.showToast(state.t('moderation.checking'), 'info');
  try {
    const merged = await requestSourceModeration(state, projectId, [src.id]);
    if (!merged && state.currentProjectId === projectId) {
      state.showToast(state.t('moderation.error'), 'error');
    }
  } finally {
    delete state.recheckingSources[src.id];
  }
};

// Suite du suivi une fois les modérations relues : source encore en attente → nouvelle relecture
// (retries), plus aucune → relecture de la consigne (la détection de fond attend la vérification
// des sources, elle aboutit donc après : followConsigneDetection).
const continueModerationFollowUp = (
  state: AppContext,
  projectId: string,
  retries: number,
): void => {
  const hasPending = state.sources.some((s: Source) => s.moderation?.status === 'pending');
  if (!hasPending) {
    state.followConsigneDetection(projectId);
    return;
  }
  if (retries > 0) setTimeout(() => state.refreshModeration(retries - 1), 3000);
};

const runRefreshModeration = async function (state: AppContext, retries: number): Promise<void> {
  const projectId = state.currentProjectId;
  if (!projectId) return;
  try {
    // projectId vient de currentProjectId (state interne), pas d'input user direct.
    // Pas de whitelist applicable (set d'IDs dynamique). Pattern préexistant à
    // l'extraction de runRefreshModeration ; le taint analysis Codacy re-flag
    // après refactor (cf. CLAUDE.md effet secondaire taint sur cleanup).
    // nosemgrep
    const res = await fetch('/api/projects/' + projectId);
    if (!res.ok || state.currentProjectId !== projectId) return;
    const project: unknown = await res.json();
    mergeSourceModerations(state, (project as { sources: Source[] }).sources);
    void state.$nextTick(() => state.refreshIcons());
    continueModerationFollowUp(state, projectId, retries);
  } catch (e) {
    console.error('[sources] refreshModeration failed:', e);
  }
};
