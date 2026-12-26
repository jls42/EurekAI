import { UI_LANGUAGES } from '../i18n/languages';
import type {
  Consigne,
  Generation,
  Profile,
  ProjectData,
  ProjectMeta,
  Source,
  ChatMessage,
  PendingTrackerEntry,
  AutoRun as ServerAutoRun,
} from '../../types';
import type { EventKey } from '../../helpers/event-bus';
import type { Toast } from './toast';

const PROFILE_AVATARS = Array.from({ length: 20 }, (_, i) => String(i));

// Catégories de navigation/génération — extraites pour limiter la longueur
// de createState() (warning Codacy `Method has X lines of code`).
const CATEGORIES_DEFAULT: ReadonlyArray<{
  key: string;
  labelKey: string;
  icon: string;
  color: string;
}> = [
  {
    key: 'dashboard',
    labelKey: 'nav.dashboard',
    icon: 'layout-grid',
    color: 'var(--color-primary)',
  },
  { key: 'sources', labelKey: 'nav.sources', icon: 'upload-cloud', color: 'var(--color-accent)' },
  { key: 'chat', labelKey: 'nav.chat', icon: 'message-circle', color: 'var(--color-primary)' },
  { key: 'summary', labelKey: 'nav.summary', icon: 'file-text', color: 'var(--color-gen-summary)' },
  {
    key: 'flashcards',
    labelKey: 'nav.flashcards',
    icon: 'layers',
    color: 'var(--color-gen-flashcards)',
  },
  { key: 'quiz', labelKey: 'nav.quiz', icon: 'brain', color: 'var(--color-gen-quiz)' },
  {
    key: 'quiz-vocal',
    labelKey: 'nav.quiz-vocal',
    icon: 'mic',
    color: 'var(--color-gen-quizvocal)',
  },
  {
    key: 'podcast',
    labelKey: 'nav.podcast',
    icon: 'headphones',
    color: 'var(--color-gen-podcast)',
  },
  {
    key: 'fill-blank',
    labelKey: 'nav.fill-blank',
    icon: 'pencil-line',
    color: 'var(--color-gen-fillblank)',
  },
  {
    key: 'dictation',
    labelKey: 'nav.dictation',
    icon: 'spell-check',
    color: 'var(--color-gen-dictation)',
  },
  { key: 'image', labelKey: 'nav.image', icon: 'image', color: 'var(--color-gen-image)' },
];

const initialTheme = (): 'dark' | 'light' => {
  const t = localStorage.getItem('sf-theme');
  if (t === 'dark' || t === 'light') return t;
  return globalThis.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

// Sections du state Alpine extraites en helpers pour rester sous le seuil
// Codacy "Method has X lines of code". Aucun getter ici : un spread (`...initSourceState()`, puis
// `...createState()` dans app()) copie la VALEUR d'un getter, pas le descripteur. L'état calculé
// lu par un gabarit est une méthode (`isUploading()`, `projectUploadSessions()` : sources.ts).

const initProfileState = () => ({
  profiles: [] as Profile[],
  currentProfile: null as Profile | null,
  showProfilePicker: false,
  showProfileForm: false,
  editingProfile: null as Profile | null,
  newProfileName: '',
  newProfileAge: '',
  newProfileAvatar: '0',
  newProfileLocale: 'fr',
  profileAvatars: PROFILE_AVATARS,
});

// projectLoading : ouverture d'un cours en cours (selectProject), son snapshot n'est pas arrivé ;
// l'écran montre le cours choisi et un chargement, jamais l'état vide ni le contenu du cours
// précédent. projectLoadController : celui de cette ouverture, aborté quand une autre la supplante
// (autre cours, autre profil, cours supprimé : resetSession).
const initProjectState = () => ({
  projects: [] as ProjectMeta[],
  currentProjectId: null as string | null,
  currentProject: null as ProjectData | null,
  projectLoading: false,
  projectLoadController: null as AbortController | null,
  newProjectName: '',
  showNewProject: false,
});

type UploadSession = {
  id: string;
  projectId: string;
  // Nom du cours au lancement : le toast de fin d'un import en arrière-plan le cite, même si un
  // autre profil (donc une autre liste de projets) est affiché entre-temps.
  projectName?: string;
  // Langue et clé Mistral capturées au lancement (captureAiKey, '' = clé d'env) : les fichiers
  // restants partent avec celles du profil qui a lancé l'import, même après un changement de profil.
  lang?: string;
  aiKey?: string;
  cleanupScheduled: boolean;
  files: Array<{
    id: string;
    name: string;
    file: File | null;
    status: 'pending' | 'hashing' | 'uploading' | 'done' | 'duplicate' | 'error';
    errorMsg: string | null;
  }>;
};

// Lot Auto suivi par cet onglet, par cours (cf. auto-runs.ts) : le lot vit sur le serveur, l'onglet
// garde son dernier état connu (`run`, null pendant le lancement) et ce qu'il en a déjà fait.
type AutoRun = {
  runId: string;
  run: ServerAutoRun | null;
  // Cours et profil au lancement : toast de fin hors écran qui nomme le cours, et rien si le
  // profil a changé entre-temps.
  projectName: string;
  profileId: string | null;
  // Lancé (ou rejoint) par cet onglet : il le sonde quand un autre cours est affiché.
  launchedHere: boolean;
  // Annulé depuis cet onglet : pas de second message à l'arrivée de l'état « annulé ».
  cancelledHere: boolean;
  // Coût de l'analyse déjà compté (ou compris dans le total relu sur le serveur).
  analysisCostCounted: boolean;
};

// Génération simple déjà envoyée : son cours et son contrôleur (épargné par resetSession, cf.
// single-runs.ts).
type SingleRun = {
  projectId: string;
  controller: AbortController;
};

const initSourceState = () => ({
  sources: [] as Source[],
  selectedIds: [] as string[],
  // Sources dont la vérification « Revérifier » est en cours (bouton désactivé), par id.
  recheckingSources: {} as Record<string, boolean>,
  uploadSessions: [] as UploadSession[],
  dragging: false,
  viewSource: null as Source | null,
  viewSourceMode: 'ocr' as string,
  viewSourceZoom: 1,
  viewSourceRotation: 0,
  viewSourceRotations: {} as Record<string, number>,
  viewSourceDragging: false,
  viewSourceDragStart: { x: 0, y: 0 },
  viewSourcePanX: 0,
  viewSourcePanY: 0,
  viewSourcePanStart: { x: 0, y: 0 },
  viewSourceCompareVertical: true,
  // Correction du texte (source-edit.ts) : null = lecture.
  viewSourceDraft: null as string | null,
  viewSourceSaving: false,
  viewSourceError: '',
  // Sources dont un parent a révélé le contenu masqué (profil modéré, source non sûre), pour
  // l'ouverture en cours du dialogue source seulement : vidé à sa fermeture et par resetSession,
  // jamais persisté.
  revealedSourceIds: [] as string[],
  textInput: '',
  webQuery: '',
  scrapeMode: 'auto' as 'auto' | 'readability' | 'lightpanda',
  showTextInput: false,
  showWebInput: false,
  _metaPopoverPos: null as DOMRect | null,
  _metaPopoverAnchor: null as HTMLElement | null,
  _metaPopoverShownAt: 0,
  _metaPopoverTitle: '',
  _metaPopoverLines: [] as string[],
  _metaPopoverLineClass: 'text-text-secondary',
  _metaPopoverFooter: '',
  _metaPopoverFooterClass: 'text-text-primary',
});

const initVoiceState = () => ({
  recording: false,
  recorder: null as MediaRecorder | null,
  recordingDuration: 0,
  recordingTimer: null as ReturnType<typeof setInterval> | null,
});

const initConsigneState = () => ({
  consigne: null as Consigne | null,
  consigneLoading: false,
  useConsigne: true,
});

const initGenerationState = () => ({
  generateCount: 10,
  countOptions: [10, 20, 30, 42, 50],
  generations: [] as Generation[],
  openGens: {} as Record<string, boolean>,
  editingTitle: null as string | null,
  editTitleValue: '',
  loading: {
    summary: false,
    flashcards: false,
    quiz: false,
    podcast: false,
    'quiz-vocal': false,
    image: false,
    'fill-blank': false,
    dictation: false,
    auto: false,
    all: false,
    voice: false,
    websearch: false,
  } as Record<string, boolean>,
  // abortControllers indexés par type (legacy) coexiste avec abortControllersByGid
  // (par gid UUID v4) qui permet le cancel ciblé d'un pending précis quand plusieurs
  // pendings du même type coexistent.
  abortControllers: {} as Record<string, AbortController>,
});

// --- Pending lifecycle ---
// pendingById = source de vérité pour les 7 Generation persistées (multi-pendings
// même type possibles : multi-onglets, étapes d'un Auto en parallèle). Hydraté depuis
// project.results.pendingTracker au selectProject + via events SSE.
// shownToastEventKeys = dédup toast UI per-tab (mémoire onglet, non persistée).
// Combiné avec appendNotification (dédup persistée localStorage), garantit qu'un
// même eventKey produit max 1 toast UI par onglet ET max 1 notif persistée cross-tabs.
// crossTabSyncBroken = flag UI public si le bridge cross-tab basé sur l'API
// privée Alpine `_x_dataStack` casse après upgrade. Posé via event DOM.
// notificationsVersion = compteur incrémenté à chaque appendNotification réussi
// pour déclencher la reactivity Alpine sur la cloche header.
// launchingByType = lancements réservés par l'anti-flood pendant le pré-contrôle de modération,
// avant que leur pending optimiste existe (cf. reserveLaunch, generate.ts).
// autoRuns = générations automatiques en cours, par cours : elles continuent quand on change de
// cours ou de profil (ni resetSession ni resetState ne les touchent, cf. auto-runs.ts).
// singleRuns = générations simples déjà envoyées, par gid : même règle (cf. single-runs.ts).
const initPendingLifecycleState = () => ({
  pendingById: {} as Record<string, PendingTrackerEntry>,
  launchingByType: {} as Record<string, number>,
  autoRuns: {} as Record<string, AutoRun>,
  singleRuns: {} as Record<string, SingleRun>,
  abortControllersByGid: {} as Record<string, AbortController>,
  shownToastEventKeys: new Set<EventKey>(),
  crossTabSyncBroken: false,
  notificationsVersion: 0,
});

type MistralVoice = {
  id: string;
  name: string;
  languages: string[];
  gender?: string;
  tags?: string[];
  speaker: string;
  emotion: string;
  lang: string;
  langFull: string;
};

const initSettingsState = () => ({
  showSettings: false,
  apiStatus: { mistral: false, ttsAvailable: false, voiceCacheReady: false, requireUserKey: false },
  // Clé Mistral navigateur (cf. src/app/api-key.ts). Champs RÉACTIFS : les gates
  // mistralReady()/ttsReady() en dépendent, mutés au boot/save/clear/switch profil.
  hasMistralKey: false,
  keyStorageDegraded: false,
  showApiKeyDialog: false,
  apiKeyInput: '',
  apiKeyScope: 'global' as 'global' | 'profile',
  apiKeyConsentClear: false,
  keyTestStatus: '' as '' | 'testing' | 'ok' | 'invalid' | 'quota' | 'network' | 'missing',
  allModerationCategories: [] as string[],
  moderationDefaults: {} as Record<string, string[]>,
  mistralVoicesList: [] as MistralVoice[],
  configDraft: {
    models: {
      summary: '',
      flashcards: '',
      quiz: '',
      podcast: '',
      translate: '',
      ocr: '',
      stt: '',
      quizVerify: '',
      chat: '',
    },
    ttsModel: '',
  },
});

const initNavigationState = () => ({
  sidebarOpen: false,
  sidebarCollapsed: false,
  mobileTab: 'magic',
  isMobile: false,
  activeView: 'dashboard',
});

// chatInFlight : cours dont un message attend la réponse du tuteur (chat-in-flight.ts). Ni
// resetSession ni resetState n'y touchent : au retour sur le cours, chatLoading est rétabli.
const initChatState = () => ({
  chatMessages: [] as ChatMessage[],
  chatInput: '',
  chatLoading: false,
  chatInFlight: {} as Record<string, true>,
});

const initDialogState = () => ({
  toasts: [] as Toast[],
  toastCounter: 0,
  confirmCallback: null as (() => void | Promise<void>) | null,
  confirmTarget: '',
  confirmMessage: '',
  confirmCta: '',
  confirmTrigger: null as HTMLElement | null,
  newProfilePin: '',
  newProfilePinConfirm: '',
  pinVerifyInput: '',
  pinVerifyCallback: null as ((pin: string) => void) | null,
  showPinDialog: false,
});

export function createState() {
  return {
    uiLanguages: UI_LANGUAGES,
    ...initProfileState(),
    ...initProjectState(),
    ...initSourceState(),
    ...initVoiceState(),
    ...initConsigneState(),
    ...initGenerationState(),
    ...initPendingLifecycleState(),
    ...initSettingsState(),
    theme: initialTheme(),
    ...initNavigationState(),
    ...initChatState(),
    categories: CATEGORIES_DEFAULT.map((c) => ({ ...c })),
    lightboxUrl: '',
    ...initDialogState(),
  };
}
