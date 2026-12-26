/**
 * Correction du texte d'une source depuis son dialogue (mot mal lu par l'OCR, faute de frappe) :
 * PUT /sources/:sid. `viewSourceDraft` non nul = correction en cours ; le dialogue ne se ferme alors
 * que par « Annuler » ou « Sauvegarder », pour ne pas perdre un long texte sur un Échap.
 */
import type { Source } from '../../types';
import type { AppContext } from './app-context';
import { withAiHeaders } from './ai-fetch';

// La détection de consigne repart côté serveur : relue une fois, comme après un import.
const CONSIGNE_REFRESH_MS = 3000;

const resetEdit = (state: AppContext): void => {
  state.viewSourceDraft = null;
  state.viewSourceError = '';
};

const startEdit = (state: AppContext): void => {
  const src = state.viewSource;
  if (!src || state.sourceContentMasked(src)) return;
  state.viewSourceDraft = src.markdown;
  state.viewSourceError = '';
  // Document à côté du texte quand l'écran le permet : on corrige en regardant la photo.
  const canCompare = state.isOcrSource(src) && !!state.getOriginalFileUrl(src) && !state.isMobile;
  state.viewSourceMode = canCompare ? 'compare' : 'ocr';
  if (canCompare) state.viewSourceCompareVertical = false;
  void state.$nextTick(() => state.refreshIcons());
};

const isDraftSavable = (state: AppContext): boolean => {
  const draft = state.viewSourceDraft?.trim();
  return !!draft && !state.viewSourceSaving && draft !== state.viewSource?.markdown.trim();
};

// PUT d'une source affichée du projet ouvert, null pour tout autre id : forme `if
// (allowedUrls.includes(url)) { fetch(url, …) }` reconnue par Codacy rule-node-ssrf (cf. confirm.ts).
const putSourceText = async (
  state: AppContext,
  id: string,
  text: string,
): Promise<Response | null> => {
  const allowedUrls = state.sources.map((s: Source) => state.apiBase() + '/sources/' + s.id);
  const url = state.apiBase() + '/sources/' + id;
  if (allowedUrls.includes(url)) {
    return await fetch(
      url,
      withAiHeaders({
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, lang: state.locale }),
      }),
    );
  }
  return null;
};

const errorCodeOf = async (res: Response): Promise<string> => {
  const body: unknown = await res.json().catch(() => null);
  const code = (body as { error?: unknown } | null)?.error;
  return typeof code === 'string' && code ? code : res.statusText;
};

const applySaved = (state: AppContext, saved: Source, projectId: string): void => {
  state.sources = state.sources.map((s: Source) => (s.id === saved.id ? saved : s));
  if (state.viewSource?.id === saved.id) {
    state.viewSource = saved;
    resetEdit(state);
  }
  void state.$nextTick(() => state.refreshIcons());
  setTimeout(() => {
    if (state.currentProjectId === projectId) void state.refreshConsigne();
  }, CONSIGNE_REFRESH_MS);
};

// Cours changé pendant l'enregistrement : la réponse ne concerne plus l'écran, rien n'est appliqué.
const sendEdit = async (state: AppContext, id: string, text: string): Promise<void> => {
  const projectId = state.currentProjectId;
  const res = await putSourceText(state, id, text);
  if (!res || !projectId || state.currentProjectId !== projectId) return;
  if (res.ok) {
    applySaved(state, (await res.json()) as Source, projectId);
    return;
  }
  state.viewSourceError = state.resolveError(await errorCodeOf(res));
};

const saveEdit = async (state: AppContext): Promise<void> => {
  const id = state.viewSource?.id;
  const text = state.viewSourceDraft?.trim();
  if (!id || !text || !isDraftSavable(state)) return;
  state.viewSourceSaving = true;
  state.viewSourceError = '';
  try {
    await sendEdit(state, id, text);
  } catch (e: unknown) {
    state.viewSourceError = e instanceof Error ? e.message : String(e);
  } finally {
    state.viewSourceSaving = false;
  }
};

export function createSourceEdit() {
  return {
    startSourceEdit(this: AppContext) {
      startEdit(this);
    },
    cancelSourceEdit(this: AppContext) {
      if (!this.viewSourceSaving) resetEdit(this);
    },
    canSaveSourceEdit(this: AppContext): boolean {
      return isDraftSavable(this);
    },
    async saveSourceEdit(this: AppContext) {
      await saveEdit(this);
    },
  };
}
