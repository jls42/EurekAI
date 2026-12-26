import type { createState } from './state';
import type {
  Consigne,
  Generation,
  GenerationEvent,
  AutoRunEvent,
  PendingTrackerEntry,
  PodcastGeneration,
  PodcastLine,
  Profile,
  Source,
  StudyFiche,
  SummaryRegister,
} from '../../types';
import type { EventKey } from '../../helpers/event-bus';
import type { PersistedNotification } from './notifications';
import type { VoiceTarget } from './recorder';

export type AppState = ReturnType<typeof createState>;

type TFn = (key: string, params?: Record<string, string | number>) => string;

// Surcharges du body standard d'une génération : la version facile à lire (generateSimplified)
// vise les sources de la fiche d'origine (pré-contrôle de modération et pending compris), son
// registre et sa langue. Rejouées telles quelles par les réessais.
export interface GenerateExtraBody {
  sourceIds?: string[];
  register?: SummaryRegister;
  lang?: string;
}

export interface MetaPopoverConfig {
  title?: string;
  lines?: string[];
  lineClass?: string;
  footer?: string;
  footerClass?: string;
}

export interface CostPopoverItem {
  costBreakdown?: string[];
  usage?: { totalTokens?: number; callCount?: number };
  estimatedCost?: number;
}

export interface ItemWithRefs {
  sourceRefs?: string[];
  sourceRef?: string;
  source?: string;
}

type ToastAction = { label: string; fn: () => void; persistent?: boolean; projectId?: string };
type NotifSpec = {
  messageKey: string;
  params?: Record<string, string | number>;
  paramKeys?: Record<string, string>;
  projectId?: string;
};

export interface AppContext extends AppState {
  $nextTick(cb?: () => void): Promise<void>;
  // eslint-disable-next-line no-unused-vars, @typescript-eslint/no-unused-vars -- noms de params documentaires (Codacy n'honore pas argsIgnorePattern)
  $watch(property: string, callback: () => void): void;
  $refs: Record<string, HTMLElement | HTMLDialogElement | undefined>;
  t: TFn;
  locale: string;

  showToast(
    message: string,
    type?: string,
    retryFn?: (() => void) | null,
    action?: ToastAction | null,
    eventKey?: EventKey,
    notifSpec?: NotifSpec,
  ): void;
  dismissToast(id: number): void;

  refreshConsigne(): Promise<void>;
  detectConsigne(): Promise<void>;
  followConsigneDetection(projectId: string): void;

  refreshModeration(retries?: number): Promise<void>;
  handleFiles(fileList: FileList | null | undefined): Promise<void>;
  projectUploadSessions(): AppState['uploadSessions'];
  isUploading(): boolean;
  handleDrop(e: DragEvent): void;
  addText(): Promise<void>;
  deleteSource(id: string): Promise<void>;

  selectProfile(id: string): Promise<void>;
  loadMistralVoices?(): Promise<void>;
  requirePin(callback: (pin: string) => void): void;
  // eslint-disable-next-line no-unused-vars, @typescript-eslint/no-unused-vars -- noms de params documentaires (Codacy n'honore pas argsIgnorePattern)
  requireProfilePin(profileId: string, callback: () => void): void;
  confirmDelete(message: string, callback: () => void | Promise<void>): void;
  confirmAction(message: string, cta: string, callback: () => void | Promise<void>): void;
  openSettings(): void;
  setLocale(lang: string, skipProfileSync?: boolean): void;
  resetState(): void;
  loadProjects(): Promise<void>;
  applyProfileUpdate(id: string, updated: Profile): void;
  updateProfile(id: string, updates: Record<string, unknown>, signal?: AbortSignal): Promise<void>;
  autoSaveProfile(immediate?: boolean): void;
  autoSaveParental(): Promise<void>;
  applyThemeLive(): void;
  applyReadingComfortLive(): void;
  closePinDialog(): void;
  requireParentalAccess(callback: () => void): void;

  goToView(view: string): void;

  createProject(): Promise<void>;
  // Nom du cours affiché : son snapshot, sinon la liste des cours (ouverture en cours).
  currentProjectName(): string;
  selectProject(id: string): Promise<void>;
  deleteProject(id: string): Promise<void>;
  openLightbox(url: string): void;

  toggleRecording(): Promise<void>;
  startRecording(): Promise<void>;
  stopRecording(): void;
  // target : destination capturée au début de l'enregistrement (cours, clé, langue) ; absente =
  // cours affiché.
  uploadVoice(blob: Blob, target?: VoiceTarget): Promise<void>;

  checkMobile(): void;
  toggleTheme(): void;
  openSourceDialog(src: Source): void;
  revealSourceContent(src: Source): void;
  startSourceEdit(): void;
  cancelSourceEdit(): void;
  canSaveSourceEdit(): boolean;
  saveSourceEdit(): Promise<void>;

  loadProfiles(): Promise<void>;
  loadConfig(): Promise<void>;

  searchWeb(): Promise<void>;

  renderMarkdown(content: string): string;
  renderWithSources(content: string, gen: Generation): string;
  summaryData(gen: Generation): StudyFiche;

  sendChatMessage(): Promise<void>;
  clearChat(): Promise<void>;
  scrollChatBottom(): void;

  openSummaryDetail(gen: Generation): void;
  openGenerationDetail?(gen: Generation): void;

  startEditTitle(gen: Generation): void;
  saveTitle(gen: Generation): Promise<void>;
  deleteGen(gen: Generation): Promise<void>;

  translateEmotion(emotion: string): string;
  langToFlag(lang: string): string;
  podcastSpeakerName(gen: PodcastGeneration, line: PodcastLine): string;
  podcastSpeakerInitial(gen: PodcastGeneration, line: PodcastLine): string;
  podcastSpeakerTitle(gen: PodcastGeneration, line: PodcastLine): string;
  voiceLabel(voice: {
    id?: string;
    name?: string;
    speaker?: string;
    emotion?: string;
    lang?: string;
    langFull?: string;
  }): string;
  defaultVoiceOptionLabel(role: 'host' | 'guest', locale: string, profileId?: string): string;
  // eslint-disable-next-line no-unused-vars, @typescript-eslint/no-unused-vars -- nom de param documentaire dans une signature d'interface ; Codacy n'honore pas notre argsIgnorePattern
  modelPriceLabel(modelId: string): string;
  // eslint-disable-next-line no-unused-vars, @typescript-eslint/no-unused-vars -- idem
  modelOptionLabel(modelId: string): string;
  // eslint-disable-next-line no-unused-vars, @typescript-eslint/no-unused-vars -- idem
  selectedModelLabel(modelId: string, recommendedId: string): string;
  saveSettings(): Promise<void>;
  resetSettings(): Promise<void>;
  closeSettingsDialog(): void;
  // Clé Mistral navigateur (cf. src/app/api-key.ts + config.ts)
  mistralReady(): boolean;
  ttsReady(): boolean;
  // eslint-disable-next-line no-unused-vars, @typescript-eslint/no-unused-vars -- idem
  usesTts(type: string): boolean;
  // eslint-disable-next-line no-unused-vars, @typescript-eslint/no-unused-vars -- idem
  ttsBlocked(type: string): boolean;
  refreshKeyState(profileId?: string): Promise<void>;
  openApiKeyDialog(scope?: 'global' | 'profile'): void;
  closeApiKeyDialog(): void;
  saveApiKey(): Promise<void>;
  clearApiKey(scope: 'global' | 'profile'): Promise<void>;
  testApiKey(): Promise<void>;

  // sourceIds : sources visées explicitement (version facile à lire), sinon la sélection.
  blockedModerationSource(sourceIds?: readonly string[]): Source | null;
  blockedModerationStatus(sourceIds?: readonly string[]): string | null;
  moderationBlockedMessage(status: string | null, sourceIds?: readonly string[]): string;
  generate(type: string, extraBody?: GenerateExtraBody): Promise<void>;
  generateSimplified(gen: Generation): Promise<void>;
  generateAll(): Promise<void>;
  generateAuto(): Promise<void>;
  resumeAuto(projectId: string, runId: string, projectName: string): Promise<void>;
  generateVoice(gen: Generation, section?: string): Promise<void>;
  playSection(gen: Generation, section: string | null): void;
  playNextSection(gen: Generation): void;
  isBatchComplete(gen: Generation): boolean;
  initSummaryAudio(gen: Generation): void;
  _audioSectionOrder: readonly string[];

  // UI-only extended draft on profile editing (verified PIN held in memory)
  editingProfile: (Profile & { _verifiedPin?: string; hasPin?: boolean }) | null;

  // Private fields du mixin profiles (auto-save debounce + abort controller)
  _autoSaveTimer: ReturnType<typeof setTimeout> | null;
  _saveController: AbortController | null;

  generationsByType(type: string): Generation[];
  toggleGen(id: string): void;
  apiBase(): string;
  currentFlag(): string;
  langLabel(code: string): string;
  langFlag(code: string): string;
  iconChipClass(type: string): string;
  genIcon(type: string): string;
  genSources(gen: Generation): Source[];
  inferSourceType(src: Source): string;
  isOcrSource(src: Source): boolean;
  getOriginalFileUrl(src: Source): string | null;
  isImageFile(filename: string): boolean;
  isPdfFile(filename: string): boolean;
  sourceTypeIcon(src: Source): string;
  sourceTypeBadge(src: Source): string;
  sourceTypeBadgeColor(src: Source): string;
  consigneStatus(consigne: Consigne | null | undefined): 'failed' | 'ok' | null;
  consigneVisible(): boolean;
  ocrConfidenceTier(src: Source): string | null;
  ocrConfidenceColor(src: Source): string;
  ocrConfidencePercent(src: Source): string;
  ocrConfidenceIcon(src: Source): string;
  ocrConfidenceToneClass(src: Source): string;
  moderationStatus(src: Source): string | null;
  sourceContentMasked(src: Source): boolean;
  sourceMaskMessage(src: Source): string;
  moderationBadgeColor(src: Source): string;
  moderationBadgeIcon(src: Source): string;
  moderationBadgeIconClass(src: Source): string;
  moderationBadgeTitle(src: Source): string;
  moderationToneClass(src: Source): string;
  showMetaPopover(el: HTMLElement, config: MetaPopoverConfig): void;
  hideMetaPopover(): void;
  metaPopoverStyle(): string;
  showCostPopover(el: HTMLElement, item: CostPopoverItem): void;
  showOcrPopover(el: HTMLElement, src: Source): void;
  showModerationPopover(el: HTMLElement, src: Source): void;
  showProjectCostPopover(el: HTMLElement): void;
  toggleCostPopover(el: HTMLElement, item: CostPopoverItem): void;
  toggleOcrPopover(el: HTMLElement, src: Source): void;
  toggleModerationPopover(el: HTMLElement, src: Source): void;
  toggleProjectCostPopover(el: HTMLElement): void;
  costEntryLabel(route: string): string;
  stripMarkdown(text: string): string;
  resolveSourceRef(ref: string, allSources: Source[]): Source | undefined;
  itemSources(gen: Generation, item: ItemWithRefs): Source[];
  questionSources(gen: Generation, q: ItemWithRefs): Source[];
  flashcardSource(gen: Generation, fc: ItemWithRefs): Source[];
  referencedSourceNums(gen: Generation): Set<number>;
  isSourceReferenced(gen: Generation, srcIdx: number): boolean;
  genColor(type: string): string;
  recentGenerations(): Generation[];
  dashboardStats(): Record<string, number>;
  projectColor(index: number): string;
  isGenerating(): boolean;
  activeGenerations(): Array<{ key: string; label: string; color: string; icon: string }>;
  hasPendingOfType(type: string): boolean;
  isLoading(type: string): boolean;
  upsertGenerationById(gen: Generation): boolean;
  resetSession(): void;
  profileNotifications(): PersistedNotification[];
  unreadNotificationsCount(): number;
  markAllNotificationsRead(): void;
  markNotificationRead(eventKey: EventKey): void;
  navigateToNotification(notif: PersistedNotification): Promise<void>;
  clearProfileNotifications(): void;
  notificationMessage(notif: PersistedNotification): string;
  formatRelativeTime(iso: string): string;
  applyGenerationEvent(event: GenerationEvent): void;
  applyAutoRunEvent(event: AutoRunEvent): void;
  reconcilePendings(projectId: string, reconcileStartedAt: string): Promise<void>;
  hydratePendingByIdFromTracker(tracker: PendingTrackerEntry[]): void;
  mergeReconciledGenerations(generations: Generation[], cutoff: number): void;
  backfillCompletedNotifs(
    generations: Generation[],
    cutoff: number,
    profileId: string,
    projectId: string,
  ): void;
  backfillTerminalNotifs(
    tracker: PendingTrackerEntry[],
    cutoff: number,
    profileId: string,
    projectId: string,
  ): void;
  startPendingsStream(projectId: string): Promise<void>;
  stopPendingsStream(): void;
  getActivityScores(): Array<{
    gen: Generation;
    lastScore: number;
    total: number;
    attempts: number;
  }>;
  resolveError(error: string): string;
  refreshIcons(): void;
  formatDuration(seconds: number): string;
  avatarStyle(key: string): string;
  initGenProps(gen: Generation): void;
  flaggedCategories(src: Source): string[];
  flaggedCategoryLabels(src: Source): string;
  defaultModerationCategories(ageGroup: string): string[];
}
