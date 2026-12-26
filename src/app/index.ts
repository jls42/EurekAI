/* eslint-disable
   @typescript-eslint/no-misused-promises,
   @typescript-eslint/no-unsafe-assignment,
   @typescript-eslint/no-unsafe-member-access
   --
   Codacy lance ESLint avec un typage Alpine incomplet; lint:ci local reste type-aware. */
import { createState } from './state';
import { createI18n } from './i18n';
import { createHelpers } from './helpers';
import { createNavigation } from './navigation';
import { createToast } from './toast';
import { createSession } from './session';
import { createPendingsStream } from './sse-pendings';
import { createConfirm } from './confirm';
import { createProfiles } from './profiles';
import { createProjects } from './projects';
import { createConfig } from './config';
import { createSources } from './sources';
import { createSourceEdit } from './source-edit';
import { createRecorder } from './recorder';
import { createWebsearch } from './websearch';
import { createConsigne } from './consigne';
import { createGenerate } from './generate';
import { createGenerations } from './generations';
import { createChat } from './chat';
import { createRender } from './render';
import { watchViewMedia } from './view-media';
import type { AppContext } from './app-context';

export function app() {
  return {
    ...createState(),
    ...createI18n(),
    ...createHelpers(),
    ...createNavigation(),
    ...createToast(),
    ...createSession(),
    ...createPendingsStream(),
    ...createConfirm(),
    ...createProfiles(),
    ...createProjects(),
    ...createConfig(),
    ...createSources(),
    ...createSourceEdit(),
    ...createRecorder(),
    ...createWebsearch(),
    ...createConsigne(),
    ...createGenerate(),
    ...createGenerations(),
    ...createChat(),
    ...createRender(),

    async init(this: AppContext) {
      document.documentElement.dataset.theme = this.theme;
      // Vue quittée : son coupé, position gardée (vues en x-show, jamais retirées du DOM).
      watchViewMedia(this);

      this.checkMobile();
      let resizeTimeout: ReturnType<typeof setTimeout>;
      window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => this.checkMobile(), 150);
      });

      document.addEventListener('click', (event) => {
        const target = event.target;
        if (!(target instanceof Element)) return;
        const badge = target.closest('[data-source-id]');
        if (!badge) return;
        const id = (badge as HTMLElement).dataset.sourceId;
        if (!id) return;
        const src = this.sources.find((source) => source.id === id);
        if (src) this.openSourceDialog(src);
      });

      await this.loadProfiles();
      await this.loadConfig();

      // Onboarding clé Mistral : aucune clé effective (env absente ET pas de clé
      // navigateur pour le profil actif) → ouvre le gate de saisie. Les switches de
      // profil ultérieurs ne re-spamment pas le modal (boutons grisés + Réglages).
      if (this.currentProfile && !this.mistralReady()) {
        this.openApiKeyDialog('global');
      }

      void this.$nextTick(() => this.refreshIcons());
    },
  };
}
