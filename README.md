<p align="center">
  <img src="public/assets/logo.webp" alt="EurekAI Logo" width="120" />
</p>

<h1 align="center">EurekAI</h1>

<p align="center">
  <strong>Transforme n'importe quel contenu en expérience d'apprentissage interactive — propulsé par <a href="https://mistral.ai">Mistral AI</a>.</strong>
</p>

<p align="center">
  <a href="README-en.md">🇬🇧 English</a> · <a href="README-es.md">🇪🇸 Español</a> · <a href="README-pt.md">🇧🇷 Português</a> · <a href="README-de.md">🇩🇪 Deutsch</a> · <a href="README-it.md">🇮🇹 Italiano</a> · <a href="README-nl.md">🇳🇱 Nederlands</a> · <a href="README-ar.md">🇸🇦 العربية</a><br>
  <a href="README-hi.md">🇮🇳 हिन्दी</a> · <a href="README-zh.md">🇨🇳 中文</a> · <a href="README-ja.md">🇯🇵 日本語</a> · <a href="README-ko.md">🇰🇷 한국어</a> · <a href="README-pl.md">🇵🇱 Polski</a> · <a href="README-ro.md">🇷🇴 Română</a> · <a href="README-sv.md">🇸🇪 Svenska</a>
</p>

<p align="center">
  <a href="https://www.youtube.com/watch?v=_b1TQz2leoI"><img src="https://img.shields.io/badge/▶️_Voir_la_démo-YouTube-red?style=for-the-badge&logo=youtube" alt="Démo YouTube"></a>
</p>

<h4 align="center">📊 Qualité du code</h4>

<p align="center">
  <a href="https://sonarcloud.io/summary/new_code?id=jls42_EurekAI"><img src="https://sonarcloud.io/api/project_badges/measure?project=jls42_EurekAI&metric=alert_status" alt="Quality Gate"></a>
  <a href="https://sonarcloud.io/summary/new_code?id=jls42_EurekAI"><img src="https://sonarcloud.io/api/project_badges/measure?project=jls42_EurekAI&metric=security_rating" alt="Security Rating"></a>
  <a href="https://sonarcloud.io/summary/new_code?id=jls42_EurekAI"><img src="https://sonarcloud.io/api/project_badges/measure?project=jls42_EurekAI&metric=reliability_rating" alt="Reliability Rating"></a>
  <a href="https://sonarcloud.io/summary/new_code?id=jls42_EurekAI"><img src="https://sonarcloud.io/api/project_badges/measure?project=jls42_EurekAI&metric=sqale_rating" alt="Maintainability Rating"></a>
</p>
<p align="center">
  <a href="https://sonarcloud.io/summary/new_code?id=jls42_EurekAI"><img src="https://sonarcloud.io/api/project_badges/measure?project=jls42_EurekAI&metric=coverage" alt="Coverage"></a>
  <a href="https://sonarcloud.io/summary/new_code?id=jls42_EurekAI"><img src="https://sonarcloud.io/api/project_badges/measure?project=jls42_EurekAI&metric=vulnerabilities" alt="Vulnerabilities"></a>
  <a href="https://sonarcloud.io/summary/new_code?id=jls42_EurekAI"><img src="https://sonarcloud.io/api/project_badges/measure?project=jls42_EurekAI&metric=code_smells" alt="Code Smells"></a>
  <a href="https://sonarcloud.io/summary/new_code?id=jls42_EurekAI"><img src="https://sonarcloud.io/api/project_badges/measure?project=jls42_EurekAI&metric=ncloc" alt="Lines of Code"></a>
</p>
<p align="center">
  <a href="https://app.codacy.com/gh/jls42/EurekAI/dashboard?utm_source=gh&utm_medium=referral&utm_content=&utm_campaign=Badge_grade"><img src="https://app.codacy.com/project/badge/Grade/e4e3a71712194157a90c2335f84ba7e4" alt="Codacy Badge"></a>
  <a href="https://www.codefactor.io/repository/github/jls42/eurekai"><img src="https://www.codefactor.io/repository/github/jls42/eurekai/badge" alt="CodeFactor"></a>
</p>

---

## L'histoire — Pourquoi EurekAI ?

**EurekAI** est né pendant le [Mistral AI Worldwide Hackathon](https://luma.com/mistralhack-online) ([site officiel](https://worldwide-hackathon.mistral.ai/)) (mars 2026). Il me fallait un sujet — et l'idée est venue de quelque chose de très concret : je prépare régulièrement les contrôles avec ma fille, et je me suis dit qu'il devait être possible de rendre ça plus ludique et interactif grâce à l'IA.

L'objectif : prendre **n'importe quelle entrée** — une photo de la leçon, un texte copié-collé, un enregistrement vocal, une recherche web — et la transformer en **fiches de révision, flashcards, quiz, podcasts, textes à trous, illustrations, et plus encore**. Le tout propulsé par les modèles de Mistral AI, entreprise française, ce qui fait d'EurekAI une solution naturellement adaptée aux élèves scolarisés en français.

Le [prototype initial](https://github.com/jls42/worldwide-hackathon.mistral.ai) a été conçu en 48h pendant le hackathon comme preuve de concept bâtie sur les services Mistral — déjà fonctionnel, mais limité. Depuis, EurekAI est devenu un vrai projet : textes à trous, navigation dans les exercices, scraping web, modération parentale configurable, revue de code approfondie, et bien plus. L'intégralité du code est générée par IA — principalement [Claude Code](https://code.claude.com/), avec quelques contributions via [Codex](https://openai.com/codex/) et [Gemini CLI](https://geminicli.com/).

---

## Aperçu

<p align="center">
  <img src="docs/screenshots/eurekai-tour.gif" alt="Tour guidé d'EurekAI : sources, fiche, quiz, flashcards, illustrations" width="820" />
</p>

| | |
|---|---|
| ![Tableau de bord](docs/screenshots/dashboard.webp)<br>**Tableau de bord** — générations récentes, coût estimé par carte et total projet, bouton « Auto — Magie ! » | ![Sources](docs/screenshots/sources.webp)<br>**Sources** — import photo/PDF/texte/voix/web, génération en un clic, détection de consigne |

Chaque source importée affiche son [score de confiance OCR, sa modération et son coût estimé](docs/screenshots/sources-list.webp).

### Les composants en action

| | |
|---|---|
| ![Fiche de révision](docs/screenshots/notes.gif)<br>**Fiche de révision** — points clés, vocabulaire, citations sourcées, lecture audio par section | ![Quiz](docs/screenshots/quiz.gif)<br>**Quiz à choix multiples** — une seule bonne réponse par question, feedback immédiat avec explication, navigation pas-à-pas |
| ![Flashcards](docs/screenshots/flashcards.gif)<br>**Flashcards** — carte à retourner puis auto-évaluation « je savais / je ne savais pas » | ![Textes à trous](docs/screenshots/fillblank.gif)<br>**Textes à trous** — indice à la demande, validation tolérante |
| ![Dictée](docs/screenshots/dictation.gif)<br>**Dictée** — mot dicté en audio, correction stricte lettre à lettre | ![Quiz vocal](docs/screenshots/vocal-quiz.gif)<br>**Quiz vocal** — question lue à voix haute, réponse au micro |
| ![Podcast](docs/screenshots/podcast.gif)<br>**Podcast** — mini-podcast 2 voix, script dialogué consultable | ![Illustrations](docs/screenshots/illustrations.gif)<br>**Illustrations** — images éducatives générées par Agent |
| ![Tuteur IA](docs/screenshots/chat.gif)<br>**Tuteur IA** — chat ancré dans les documents du cours, réponses expliquées, peut générer quiz et flashcards | |

### Prise en main

| | |
|---|---|
| ![Choix du profil](docs/screenshots/login.gif)<br>**Choix du profil** — chaque enfant a son espace, son avatar et sa langue | ![Création de profil](docs/screenshots/profile-create.gif)<br>**Création de profil** — âge, avatar, PIN parental pour les moins de 15 ans |
| ![Création de cours](docs/screenshots/course.gif)<br>**Création de cours** — un projet par leçon, prêt à recevoir des sources | ![Réglages](docs/screenshots/settings.gif)<br>**Réglages** — statut API, choix des modèles IA avec tarifs affichés |

---

## Fonctionnalités

| | Fonctionnalité | Description |
|---|---|---|
| 📷 | **Import de fichiers** | Importez vos leçons — photo, PDF (via Mistral OCR avec score de confiance moyenné, tiers `high`/`medium`/`low`) ou fichier texte (TXT, MD). Sessions d'upload avec retry par fichier et progress individuel |
| 📝 | **Saisie texte** | Tapez ou collez n'importe quel texte directement |
| 🎤 | **Entrée vocale** | Enregistrez-vous — Voxtral STT transcrit votre voix |
| 🌐 | **Web / URL** | Collez une URL (scraping direct via Readability + Lightpanda) ou tapez une recherche (Agent Mistral web_search) |
| 📄 | **Fiches de révision** | Notes structurées avec points clés, vocabulaire, citations, anecdotes |
| 🃏 | **Flashcards** | Cartes Q/R interactives, lecture audio dialoguée |
| ❓ | **Quiz à choix multiples** | Questions à 4 choix dont une seule bonne réponse, avec révision adaptative des erreurs (nombre configurable) |
| ✏️ | **Textes à trous** | Exercices à compléter avec indices et validation tolérante |
| 🔤 | **Dictée** | Mots dictés en audio (Voxtral TTS) depuis une liste importée, saisie clavier, correction stricte lettre à lettre avec règle d'orthographe expliquée |
| 🎙️ | **Podcast** | Mini-podcast 2 voix en audio — voix Mistral par défaut ou voix personnalisées (parents !) |
| 🖼️ | **Illustrations** | Images éducatives générées par un Agent Mistral |
| 🗣️ | **Quiz vocal** | Questions lues à voix haute (voix custom possible), réponse orale, vérification IA |
| 💬 | **Tuteur IA** | Chat contextuel avec vos documents de cours, avec appel d'outils |
| 🧠 | **Routeur automatique** | Un routeur basé sur `mistral-small-latest` analyse le contenu et propose une combinaison de générateurs parmi les 8 types disponibles |
| 🔁 | **Continuité entre les cours** | Imports, générations automatiques, enregistrement au micro, chat, recherche web et lecture à voix haute continuent vers leur cours quand on en ouvre un autre ; une notification nomme le cours quand ça se termine ailleurs |
| 🔒 | **Contrôle parental** | Modération configurable par profil (catégories personnalisables), PIN parental, restrictions du chat |
| 🌍 | **Multilingue** | Interface disponible en 9 langues ; génération IA pilotable dans 15 langues via les prompts |
| 🔊 | **Lecture à voix haute** | Écoutez les fiches et flashcards (dialogue question/réponse) via Mistral Voxtral TTS |
| 💶 | **Suivi des coûts API** | Estimation transparente du coût € de chaque génération et source (tokens / caractères / pages / secondes audio). Badge par carte + total par projet, visible dans le dashboard |
| 🎨 | **Thème par profil** | Chaque profil choisit son thème `dark` ou `light` — mémorisé avec le profil et réappliqué à chaque changement de profil |

---

## Vue d'ensemble de l'architecture

<p align="center">
  <img src="public/assets/architecture-overview.webp" alt="Architecture Overview" width="800" />
</p>

---

## Carte d'utilisation des modèles

<p align="center">
  <img src="public/assets/model-map.webp" alt="AI Model-to-Task Mapping" width="800" />
</p>

---

## Parcours utilisateur

<p align="center">
  <img src="public/assets/user-journey.webp" alt="Student Learning Journey" width="800" />
</p>

---

## Plongée en profondeur — Fonctionnalités

### Entrée multi-modale

EurekAI accepte 4 types de sources, modérées selon le profil (modération activée par défaut pour les profils enfant et ado) :

- **Import de fichiers** — Fichiers JPG, PNG ou PDF traités par OCR Mistral — **OCR 4.1** (`mistral-ocr-4-1`) par défaut, **OCR 3** (`mistral-ocr-2512`) en option dans les Réglages (moins cher, ~½ du coût ; lit mieux l'écriture manuscrite) — pour texte imprimé, tableaux et écriture manuscrite ; ou fichiers texte (TXT, MD) importés directement. Les uploads multi-fichiers utilisent un système de **sessions d'upload** : progress individuel par fichier, retry du fichier en échec sans re-soumettre les autres, dismiss de la session quand terminée. L'OCR expose un **score de confiance** moyenné (`average`, clampé dans `[0,1]`, calculé à partir de `averagePageConfidenceScore` retournés par Mistral), affiché dans l'UI sous forme de badge tier `high` / `medium` / `low` (seuils ~0.9 / ~0.7) — avertit sans bloquer si le scan est de mauvaise qualité. La copie du document envoyée à Mistral pour l'OCR est supprimée dès la fin du traitement, même en cas d'échec.
- **Texte libre** — Tapez ou collez n'importe quel contenu. Modéré avant stockage si la modération est active.
- **Entrée vocale** — Enregistrez de l'audio dans le navigateur. Transcrit par **Voxtral Mini Transcribe 2** (`voxtral-mini-2602`) par défaut ; **Voxtral Mini Transcribe 3**, **Voxtral Small Transcribe 3** et **Voxtral Small Transcribe 3.1** (préversions Mistral) en option dans les Réglages. La langue de l'interface est transmise au modèle (`language`) pour optimiser la reconnaissance.
- **Web / URL** — Collez une ou plusieurs URLs pour scraper le contenu directement (Readability + Lightpanda pour les pages JS), ou tapez des mots-clés pour une recherche web via Agent Mistral. Le champ unique accepte les deux — URLs et mots-clés sont séparés automatiquement, chaque résultat crée une source indépendante.

### Génération de contenu IA

Huit types de matériel d'apprentissage généré :

| Générateur | Modèle | Sortie |
|---|---|---|
| **Fiche de révision** | `mistral-large-2512` | Titre, résumé, points clés, vocabulaire, citations, anecdote |
| **Flashcards** | `mistral-large-2512` | Cartes Q/R avec références aux sources (nombre configurable) |
| **Quiz à choix multiples** | `mistral-large-2512` | Questions à 4 choix dont une seule bonne réponse, explications, révision adaptative (nombre configurable) |
| **Textes à trous** | `mistral-large-2512` | Phrases à compléter avec indices, validation tolérante (Levenshtein) |
| **Dictée** | `mistral-large-2512` + Voxtral TTS | Mots clés dictés en audio (1 MP3/mot) → saisie clavier → correction stricte (un accent oublié compte comme une faute) avec règle expliquée |
| **Podcast** | `mistral-large-2512` + Voxtral TTS | Script 2 voix → audio MP3 |
| **Illustration** | Agent `mistral-large-2512` | Image éducative via l'outil `image_generation` |
| **Quiz vocal** | `mistral-large-2512` + Voxtral TTS + STT | Questions TTS → réponse STT → vérification IA |

### Tuteur IA par chat

Un tuteur conversationnel avec accès complet aux documents de cours :

- Utilise `mistral-large-2512`
- **Appel d'outils** : peut générer des fiches, flashcards, quiz ou textes à trous pendant la conversation
- Historique de 50 messages par cours
- Modération si activée pour le profil : le message est vérifié, et les sources signalées, celles dont la vérification a échoué et celles pas encore vérifiées sont écartées du contexte et des outils (la vérification des sources en échec ou pas encore vérifiées est d'abord relancée, 5 s au plus)

### Routeur automatique

Le routeur utilise `mistral-small-latest` pour analyser le contenu des sources et proposer les générateurs les plus pertinents parmi les 8 disponibles. L'interface affiche la progression en temps réel : d'abord une phase d'analyse, puis les générations individuelles avec annulation possible.

L'Auto tourne sur le serveur : il continue si la page est rechargée, si l'on ouvre un autre cours ou si l'on change de profil, et un seul Auto à la fois tourne par cours (un deuxième onglet rejoint celui en cours). Le serveur lance au plus 3 générations en même temps par clé Mistral. Chaque génération terminée a son message, puis un bilan final s'affiche une seule fois ; s'il se termine pendant qu'un autre cours est affiché, le message nomme son cours. Une génération annulée seule ne compte pas comme un échec dans le bilan. « Tout annuler » arrête tout le lot du cours, avec un seul message. Si le serveur redémarre pendant un Auto, celui-ci est signalé comme interrompu, avec un bouton « Reprendre » qui relance seulement les générations qui n'avaient pas fini, sans refaire l'analyse.

Au plus 3 générations longues lancées depuis l'onglet tournent en même temps (générations lancées une à une, fiches de rappel) : les suivantes attendent leur tour, et un cours s'ouvre sans attendre la fin des générations en cours.

### Apprentissage adaptatif

- **Statistiques de quiz** : suivi des tentatives et de la précision par question
- **Révision de quiz** : génère 5-10 nouvelles questions ciblant les concepts faibles, à partir des sources du quiz d'origine (la garde de modération porte sur ces mêmes sources)
- **Détection de consigne** : détecte les instructions de révision ("Je sais ma leçon si je sais...") et les priorise dans les générateurs textuels compatibles (fiche, flashcards, quiz, textes à trous). Avec la modération active, la détection attend la vérification des sources et ne lit que celles jugées sûres ; la consigne garde la liste de ses sources d'origine : si l'une d'elles devient signalée, la consigne n'est ni affichée ni appliquée, et si l'une d'elles est supprimée, la consigne est effacée. Son coût est compté

### Sécurité & contrôle parental

- **4 groupes d'âge** : enfant (≤10 ans), ado (11-15), étudiant (16-25), adulte (26+)
- **Modération du contenu** : `mistral-moderation-2603` (Mistral Moderation 2) avec 11 catégories disponibles, 6 bloquées par défaut pour les nouveaux profils enfant/ado (`sexual`, `hate_and_discrimination`, `violence_and_threats`, `criminal`, `selfharm`, `jailbreaking` ; `criminal` ajouté après une mesure sur 50 leçons, histoire comprise, sans aucun faux positif). Catégories personnalisables par profil dans les paramètres ; Moderation 2 a scindé l'ancienne catégorie « contenu dangereux » en `dangerous` + `criminal` (les profils existants sont migrés automatiquement, et les catégories bloquées s'appliquent aussi aux sources déjà importées). Sécurité par défaut : si la réponse du modèle ne permet pas de vérifier une catégorie bloquée, le contenu est refusé (« Modération indisponible ») ; avec la modération active, la génération comme le chat écartent les sources signalées, celles dont la vérification a échoué et celles en cours de vérification. Une source jamais vérifiée (importée quand la modération était désactivée, ou ancien projet rattaché à un profil) est vérifiée avant usage. Une modération interrompue par un redémarrage est reprise au démarrage si la clé du serveur le permet ; sinon, comme une modération tombée en erreur, elle est reprise à l'ouverture du projet ou à la génération suivante. Un bouton « Revérifier » relance la vérification à la demande. Avec la modération active, tant qu'une source n'est pas jugée sûre, son contenu est masqué à l'enfant (aperçu, texte, document original) ; un parent peut l'afficher avec son PIN, pour une seule consultation. La réponse orale du quiz vocal est modérée avant d'être vérifiée. Id daté épinglé dans `helpers/moderation-model.ts` : l'alias `-latest`, déprécié, n'est plus listé par l'API.
- **PIN parental** : hash SHA-256, requis pour les profils de moins de 15 ans ; 10 codes faux au plus par quart d'heure et par adresse IP (429 `rate_limited`). Pour un déploiement production, prévoir un hash lent avec sel (Argon2id, bcrypt).
- **Données du serveur** : `/output` ne publie que les médias des projets (audio, images, fichiers importés) ; `profiles.json`, `config.json`, `projects.json` et les `project.json` ne sont jamais servis
- **Restrictions du chat** : chat IA désactivé par défaut pour les moins de 16 ans, activable par les parents

### Système multi-profils

- Profils multiples avec nom, âge, avatar, préférences de langue
- **Voix par profil** (`Profile.mistralVoices?: { host?, guest? }` — chaque rôle est optionnel) — chaque enfant peut avoir sa paire de voix podcast/quiz vocal
- **Thème par profil** (`Profile.theme: 'dark' | 'light'`) — bascule automatique au changement de profil, persistée côté backend
- Projets liés aux profils via `profileId` ; un ancien projet sans profil est rattaché au premier profil qui l'ouvre, puis modéré selon ce profil
- Suppression en cascade : supprimer un profil supprime tous ses projets

### Suivi des coûts API

Chaque appel Mistral facturable (chat, OCR, STT, TTS, agents), détection de consigne et réponses orales du quiz vocal comprises, est instrumenté pour fournir une estimation € **transparente** à l'utilisateur. La modération, gratuite, n'est pas comptée. Les frais d'outils des agents sont inclus : 0,03 $ par recherche web et 0,10 $ par image générée (tarifs Mistral), plus les tokens produits par ces outils, que l'estimation compte au tarif d'entrée du modèle de l'agent.

- **Source de vérité** : `helpers/pricing.ts` — `MODEL_PRICING` par prefix de modèle (ex: `mistral-large` → input 0.5 €/M tokens, output 1.5 €/M tokens), `PRICING_SOURCES` avec URLs doc Mistral pour re-scraping périodique
- **Unités supportées** : `tokens`, `characters` (TTS), `pages` (OCR), `audio-seconds` (STT) — conversion pilotée par `helpers/cost-calc.ts`
- **Chaîne d'instrumentation** : `helpers/tracked-client.ts` (enveloppe le client Mistral) → `helpers/usage-context.ts` (AsyncLocalStorage) → `helpers/cost-calc.ts` → `helpers/cost-persist.ts` → `helpers/cost-middleware.ts` (injection dans la réponse HTTP)
- **UI** : badge coût par génération (`src/partials/cost-badge-gen.html`), par source (`cost-badge-src.html`), total cumulé dans le dashboard (`Project.totalCost`)
- **Endpoints** : les réponses `/generate/*` et `/sources/*` décorent l'objet retourné (`Generation` / `Source`) avec `estimatedCost`, `usage` et `costBreakdown`. `POST /generate/route` ajoute un champ `costDelta: number` pour le coût du routage seul ; `POST /detect-consigne` (`{consigne, costDelta}`) et la vérification d'une réponse orale renvoient aussi leur `costDelta`. `GET /projects/:pid` retourne le projet enrichi de `totalCost` (somme calculée depuis `costLog[]`) + l'historique complet

### TTS (Mistral Voxtral) & voix personnalisées

- **Mistral Voxtral TTS** : **Voxtral TTS** (`voxtral-mini-tts-2603`) par défaut, **Voxtral TTS 3** (`voxtral-mini-tts-3-0`) et **Voxtral TTS 3.1** (`voxtral-mini-tts-3-1`), préversions Mistral aux voix natives dans plus de langues, en option dans les Réglages ; synthèse vocale 100% Mistral, pas de clé supplémentaire nécessaire. Seules les voix que le modèle choisi accepte sont proposées : Voxtral TTS refuse les voix ajoutées avec Voxtral 3
- **Voix personnalisées** : les parents peuvent créer leurs propres voix via l'API Mistral Voices (à partir d'un échantillon audio) et les assigner aux rôles hôte/invité — les podcasts et quiz vocaux sont alors lus avec la voix d'un parent, rendant l'expérience encore plus immersive pour l'enfant
- Deux rôles vocaux configurables : **hôte** (narrateur principal) et **invité** (deuxième voix du podcast)
- Catalogue complet des voix Mistral disponible dans les paramètres, filtrable par langue
- Une lecture (fiche, podcast, mot de dictée) se met en pause quand on quitte sa vue, et reprend là où elle s'était arrêtée
- L'audio de la lecture à voix haute des flashcards est créé à la première écoute, puis conservé dans leur génération : il n'est ni recréé ni refacturé à chaque retour
- Les marqueurs de sources (`[Source N]`) ne sont pas lus à voix haute

### Internationalisation

- Interface disponible en 9 langues : fr, en, es, pt, it, nl, de, hi, ar
- Prompts IA supportent 15 langues (fr, en, es, de, it, pt, nl, ja, zh, ko, ar, hi, pl, ro, sv)
- Langue configurable par profil

---

## Stack technique

| Couche | Technologie | Rôle |
|---|---|---|
| **Runtime** | Node.js + TypeScript 6.x | Serveur et sûreté des types |
| **Backend** | Express 5.x | API REST |
| **Serveur de développement** | Vite 8.x (Rolldown) + tsx | HMR, partials Handlebars, proxy |
| **Frontend** | HTML + TailwindCSS 4.x + Alpine.js 3.x | Interface réactive, TypeScript compilé par Vite |
| **Templating** | vite-plugin-handlebars | Composition HTML par partials |
| **IA** | Mistral AI SDK | Chat, OCR, STT, TTS, Agents, Modération |
| **TTS** | Mistral Voxtral TTS | `voxtral-mini-tts-2603` (Voxtral TTS 3 et 3.1 en option), synthèse vocale intégrée |
| **Icônes** | Lucide 1.x | Bibliothèque d'icônes SVG |
| **Scraping web** | Readability + linkedom | Extraction du contenu principal des pages web (techno Firefox Reader View) |
| **Headless browser** | Lightpanda | Navigateur headless ultra-léger (Zig + V8) pour les pages JS/SPA — fallback scraping |
| **Markdown** | Marked | Rendu markdown dans le chat |
| **Envoi de fichiers** | Multer 2.x | Gestion des formulaires multipart |
| **Audio** | ffmpeg-static | Concaténation de segments audio |
| **Tests** | Vitest | Tests unitaires — couverture mesurée par SonarCloud |
| **Persistance** | Fichiers JSON | Stockage sans dépendance |

---

## Référence des modèles

| Modèle | Utilisation | Pourquoi |
|---|---|---|
| `mistral-large-2512` (Large 3, défaut épinglé) | Fiche, Flashcards, Podcast, Quiz, Textes à trous, Chat, Vérification quiz vocal, Agent Image, Agent Web Search, Détection consigne | Meilleur multilingual + suivi d'instructions ; épinglé car l'alias `mistral-large-latest` sert Large 4 depuis novembre 2026, trop lent pour nos générations (retrait de Large 3 annoncé pour le 30/04/2027) |
| `mistral-5-0-flash` / `mistral-5-0-nano` (Mistral 5 Flash et Nano, option, préversion) | Toutes les générations et le chat, au choix dans Réglages | Moins chers ($0.21 / $0.60 et $0.105 / $0.30 par M tokens) ; réflexion toujours active, facturée en sortie ; préversion Mistral, sans possibilité de refuser la collecte de données |
| `mistral-ocr-4-1` (OCR 4.1, défaut) | OCR de documents | Texte imprimé, tableaux, écriture manuscrite ($4 / 1000 pages) |
| `mistral-ocr-2512` (OCR 3, option) | OCR de documents | Sélectionnable dans Réglages, moins cher ($2 / 1000 pages), lit mieux l'écriture manuscrite |
| `voxtral-mini-2602` (Voxtral Mini Transcribe 2, défaut) | Reconnaissance vocale (STT) | Entrée vocale et réponses orales du quiz vocal ($0.003 / min) |
| `voxtral-mini-transcribe-3-0` / `voxtral-small-transcribe-3-0` (Transcribe 3, option, préversion) | Reconnaissance vocale (STT) | Sélectionnables dans Réglages ($0.0035 / min et $0.004 / min) |
| `voxtral-small-transcribe-3-1` (Small Transcribe 3.1, option, préversion) | Reconnaissance vocale (STT) | Sélectionnable dans Réglages ($0.004 / min) |
| `voxtral-mini-tts-2603` (Voxtral TTS, défaut) | Synthèse vocale (TTS) | Podcasts, quiz vocal, dictée, lecture à voix haute ($16 / M caractères) |
| `voxtral-mini-tts-3-0` / `voxtral-mini-tts-3-1` (Voxtral TTS 3 et 3.1, option, préversion) | Synthèse vocale (TTS) | Sélectionnables dans Réglages, voix natives dans plus de langues ($13 / M caractères) |
| `mistral-moderation-2603` | Modération de contenu | 6 catégories bloquées pour enfant/ado (dont `jailbreaking`) |
| `mistral-small-latest` | Routeur automatique | Analyse rapide du contenu pour décisions de routage |

Sur téléphone, les Réglages affichent sous chaque sélecteur le libellé complet du modèle choisi (prix, « Recommandé » ou « Préversion »), que le menu fermé coupait.

---

## Démarrage rapide

```bash
# Cloner le dépôt
git clone https://github.com/jls42/EurekAI.git
cd EurekAI

# Installer les dépendances
npm install

# Configurer les clés API
cp .env.example .env
# Éditez .env (toutes optionnelles) :
#   MISTRAL_API_KEY=<your_api_key>           (optionnel — sinon chaque utilisateur saisit sa clé dans l'app)
#   SONAR_TOKEN=...                          (optionnel, CI SonarCloud uniquement)

# Lancer le développement
npm run dev
# → Backend :  http://localhost:3000 (API)
# → Frontend : http://localhost:5173 (serveur Vite avec HMR)
```

> **Note** : Mistral Voxtral TTS est le seul provider TTS — aucune clé supplémentaire nécessaire au-delà de `MISTRAL_API_KEY`.

> **Clé API saisie par l'utilisateur** : `MISTRAL_API_KEY` est désormais **optionnelle**. Si elle est absente, l'app démarre quand même et invite chaque utilisateur à saisir **sa propre clé Mistral** dans l'interface. La clé est **stockée dans le navigateur** (chiffrée via Web Crypto + IndexedDB en contexte sécurisé) et envoyée par requête — **jamais persistée sur le serveur**. Précédence : clé du profil > clé globale navigateur > `MISTRAL_API_KEY` (env). Définir `EUREKAI_REQUIRE_USER_KEY=true` force chaque utilisateur à fournir sa clé (la clé d'env ne sert plus qu'aux préchargements).

> **HTTPS local (tablette/LAN)** : `localhost` est déjà un contexte sécurisé. Pour un accès LAN (tablette), génère un certificat local et active HTTPS : le navigateur peut alors chiffrer la clé qu'il stocke, et la clé est chiffrée pendant son transit :
> ```bash
> ./scripts/gen-cert.sh 192.168.1.42   # mkcert si dispo, sinon openssl self-signed
> export HTTPS_KEY=certs/key.pem HTTPS_CERT=certs/cert.pem
> npm run dev                          # Express + Vite en HTTPS
> ```

### Variables d'environnement

| Variable | Requis | Défaut | Rôle |
|---|---|---|---|
| `MISTRAL_API_KEY` | optionnel | — | Clé API Mistral (chat, OCR, STT, TTS Voxtral, agents, modération). Si absente, l'utilisateur saisit sa clé dans l'app (stockée navigateur, jamais serveur) |
| `EUREKAI_REQUIRE_USER_KEY` | optionnel | `false` | `true` → désactive le fallback sur `MISTRAL_API_KEY` pour les requêtes IA (chaque utilisateur DOIT fournir sa clé). Utile sur une instance exposée |
| `HTTPS_KEY` / `HTTPS_CERT` | optionnel | — | Chemins clé/cert TLS (cf. `scripts/gen-cert.sh`) → Express et Vite servent en HTTPS (secure context LAN/tablette) |
| `PORT` | optionnel | `3000` | Port HTTP du backend Express |
| `NODE_ENV` | optionnel | `development` | Si `production` → Express sert le frontend depuis `dist/` (sinon `public/`) |
| `SONAR_TOKEN` | optionnel CI | — | Utilisé uniquement par le workflow GitHub Actions SonarCloud |

### Tests, qualité de code et contribution

```bash
npm test                # vitest (déclenche pretest : typecheck + lint:complexity + lint:ci + lint:deadcode)
npm run test:coverage   # couverture vitest
npm run lint            # ESLint + typescript-eslint + sonarjs
npm run lint:fix        # auto-fix
npm run format          # prettier
npm run security        # Opengrep (SAST local) — bloque sur finding ERROR
```

**Hooks Git (Husky)** : `pre-commit` enchaîne `scripts/pre-commit-fast.sh` (conflits, gros fichiers, shellcheck), `lint-staged` puis `npm test` ; `pre-push` exécute d'abord un contrôle bloquant `npm audit` (bloque dès qu'une dépendance, même transitive, a une vulnérabilité de niveau `critical`, cf. `scripts/audit-verdict.mjs`) puis `npm run security`. Chaque hook bloque le commit/push dès qu'une de ses étapes échoue.

**Outils externes (facultatifs pour lancer l'application, indispensables à `pretest` et à `npm run security`)** :

```bash
# Lizard (Python) pour lint:complexity (CCN > 8 sur l'allowlist)
pipx install lizard          # ou : pipx run lizard

# Opengrep (binaire standalone ~40 Mo) pour npm run security
./scripts/install-opengrep.sh   # installe dans ~/.local/bin/
```

Sans ces outils, `npm test` échoue à `pretest` (lizard absent) et `npm run security` échoue (opengrep absent). Les hooks husky bloquent alors le commit/push.

---

## Déploiement avec conteneur

L'image est publiée sur **GitHub Container Registry** :

```bash
# Télécharger l'image
podman pull ghcr.io/jls42/eurekai:latest

# Lancer EurekAI
mkdir -p ./data
podman run -d --name eurekai \
  -e MISTRAL_API_KEY=<your_api_key> \
  -v ./data:/app/output:U \
  -p 3000:3000 \
  ghcr.io/jls42/eurekai:latest
# → http://localhost:3000
```

> **`:U`** : flag Podman rootless qui ajuste automatiquement les permissions du volume.

```bash
# Build local
podman build -t eurekai -f Containerfile .

# Publier sur ghcr.io (mainteneurs)
./scripts/publish-ghcr.sh
```

---

## Structure du projet

```
server.ts                 — Point d'entrée Express, monte les routes + config
config.ts                 — Config runtime (modèles, voix, modèle TTS), persistée dans output/config.json
store.ts                  — ProjectStore : CRUD projets/sources/générations, persistance JSON
profiles.ts               — ProfileStore : gestion des profils, hachage PIN
types.ts                  — Types TypeScript : Source, Generation (8 types), QuizStats, Profile
prompts.ts                — Tous les prompts IA centralisés (system + user templates, 15 langues)

generators/
  auto-agents.ts          — Source unique de vérité : AUTO_AGENTS_SET (8 agents) + MAX_AUTO_PLAN_LENGTH
  generation-types.ts     — Types générables individuellement (SINGLE_GENERATE_TYPES, coïncide avec les 8 agents auto)
  ocr.ts                  — OCR via Mistral (JPG, PNG, PDF) avec extraction interne des scores de confiance moyens par page
  summary.ts              — Génération de fiche de révision (JSON structuré)
  flashcards.ts           — Flashcards Q/R (nombre configurable)
  quiz.ts                 — Quiz QCM (nombre configurable) + révision adaptative
  fill-blank.ts           — Exercices à trous avec validation tolérante
  dictation.ts            — Dictée : mots + phrases-exemples + règles, 1 audio TTS par mot (8e agent auto)
  podcast.ts              — Script podcast 2 voix
  quiz-vocal.ts           — Quiz vocal : questions TTS + réponses STT + vérification IA
  image.ts                — Génération d'image via Agent Mistral (outil image_generation)
  chat.ts                 — Tuteur IA par chat avec appel d'outils
  router.ts               — Routeur automatique (contenu → générateurs recommandés)
  consigne.ts             — Détection de consignes de révision
  tts-provider.ts         — TTS Mistral Voxtral (synthèse vocale + listing des voix)
  tts.ts                  — Génération audio multi-voix (podcast + flashcards, concaténation de segments)
  stt.ts                  — Voxtral STT (audio → texte)
  websearch.ts            — Agent Mistral avec outil web_search (fallback)
  moderation.ts           — Modération de contenu (filtrage par âge)

routes/
  projects.ts             — CRUD projets
  profiles.ts             — CRUD profils avec gestion du PIN
  sources.ts              — Import fichiers (OCR + texte brut), texte libre, voix STT, scraping URL + recherche web, modération
  generate.ts             — Endpoints de génération (8 types + route)
  auto-runs.ts            — Lots Auto côté serveur : lancement, analyse et étapes en arrière-plan, état, annulation
  generations.ts          — Tentatives de quiz/fill-blank, réponses vocales, lecture à voix haute
  chat.ts                 — Chat IA avec appel d'outils

helpers/
  # IO & parsing
  index.ts                — getContent, stripJsonMarkdown, safeParseJson, tryParseJson, retryTurns, unwrapJsonArray, extractAllText, timer
  audio.ts                — collectStream (ReadableStream → Buffer)
  audio-files.ts          — Persistance et lecture des fichiers audio générés (podcast, flashcards)
  generation-media.ts     — Noms uniques des médias (MP3/PNG) et suppression avec leur génération
  media-ledger.ts         — Médias écrits pendant une génération, supprimés si elle échoue ou est annulée
  keyed-lock.ts           — File d'attente par clé (OCR sérialisé par contenu)
  keyed-slots.ts          — Places par clé (au plus 3 étapes d'Auto en même temps par clé Mistral)
  logger.ts               — Logger structuré (niveaux, contexte JSON)

  # Génération & UX
  auto-title.ts           — autoTitle(type, data, lang) : préfixe auto pour carte liste (Fiche, Note, Quiz, etc.)
  choice-labels.ts        — Labels localisés des choix (quiz, quiz-vocal) — 9 langues
  diversity.ts            — Diversité des générations (exclusion du contenu déjà produit, `diversityParams` : temperature/presencePenalty/randomSeed)
  fill-blank-validate.ts  — Validation tolérante des réponses (normalisation, Levenshtein)
  dictation-diff.ts       — Comparaison stricte lettre à lettre pour la correction de dictée (local, zéro coût IA)
  reading-comfort.ts      — Option « Confort de lecture » par profil (police Luciole, espacements) — partagé serveur/client
  ocr-models.ts           — Source de vérité sélection OCR (OCR 4 défaut / OCR 3 option) + normalizeOcrModel
  moderation-model.ts     — Modèle de modération épinglé + ses 11 catégories + migration des catégories legacy
  stt-models.ts           — Source de vérité sélection transcription (Mini Transcribe 2 défaut / Transcribe 3 et 3.1 option) + normalizeSttModel
  tts-models.ts           — Source de vérité sélection synthèse vocale (Voxtral TTS défaut / TTS 3 et 3.1 option) + compatibilité des voix
  tts-text.ts             — Texte envoyé au TTS : marqueurs de sources et crochets retirés (Voxtral les lit ou avale le mot)
  source-markers.ts       — Regex des marqueurs `[Source N]` des fiches (pastilles côté navigateur, texte lu côté serveur)
  moderation-http.ts      — Statut de modération → réponse HTTP (400 signalé / 503 indisponible / 409 en cours), statut effectif, garde de la consigne
  moderation-profile.ts   — Profil propriétaire du projet et catégories actives (source unique des routes)
  source-moderation.ts    — Modérations en vol et reprise (démarrage, génération, chat, « Revérifier »)
  input-moderation.ts     — Modération d'un texte saisi ou dicté (texte libre, recherche web, réponse orale)
  chat-sources.ts         — Sources accessibles au chat (sans les sources non vérifiées si la modération est active)

  # Codes d'erreur stables
  error-codes.ts              — Re-export mince de l'API publique
  error-code-resolution.ts    — Orchestration extractErrorCode(e, agent) → FailedStepCode
  error-code-rules.ts         — Règles de mapping par agent/step
  error-matchers.ts           — Matchers par pattern d'erreur HTTP/LLM (délimités pour Lizard)

  # Cost tracking API (suivi coûts €)
  pricing.ts              — MODEL_PRICING + PRICING_SOURCES (tarifs Mistral par prefix de modèle)
  cost-calc.ts            — Conversion ApiUsage → coût € (tokens / characters / pages / audio-seconds)
  cost-persist.ts         — Écriture dans Project.costLog + totalCost
  cost-middleware.ts      — Injection de costDelta dans la réponse HTTP
  tracked-client.ts       — Wrap du client Mistral (capture ApiUsage automatiquement)
  usage-context.ts        — AsyncLocalStorage pour propager l'usage dans les pipelines async

  # Clé API Mistral & sécurité
  mistral-client-factory.ts — Source UNIQUE de construction du client Mistral (buildTrackedClient, resolveClient, requireKeyMiddleware)
  rate-limit.ts           — Rate-limiters Express (authLimiter, pinLimiter, aiLimiter / aiPathLimiter, generalLimiter), 429 `rate_limited`
  request-validation.ts   — Validation de lang / ageGroup sur toutes les routes IA (400 invalid_input)
  output-static.ts        — Liste blanche du montage statique /output (médias des projets seulement)
  security-headers.ts     — Options Helmet / CSP (createHelmetOptions)
  redact.ts               — Redaction des secrets dans les logs (clé API, headers sensibles)
  mistral-retry.ts        — Retry avec backoff sur erreurs transitoires Mistral (3 tentatives)

  # Événements & notifications (SSE)
  event-bus.ts            — Bus d'événements de génération et de lots Auto en mémoire (dispatch SSE, filet anti-uncaughtException)
  auto-run-state.ts       — Transitions d'un lot Auto (fonctions pures, appliquées par le store)
  event-key.ts            — Clé d'événement typée partagée client/serveur (idempotence notifications)

  # Voix & profils
  voice-selection.ts      — selectVoices : rotation déterministe par profil + langue (host/guest)
  voice-types.ts          — Type MistralVoice (importable côté frontend sans embarquer le SDK Mistral)

src/                      — Frontend (Vite + Handlebars)
  index.html              — Point d'entrée HTML principal
  main.ts                 — Entrée frontend (init Alpine.js + icônes Lucide)
  app/                    — Modules applicatifs Alpine.js
    state.ts              — Gestion d'état réactif
    navigation.ts         — Routage des vues + gardes par âge
    view-media.ts         — Pause du son au changement de vue (position gardée)
    profiles.ts           — Logique du sélecteur de profils
    projects.ts           — CRUD des cours
    sources.ts            — Gestionnaires d'upload de sources
    generate.ts           — Déclencheurs de génération (individuel, tout, Auto)
    auto-launch.ts        — Lancement d'un Auto côté serveur, suivi pendant qu'un autre cours est affiché, annulation
    auto-runs.ts          — Auto suivis par l'onglet : état reçu du serveur, bilan affiché une seule fois, coût de l'analyse
    request-slots.ts      — Au plus 3 générations longues en même temps pour l'onglet, file d'attente FIFO
    moderation-gate.ts    — Pré-contrôle de modération des générations (vérifie d'abord les sources en attente)
    effective-moderation.ts — Statut de modération affiché et masquage du contenu des sources
    generations.ts        — Affichage + actions sur les générations
    chat.ts               — Interface de chat
    chat-in-flight.ts     — Messages du chat en attente de réponse, par cours
    config.ts             — Interface de configuration (modèles de chat, d'OCR, de transcription et de TTS, voix)
    render.ts             — Helpers de rendu HTML
    i18n.ts               — Changement de langue
    ...
  components/
    quiz.ts               — Composant quiz interactif
    quiz-vocal.ts         — Composant quiz vocal
    fill-blank.ts         — Composant textes à trous
    fill-blank-validate.ts — Ré-export client de la validation textes à trous (validateAnswer)
    flashcards.ts         — Composant flashcards avec retournement
    dictation.ts          — Composant dictée interactif
    step-by-step.ts       — Mixin navigation pas-à-pas (quiz, fill-blank, flashcards)
  i18n/
    fr.ts, en.ts, es.ts, — Dictionnaires par langue (9 langues)
    pt.ts, it.ts, nl.ts,
    de.ts, hi.ts, ar.ts
    languages.ts          — Registre des langues UI disponibles
    index.ts              — Chargeur i18n
  partials/               — Partials HTML Handlebars (header, sidebar, dialogues, vues)
  styles/
    main.css              — Entrée TailwindCSS
    theme.css             — Variables de thème personnalisées

public/assets/            — Ressources statiques (logo, avatars, schémas architecture)
docs/                     — Notes internes (inventaire prompts, audits, prompts des diagrammes) + screenshots du README
scripts/                  — Tooling : check-deps, check-models, check-security, check-complexity, gen-cert, install-opengrep, translate-readme, publish-ghcr, update-pricing
output/                   — Données d'exécution (projets, config, fichiers audio) ; en mode prod (`NODE_ENV=production`), Express sert le frontend depuis `dist/` au lieu de `public/`
```

> **Pour les agents IA qui contribuent au code** : consulter [`CLAUDE.md`](CLAUDE.md) (règles transverses, index) et les règles détaillées de [`.claude/rules/`](.claude/rules/), chargées à la demande selon les fichiers lus ou modifiés, pour le contexte architecture détaillé, les règles obligatoires (codes d'erreur, cost tracking, et prompts sans mots méta, c'est-à-dire sans qualificatifs du document comme son type, car le modèle recopierait ces mots dans ses sorties) et les pièges connus (Lizard CCN, Opengrep, Codacy/Semgrep migration).

---

## Référence API

### Config
| Méthode | Endpoint | Description |
|---|---|---|
| `GET` | `/api/config` | Configuration courante |
| `PUT` | `/api/config` | Modifier la config (modèles, voix, modèle TTS) |
| `GET` | `/api/config/status` | Statut des APIs : `mistral` (clé Mistral définie), `ttsAvailable` (alias de `mistral`, Mistral Voxtral est le seul provider TTS) |
| `POST` | `/api/config/reset` | Réinitialiser la config par défaut |
| `GET` | `/api/config/voices` | Lister les voix Mistral TTS (optionnel `?lang=fr`) |
| `GET` | `/api/moderation-categories` | Catégories de modération disponibles + défauts par âge |
| `POST` | `/api/providers/mistral/validate` | Valider une clé Mistral saisie par l'utilisateur — toujours 200 `{status}` (`ok`/`invalid`/`quota`/`network`/`missing`), pas de fallback env |

### Profils
| Méthode | Endpoint | Description |
|---|---|---|
| `GET` | `/api/profiles` | Lister tous les profils |
| `POST` | `/api/profiles` | Créer un profil |
| `PUT` | `/api/profiles/:id` | Modifier un profil (PIN requis pour < 15 ans ; 10 PIN faux / 15 min → 429 `rate_limited`) |
| `DELETE` | `/api/profiles/:id` | Supprimer un profil + cascade projets `{pin?}` → `{ok, deletedProjects}` |

### Projets
| Méthode | Endpoint | Description |
|---|---|---|
| `GET` | `/api/projects` | Lister les projets (`?profileId=` optionnel) |
| `POST` | `/api/projects` | Créer un projet `{name, profileId}` |
| `GET` | `/api/projects/:pid` | Détails du projet ; `?profileId=` rattache un projet sans profil au profil qui l'ouvre |
| `PUT` | `/api/projects/:pid` | Renommer `{name}` |
| `DELETE` | `/api/projects/:pid` | Supprimer le projet |
| `GET` | `/api/projects/:pid/events` | Flux SSE temps réel (`event: generation`) des transitions de génération (`completed`/`failed`/`cancelled`) + heartbeat keep-alive |

### Sources
| Méthode | Endpoint | Description |
|---|---|---|
| `POST` | `/api/projects/:pid/sources/upload` | Import fichiers multipart (OCR pour JPG/PNG/PDF, lecture directe pour TXT/MD) |
| `POST` | `/api/projects/:pid/sources/text` | Texte libre `{text}` |
| `POST` | `/api/projects/:pid/sources/voice` | Voix STT (audio multipart) |
| `POST` | `/api/projects/:pid/sources/websearch` | Scraping URL ou recherche web `{query}` — retourne un tableau de sources ; 422 `url_blocked` si toutes les adresses sont refusées (réseau interne), 502 `all_sources_failed` si aucune source n'a pu être créée |
| `POST` | `/api/projects/:pid/sources/moderate` | Reprendre les modérations en attente ou en erreur `{sourceIds?}` (10 au plus par appel, attente ≤ 10 s) → `{sources: [{id, moderation}]}` |
| `DELETE` | `/api/projects/:pid/sources/:sid` | Supprimer une source, son fichier importé et la consigne qui en dépend → `{ok, consigne}` |
| `POST` | `/api/projects/:pid/moderate` | Modérer `{text}` |
| `POST` | `/api/projects/:pid/detect-consigne` | Détecter les consignes de révision (sources vérifiées seulement) → `{consigne, costDelta}` |

### Génération
| Méthode | Endpoint | Description |
|---|---|---|
| `POST` | `/api/projects/:pid/generate/summary` | Fiche de révision |
| `POST` | `/api/projects/:pid/generate/flashcards` | Flashcards |
| `POST` | `/api/projects/:pid/generate/quiz` | Quiz à choix multiples (4 choix, une seule bonne réponse) |
| `POST` | `/api/projects/:pid/generate/fill-blank` | Textes à trous |
| `POST` | `/api/projects/:pid/generate/dictation` | Dictée (mots + phrases-exemples + règles, 1 audio TTS par mot ; aussi proposée par l'auto-router) |
| `POST` | `/api/projects/:pid/generate/podcast` | Podcast |
| `POST` | `/api/projects/:pid/generate/image` | Illustration |
| `POST` | `/api/projects/:pid/generate/quiz-vocal` | Quiz vocal |
| `POST` | `/api/projects/:pid/generate/quiz-review` | Révision adaptative `{generationId, weakQuestions}` |
| `POST` | `/api/projects/:pid/generate/remediation-summary` | Fiche de rappel ciblée sur les questions ratées d'un quiz `{generationId, weakQuestions}` — appelée en parallèle de `quiz-review` par le bouton de remédiation de la vue quiz |
| `POST` | `/api/projects/:pid/generate/route` | Analyse de routage (plan des générateurs à lancer) — renvoie `{plan, costDelta}` (coût du routage seul) |
| `POST` | `/api/projects/:pid/generate/auto/start` | Lancer un lot Auto côté serveur `{runId, …}` : réponse 202 immédiate, puis analyse et étapes en arrière-plan, au plus 3 étapes en même temps par clé Mistral ; le lot continue si la page est rechargée. 409 `auto_busy` si un lot tourne déjà sur ce cours |
| `POST` | `/api/projects/:pid/generate/auto/resume` | Reprendre un lot Auto interrompu par un redémarrage du serveur `{runId}` : ses étapes interrompues repartent avec la clé de cette requête, sans refaire l'analyse (réponse 202) |
| `GET` | `/api/projects/:pid/auto-runs/:runId` | État d'un lot Auto : analyse, étapes et issue de chacune |
| `POST` | `/api/projects/:pid/auto-runs/:runId/cancel` | Annuler un lot Auto entier (une étape seule s'annule comme une génération) |

Toutes les routes de génération acceptent `{sourceIds?, lang?, ageGroup?, count?, useConsigne?}` ; un `ageGroup` inconnu ou un `lang` qui n'est pas un code de langue valide (attendu : `fr`, `pt-BR`…) → 400 `invalid_input`, avant tout appel IA. `quiz-review` et `remediation-summary` exigent en plus `{generationId, weakQuestions}` et portent sur les sources du quiz d'origine.

### CRUD Générations
| Méthode | Endpoint | Description |
|---|---|---|
| `POST` | `/api/projects/:pid/generations/:gid/quiz-attempt` | Soumettre les réponses quiz `{answers}` |
| `POST` | `/api/projects/:pid/generations/:gid/fill-blank-attempt` | Soumettre les réponses textes à trous `{answers}` |
| `POST` | `/api/projects/:pid/generations/:gid/dictation-attempt` | Soumettre les réponses de dictée `{answers}` (score serveur strict) |
| `POST` | `/api/projects/:pid/generations/:gid/vocal-answer` | Vérifier une réponse orale (audio + questionIndex) ; la réponse orale est modérée avant d'être vérifiée (refus : 400 `quiz.answerBlocked`), coût renvoyé en `costDelta` |
| `POST` | `/api/projects/:pid/generations/:gid/read-aloud` | Lecture TTS à voix haute (fiches/flashcards) |
| `POST` | `/api/projects/:pid/generations/:gid/cancel` | Annuler une génération en cours (seul chemin d'annulation d'un pending) |
| `PUT` | `/api/projects/:pid/generations/:gid` | Renommer `{title}` |
| `DELETE` | `/api/projects/:pid/generations/:gid` | Supprimer la génération et ses médias (audio, image) |

### Chat
| Méthode | Endpoint | Description |
|---|---|---|
| `GET` | `/api/projects/:pid/chat` | Récupérer l'historique du chat |
| `POST` | `/api/projects/:pid/chat` | Envoyer un message `{message, lang, ageGroup, useConsigne?}` |
| `DELETE` | `/api/projects/:pid/chat` | Effacer l'historique du chat |

---

## Décisions architecturales

| Décision | Justification |
|---|---|
| **Alpine.js plutôt que React/Vue** | Empreinte minimale, réactivité légère avec TypeScript compilé par Vite. Parfait pour un hackathon où la vitesse compte. |
| **Persistance en fichiers JSON** | Zéro dépendance, démarrage instantané. Aucune base de données à configurer — on démarre et c'est parti. |
| **Vite + Handlebars** | Le meilleur des deux mondes : HMR rapide pour le développement, partials HTML pour l'organisation du code, Tailwind JIT. |
| **Prompts centralisés** | Tous les prompts IA dans `prompts.ts` — facile à itérer, tester et adapter par langue/groupe d'âge. |
| **Système multi-générations** | Chaque génération est un objet indépendant avec son propre ID — permet plusieurs fiches, quiz, etc. par cours. |
| **Prompts adaptés par âge** | 4 groupes d'âge avec vocabulaire, complexité et ton différents — le même contenu enseigne différemment selon l'apprenant. |
| **Fonctionnalités basées sur les Agents** | La génération d'images et la recherche web utilisent des Agents Mistral temporaires — cycle de vie propre avec nettoyage automatique. |
| **Scraping intelligent d'URL** | Un champ unique accepte URLs et mots-clés mélangés — les URLs sont scrapées via Readability (pages statiques) avec fallback Lightpanda (pages JS/SPA), les mots-clés déclenchent un Agent Mistral web_search. Chaque résultat crée une source indépendante. |
| **TTS 100% Mistral** | Mistral Voxtral TTS (pas de clé supplémentaire au-delà de `MISTRAL_API_KEY`) — synthèse vocale intégrée à la chaîne de coût et à la résolution voix par langue. |

---

## Crédits & remerciements

- **[Mistral AI](https://mistral.ai)** — Modèles IA (Large, OCR, Voxtral STT, Voxtral TTS, Moderation, Small) + Worldwide Hackathon
- **[Alpine.js](https://alpinejs.dev)** — Framework réactif léger
- **[TailwindCSS](https://tailwindcss.com)** — Framework CSS utilitaire
- **[Vite](https://vitejs.dev)** — Outil de build frontend
- **[Lucide](https://lucide.dev)** — Bibliothèque d'icônes
- **[Marked](https://marked.js.org)** — Parseur Markdown
- **[Readability](https://github.com/mozilla/readability)** — Extraction de contenu web (techno Firefox Reader View)
- **[Lightpanda](https://lightpanda.io)** — Navigateur headless ultra-léger pour le scraping de pages JS/SPA
- **[Luciole](https://luciole-vision.com)** — Police conçue pour les lecteurs malvoyants, © Laurent Bourcellier & Jonathan Perez, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (option « Confort de lecture » des profils)

Initié pendant le Mistral AI Worldwide Hackathon (mars 2026), développé intégralement par IA avec [Claude Code](https://code.claude.com/), [Codex](https://openai.com/codex/) et [Gemini CLI](https://geminicli.com/).

---

## Auteur

**Julien LS** — [contact@jls42.org](mailto:contact@jls42.org)

## Licence

[AGPL-3.0](LICENSE) — Copyright (C) 2026 Julien LS
