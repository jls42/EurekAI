<p align="center">
  <img src="public/assets/logo.webp" alt="EurekAI Logo" width="120" />
</p>

<h1 align="center">EurekAI</h1>

<p align="center">
  <strong>Turn any content into an interactive learning experience — powered by <a href="https://mistral.ai">Mistral AI</a>.</strong>
</p>

<p align="center">
  <a href="README-en.md">🇬🇧 English</a> · <a href="README-es.md">🇪🇸 Spanish</a> · <a href="README-pt.md">🇧🇷 Portuguese</a> · <a href="README-de.md">🇩🇪 German</a> · <a href="README-it.md">🇮🇹 Italian</a> · <a href="README-nl.md">🇳🇱 Dutch</a> · <a href="README-ar.md">🇸🇦 Arabic</a><br>
  <a href="README-hi.md">🇮🇳 Hindi</a> · <a href="README-zh.md">🇨🇳 Chinese</a> · <a href="README-ja.md">🇯🇵 Japanese</a> · <a href="README-ko.md">🇰🇷 Korean</a> · <a href="README-pl.md">🇵🇱 Polish</a> · <a href="README-ro.md">🇷🇴 Romanian</a> · <a href="README-sv.md">🇸🇪 Swedish</a>
</p>

<p align="center">
  <a href="https://www.youtube.com/watch?v=_b1TQz2leoI"><img src="https://img.shields.io/badge/▶️_Voir_la_démo-YouTube-red?style=for-the-badge&logo=youtube" alt="YouTube Demo"></a>
</p>

<h4 align="center">📊 Code Quality</h4>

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

## The Story — Why EurekAI?

**EurekAI** was born during the [Mistral AI Worldwide Hackathon](https://luma.com/mistralhack-online) ([official website](https://worldwide-hackathon.mistral.ai/)) (March 2026). I needed a project idea — and it came from something very practical: I regularly help my daughter prepare for tests, and I thought it should be possible to make that more fun and interactive with AI.

The goal: take **any input** — a photo of a lesson, pasted text, a voice recording, a web search — and turn it into **study notes, flashcards, quizzes, podcasts, fill-in-the-blank exercises, illustrations, and more**. All powered by models from Mistral AI, a French company, making EurekAI naturally suited to French-speaking students.

The [initial prototype](https://github.com/jls42/worldwide-hackathon.mistral.ai) was designed in 48h during the hackathon as a proof of concept built on Mistral services — already functional, but limited. Since then, EurekAI has grown into a full-fledged project: fill-in-the-blank exercises, exercise navigation, web scraping, configurable parental moderation, thorough code review, and much more. All the code is AI-generated — mainly with [Claude Code](https://code.claude.com/), with some contributions through [Codex](https://openai.com/codex/) and [Gemini CLI](https://geminicli.com/).

---

## Overview

<p align="center">
  <img src="docs/screenshots/eurekai-tour.gif" alt="Guided tour of EurekAI: sources, study notes, quizzes, flashcards, illustrations" width="820" />
</p>

| | |
|---|---|
| ![Dashboard](docs/screenshots/dashboard.webp)<br>**Dashboard** — recent generations, estimated cost per card and project total, “Auto — Magic!” button | ![Sources](docs/screenshots/sources.webp)<br>**Sources** — photo/PDF/text/voice/web import, one-click generation, instruction detection |

Each imported source displays its [OCR confidence score, moderation status, and estimated cost](docs/screenshots/sources-list.webp).

### Components in Action

| | |
|---|---|
| ![Study notes](docs/screenshots/notes.gif)<br>**Study notes** — key points, vocabulary, sourced quotes, audio playback by section | ![Quiz](docs/screenshots/quiz.gif)<br>**Multiple-choice quiz** — one correct answer per question, immediate feedback with explanations, step-by-step navigation |
| ![Flashcards](docs/screenshots/flashcards.gif)<br>**Flashcards** — flip the card, then self-assess with “I knew it / I didn't know it” | ![Fill-in-the-blank exercises](docs/screenshots/fillblank.gif)<br>**Fill-in-the-blank exercises** — hints on demand, forgiving answer validation |
| ![Dictation](docs/screenshots/dictation.gif)<br>**Dictation** — word dictated aloud, strict letter-by-letter correction | ![Voice quiz](docs/screenshots/vocal-quiz.gif)<br>**Voice quiz** — question read aloud, answer through the microphone |
| ![Podcast](docs/screenshots/podcast.gif)<br>**Podcast** — two-voice mini-podcast, dialogue script available to read | ![Illustrations](docs/screenshots/illustrations.gif)<br>**Illustrations** — educational images generated by an Agent |
| ![AI tutor](docs/screenshots/chat.gif)<br>**AI tutor** — chat grounded in course documents, explained answers, can generate quizzes and flashcards | |

### Getting Started

| | |
|---|---|
| ![Profile selection](docs/screenshots/login.gif)<br>**Profile selection** — each child has their own space, avatar, and language | ![Profile creation](docs/screenshots/profile-create.gif)<br>**Profile creation** — age, avatar, parental PIN for children under 15 |
| ![Course creation](docs/screenshots/course.gif)<br>**Course creation** — one project per lesson, ready to receive sources | ![Settings](docs/screenshots/settings.gif)<br>**Settings** — API status, AI model selection with displayed prices |

---

## Features

| | Feature | Description |
|---|---|---|
| 📷 | **File import** | Import your lessons — photo, PDF (via Mistral OCR with an averaged confidence score, tiers `high`/`medium`/`low`), or text file (TXT, MD). Upload sessions with per-file retries and individual progress |
| 📝 | **Text input** | Type or paste any text directly |
| 🎤 | **Voice input** | Record yourself — Voxtral STT transcribes your voice |
| 🌐 | **Web / URL** | Paste a URL (direct scraping via Readability + Lightpanda) or enter a search (Mistral Agent web_search) |
| 📄 | **Study notes** | Structured notes with key points, vocabulary, quotes, anecdotes |
| 🃏 | **Flashcards** | Interactive Q&A cards, dialogue audio playback |
| ❓ | **Multiple-choice quiz** | Questions with 4 choices and one correct answer, with adaptive review of mistakes (configurable count) |
| ✏️ | **Fill-in-the-blank exercises** | Exercises to complete with hints and forgiving answer validation |
| 🔤 | **Dictation** | Words dictated aloud (Voxtral TTS) from an imported list, keyboard input, strict letter-by-letter correction with an explained spelling rule |
| 🎙️ | **Podcast** | Two-voice audio mini-podcast — default Mistral voices or custom voices (parents!) |
| 🖼️ | **Illustrations** | Educational images generated by a Mistral Agent |
| 🗣️ | **Voice quiz** | Questions read aloud (custom voice supported), spoken answers, AI verification |
| 💬 | **AI tutor** | Contextual chat with your course documents, with tool calling |
| 🧠 | **Automatic router** | A router based on `mistral-small-latest` analyzes the content and suggests a combination of generators from the 8 available types |
| 🔁 | **Continuity across courses** | Imports, automatic generations, microphone recording, chat, web search, and read-aloud playback continue for their course when another is opened; a notification names the course when something finishes elsewhere |
| 🔒 | **Parental controls** | Configurable moderation per profile (customizable categories), parental PIN, chat restrictions |
| 🌍 | **Multilingual** | Interface available in 9 languages; AI generation can be directed in 15 languages through prompts |
| 🔊 | **Read aloud** | Listen to study notes and flashcards (question/answer dialogue) via Mistral Voxtral TTS |
| 💶 | **API cost tracking** | Transparent estimate of the € cost of each generation and source (tokens / characters / pages / audio seconds). Badge per card + total per project, visible in the dashboard |
| 🎨 | **Per-profile theme** | Each profile chooses its `dark` or `light` theme — saved with the profile and reapplied whenever profiles are switched |

---

## Architecture Overview

<p align="center">
  <img src="public/assets/architecture-overview.webp" alt="Architecture Overview" width="800" />
</p>

---

## Model Usage Map

<p align="center">
  <img src="public/assets/model-map.webp" alt="AI Model-to-Task Mapping" width="800" />
</p>

---

## User Journey

<p align="center">
  <img src="public/assets/user-journey.webp" alt="Student Learning Journey" width="800" />
</p>

---

## Deep Dive — Features

### Multimodal Input

EurekAI accepts 4 types of sources, moderated according to the profile (moderation enabled by default for child and teen profiles):

- **File import** — JPG, PNG, or PDF files processed by Mistral OCR — **OCR 4.1** (`mistral-ocr-4-1`) by default, **OCR 3** (`mistral-ocr-2512`) available in Settings (cheaper, ~½ the cost; reads handwriting better) — for printed text, tables, and handwriting; or text files (TXT, MD) imported directly. Multi-file uploads use an **upload session** system: individual progress per file, retry failed files without resubmitting the others, dismiss the session when complete. OCR exposes an averaged **confidence score** (`average`, clamped to `[0,1]`, calculated from `averagePageConfidenceScore` returned by Mistral), displayed in the UI as a tier badge `high` / `medium` / `low` (thresholds ~0.9 / ~0.7) — warns without blocking if the scan is poor quality. The document copy sent to Mistral for OCR is deleted as soon as processing ends, even on failure.
- **Free text** — Type or paste any content. Moderated before storage if moderation is enabled.
- **Voice input** — Record audio in the browser. Transcribed by **Voxtral Mini Transcribe 2** (`voxtral-mini-2602`) by default; **Voxtral Mini Transcribe 3** and **Voxtral Small Transcribe 3** (Mistral preview) available in Settings. The interface language is passed to the model (`language`) to optimize recognition.
- **Web / URL** — Paste one or more URLs to scrape content directly (Readability + Lightpanda for JS pages), or enter keywords for a web search through a Mistral Agent. The single field accepts both — URLs and keywords are separated automatically, and each result creates an independent source.

### AI Content Generation

Eight types of generated learning material:

| Generator | Model | Output |
|---|---|---|
| **Study notes** | `mistral-large-2512` | Title, summary, key points, vocabulary, quotes, anecdote |
| **Flashcards** | `mistral-large-2512` | Q&A cards with source references (configurable count) |
| **Multiple-choice quiz** | `mistral-large-2512` | Questions with 4 choices and one correct answer, explanations, adaptive review (configurable count) |
| **Fill-in-the-blank exercises** | `mistral-large-2512` | Sentences to complete with hints, forgiving validation (Levenshtein) |
| **Dictation** | `mistral-large-2512` + Voxtral TTS | Keywords dictated aloud (1 MP3/word) → keyboard input → strict correction (a missing accent counts as a mistake) with an explained rule |
| **Podcast** | `mistral-large-2512` + Voxtral TTS | Two-voice script → MP3 audio |
| **Illustration** | Agent `mistral-large-2512` | Educational image via the `image_generation` tool |
| **Voice quiz** | `mistral-large-2512` + Voxtral TTS + STT | TTS questions → STT answer → AI verification |

### AI Chat Tutor

A conversational tutor with full access to course documents:

- Uses `mistral-large-2512`
- **Tool calling**: can generate study notes, flashcards, quizzes, or fill-in-the-blank exercises during the conversation
- History of 50 messages per course
- Moderation if enabled for the profile: the message is checked, and flagged sources, sources whose checks failed, and sources not yet checked are excluded from the context and tools (checks for failed or unchecked sources are retried first, for up to 5 s)

### Automatic Router

The router uses `mistral-small-latest` to analyze source content and suggest the most relevant generators from the 8 available. The interface displays progress in real time: first an analysis phase, then individual generations with the option to cancel.

Auto runs on the server: it continues if the page is reloaded, another course is opened, or profiles are switched, and only one Auto runs per course at a time (a second tab joins the running one). The server starts at most 3 generations simultaneously per Mistral key. Each completed generation gets its own message, then a final summary appears once; if it finishes while another course is displayed, the message names its course. An individually canceled generation does not count as a failure in the summary. “Cancel all” stops the course's entire batch, with a single message. If the server restarts during an Auto run, it is marked as interrupted, with a “Resume” button that restarts only the unfinished generations without repeating the analysis.

At most 3 long-running generations launched from the tab run simultaneously (individually launched generations, review cards): subsequent ones wait their turn, and a course opens without waiting for ongoing generations to finish.

### Adaptive Learning

- **Quiz statistics**: tracks attempts and accuracy per question
- **Quiz review**: generates 5-10 new questions targeting weak concepts, based on the original quiz's sources (the moderation guard applies to those same sources)
- **Instruction detection**: detects study instructions ("I know my lesson if I can...") and prioritizes them in compatible text generators (study notes, flashcards, quizzes, fill-in-the-blank exercises). With moderation enabled, detection waits for source checks and reads only those deemed safe; the instruction retains its list of original sources: if one becomes flagged, the instruction is neither displayed nor applied, and if one is deleted, the instruction is erased. Its cost is counted
### Safety & parental controls

- **4 age groups**: child (≤10 years), teen (11-15), student (16-25), adult (26+)
- **Content moderation**: `mistral-moderation-2603` (Mistral Moderation 2) with 11 available categories, 6 blocked by default for new child/teen profiles (`sexual`, `hate_and_discrimination`, `violence_and_threats`, `criminal`, `selfharm`, `jailbreaking`; `criminal` added after testing on 50 lessons, including history, with no false positives). Categories are customizable per profile in settings; Moderation 2 split the former “dangerous content” category into `dangerous` + `criminal` (existing profiles are migrated automatically, and blocked categories also apply to previously imported sources). Safe by default: if the model's response does not allow a blocked category to be checked, the content is rejected (“Moderation unavailable”); with moderation enabled, both generation and chat exclude flagged sources, sources whose checks failed, and sources being checked. A source that has never been checked (imported while moderation was disabled, or an older project linked to a profile) is checked before use. Moderation interrupted by a restart resumes at startup if the server key allows it; otherwise, like moderation that failed, it resumes when the project is opened or at the next generation. A “Recheck” button reruns the check on demand. With moderation enabled, until a source is deemed safe, its content is hidden from the child (preview, text, original document); a parent can display it with their PIN for a single viewing. Spoken answers in the voice quiz are moderated before being checked. Dated ID pinned in `helpers/moderation-model.ts`: the deprecated alias `-latest` is no longer listed by the API.
- **Parental PIN**: SHA-256 hash, required for profiles under 15; at most 10 incorrect codes per quarter hour and per IP address (429 `rate_limited`). For a production deployment, use a slow, salted hash (Argon2id, bcrypt).
- **Server data**: `/output` only exposes project media (audio, images, imported files); `profiles.json`, `config.json`, `projects.json` and `project.json` are never served
- **Chat restrictions**: AI chat disabled by default for users under 16, can be enabled by parents

### Multi-profile system

- Multiple profiles with name, age, avatar, language preferences
- **Voices per profile** (`Profile.mistralVoices?: { host?, guest? }` — each role is optional) — each child can have their own pair of podcast/voice quiz voices
- **Theme per profile** (`Profile.theme: 'dark' | 'light'`) — switches automatically when changing profiles, persisted in the backend
- Projects linked to profiles via `profileId`; an older project without a profile is linked to the first profile that opens it, then moderated according to that profile
- Cascading deletion: deleting a profile deletes all its projects

### API cost tracking

Every billable Mistral call (chat, OCR, STT, TTS, agents), including instruction detection and spoken answers in the voice quiz, is instrumented to provide a **transparent** € estimate to the user. Moderation is free and is not counted. Agent tool fees are included: $0.03 per web search and $0.10 per generated image (Mistral rates), plus the tokens produced by these tools, which the estimate counts at the agent model's input rate.

- **Source of truth**: `helpers/pricing.ts` — `MODEL_PRICING` by model prefix (e.g.: `mistral-large` → input 0.5 €/M tokens, output 1.5 €/M tokens), `PRICING_SOURCES` with Mistral documentation URLs for periodic re-scraping
- **Supported units**: `tokens`, `characters` (TTS), `pages` (OCR), `audio-seconds` (STT) — conversion driven by `helpers/cost-calc.ts`
- **Instrumentation chain**: `helpers/tracked-client.ts` (wraps the Mistral client) → `helpers/usage-context.ts` (AsyncLocalStorage) → `helpers/cost-calc.ts` → `helpers/cost-persist.ts` → `helpers/cost-middleware.ts` (injection into the HTTP response)
- **UI**: cost badge per generation (`src/partials/cost-badge-gen.html`), per source (`cost-badge-src.html`), cumulative total in the dashboard (`Project.totalCost`)
- **Endpoints**: `/generate/*` and `/sources/*` responses decorate the returned object (`Generation` / `Source`) with `estimatedCost`, `usage` and `costBreakdown`. `POST /generate/route` adds a `costDelta: number` field for the routing cost alone; `POST /detect-consigne` (`{consigne, costDelta}`) and spoken answer checking also return their `costDelta`. `GET /projects/:pid` returns the project enriched with `totalCost` (sum calculated from `costLog[]`) + the full history

### TTS (Mistral Voxtral) & custom voices

- **Mistral Voxtral TTS**: **Voxtral TTS** (`voxtral-mini-tts-2603`) by default, **Voxtral TTS 3** (`voxtral-mini-tts-3-0`, Mistral preview, native voices in more languages) available as an option in Settings; 100% Mistral speech synthesis, no additional key required. Only voices accepted by the selected model are offered: Voxtral TTS rejects voices added with Voxtral 3
- **Custom voices**: parents can create their own voices through the Mistral Voices API (from an audio sample) and assign them to the host/guest roles — podcasts and voice quizzes are then read in a parent's voice, making the experience even more immersive for the child
- Two configurable voice roles: **host** (main narrator) and **guest** (second podcast voice)
- Full catalog of Mistral voices available in settings, filterable by language
- Playback (study sheet, podcast, dictation word) pauses when you leave its view and resumes where it stopped
- Audio for reading flashcards aloud is created on first playback, then retained with their generation: it is neither recreated nor billed again on each return
- Source markers (`[Source N]`) are not read aloud

### Internationalization

- Interface available in 9 languages: fr, en, es, pt, it, nl, de, hi, ar
- AI prompts support 15 languages (fr, en, es, de, it, pt, nl, ja, zh, ko, ar, hi, pl, ro, sv)
- Language configurable per profile

---

## Technical stack

| Layer | Technology | Role |
|---|---|---|
| **Runtime** | Node.js + TypeScript 6.x | Server and type safety |
| **Backend** | Express 5.x | REST API |
| **Development server** | Vite 8.x (Rolldown) + tsx | HMR, Handlebars partials, proxy |
| **Frontend** | HTML + TailwindCSS 4.x + Alpine.js 3.x | Reactive interface, TypeScript compiled by Vite |
| **Templating** | vite-plugin-handlebars | HTML composition through partials |
| **AI** | Mistral AI SDK | Chat, OCR, STT, TTS, Agents, Moderation |
| **TTS** | Mistral Voxtral TTS | `voxtral-mini-tts-2603` (optional Voxtral TTS 3), built-in speech synthesis |
| **Icons** | Lucide 1.x | SVG icon library |
| **Web scraping** | Readability + linkedom | Extraction of main web page content (Firefox Reader View technology) |
| **Headless browser** | Lightpanda | Ultra-light headless browser (Zig + V8) for JS/SPA pages — scraping fallback |
| **Markdown** | Marked | Markdown rendering in chat |
| **File uploads** | Multer 2.x | Multipart form handling |
| **Audio** | ffmpeg-static | Audio segment concatenation |
| **Tests** | Vitest | Unit tests — coverage measured by SonarCloud |
| **Persistence** | JSON files | Dependency-free storage |

---

## Model reference

| Model | Usage | Why |
|---|---|---|
| `mistral-large-2512` (Large 3, pinned default) | Study sheets, Flashcards, Podcasts, Quizzes, Fill-in-the-blank exercises, Chat, Voice quiz checking, Image Agent, Web Search Agent, Instruction detection | Best multilingual support + instruction following; pinned because the `mistral-large-latest` alias has served Large 4 since November 2026, which is too slow for our generations (Large 3 retirement announced for 30/04/2027) |
| `mistral-5-0-flash` / `mistral-5-0-nano` (Mistral 5 Flash and Nano, optional, preview) | All generations and chat, selectable in Settings | Cheaper ($0.21 / $0.60 and $0.105 / $0.30 per M tokens); reasoning always enabled, billed as output; Mistral preview, with no option to opt out of data collection |
| `mistral-ocr-4-1` (OCR 4.1, default) | Document OCR | Printed text, tables, handwriting ($4 / 1000 pages) |
| `mistral-ocr-2512` (OCR 3, optional) | Document OCR | Selectable in Settings, cheaper ($2 / 1000 pages), better at reading handwriting |
| `voxtral-mini-2602` (Voxtral Mini Transcribe 2, default) | Speech recognition (STT) | Voice input and spoken answers in the voice quiz ($0.003 / min) |
| `voxtral-mini-transcribe-3-0` / `voxtral-small-transcribe-3-0` (Transcribe 3, optional, preview) | Speech recognition (STT) | Selectable in Settings ($0.0035 / min and $0.004 / min) |
| `voxtral-mini-tts-2603` (Voxtral TTS, default) | Speech synthesis (TTS) | Podcasts, voice quiz, dictation, reading aloud ($16 / M characters) |
| `voxtral-mini-tts-3-0` (Voxtral TTS 3, optional, preview) | Speech synthesis (TTS) | Selectable in Settings, native voices in more languages ($13 / M characters) |
| `mistral-moderation-2603` | Content moderation | 6 categories blocked for children/teens (including `jailbreaking`) |
| `mistral-small-latest` | Automatic router | Fast content analysis for routing decisions |

On phones, Settings displays the selected model's full label below each selector (price, “Recommended” or “Preview”), which was truncated when the menu was closed.

---

## Quick start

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

> **Note**: Mistral Voxtral TTS is the only TTS provider — no additional key required beyond `MISTRAL_API_KEY`.

> **User-entered API key**: `MISTRAL_API_KEY` is now **optional**. If it is absent, the app still starts and prompts each user to enter **their own Mistral key** in the interface. The key is **stored in the browser** (encrypted via Web Crypto + IndexedDB in a secure context) and sent with each request — **never persisted on the server**. Precedence: profile key > global browser key > `MISTRAL_API_KEY` (env). Setting `EUREKAI_REQUIRE_USER_KEY=true` requires each user to provide their key (the environment key is then used only for preloading).

> **Local HTTPS (tablet/LAN)**: `localhost` is already a secure context. For LAN access (tablet), generate a local certificate and enable HTTPS: the browser can then encrypt the key it stores, and the key is encrypted in transit:
> ```bash
> ./scripts/gen-cert.sh 192.168.1.42   # mkcert si dispo, sinon openssl self-signed
> export HTTPS_KEY=certs/key.pem HTTPS_CERT=certs/cert.pem
> npm run dev                          # Express + Vite en HTTPS
> ```

### Environment variables

| Variable | Required | Default | Role |
|---|---|---|---|
| `MISTRAL_API_KEY` | optional | — | Mistral API key (chat, OCR, STT, Voxtral TTS, agents, moderation). If absent, the user enters their key in the app (stored in the browser, never on the server) |
| `EUREKAI_REQUIRE_USER_KEY` | optional | `false` | `true` → disables fallback to `MISTRAL_API_KEY` for AI requests (each user MUST provide their key). Useful on an exposed instance |
| `HTTPS_KEY` / `HTTPS_CERT` | optional | — | TLS key/cert paths (see `scripts/gen-cert.sh`) → Express and Vite serve over HTTPS (secure context for LAN/tablet) |
| `PORT` | optional | `3000` | Express backend HTTP port |
| `NODE_ENV` | optional | `development` | If `production` → Express serves the frontend from `dist/` (otherwise `public/`) |
| `SONAR_TOKEN` | optional CI | — | Used only by the SonarCloud GitHub Actions workflow |

### Tests, code quality and contributing

```bash
npm test                # vitest (déclenche pretest : typecheck + lint:complexity + lint:ci + lint:deadcode)
npm run test:coverage   # couverture vitest
npm run lint            # ESLint + typescript-eslint + sonarjs
npm run lint:fix        # auto-fix
npm run format          # prettier
npm run security        # Opengrep (SAST local) — bloque sur finding ERROR
```

**Git hooks (Husky)**: `pre-commit` runs `scripts/pre-commit-fast.sh` (conflicts, large files, shellcheck), `lint-staged` then `npm test` in sequence; `pre-push` first runs a blocking `npm audit` check (blocks as soon as any dependency, even a transitive one, has a `critical`-level vulnerability, see `scripts/audit-verdict.mjs`), then `npm run security`. Each hook blocks the commit/push as soon as one of its steps fails.

**External tools (optional for running the application, required for `pretest` and `npm run security`)**:

```bash
# Lizard (Python) pour lint:complexity (CCN > 8 sur l'allowlist)
pipx install lizard          # ou : pipx run lizard

# Opengrep (binaire standalone ~40 Mo) pour npm run security
./scripts/install-opengrep.sh   # installe dans ~/.local/bin/
```

Without these tools, `npm test` fails at `pretest` (lizard missing) and `npm run security` fails (opengrep missing). The husky hooks then block the commit/push.

---

## Container deployment

The image is published on **GitHub Container Registry**:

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

> **`:U`**: rootless Podman flag that automatically adjusts volume permissions.

```bash
# Build local
podman build -t eurekai -f Containerfile .

# Publier sur ghcr.io (mainteneurs)
./scripts/publish-ghcr.sh
```

---

## Project structure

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
  stt-models.ts           — Source de vérité sélection transcription (Mini Transcribe 2 défaut / Transcribe 3 option) + normalizeSttModel
  tts-models.ts           — Source de vérité sélection synthèse vocale (Voxtral TTS défaut / TTS 3 option) + compatibilité des voix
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

> **For AI agents contributing code**: consult [`CLAUDE.md`](CLAUDE.md) (cross-cutting rules, index) and the detailed rules in [`.claude/rules/`](.claude/rules/), loaded on demand according to the files read or modified, for detailed architectural context, mandatory rules (error codes, cost tracking, and prompts without meta words, meaning without document descriptors such as its type, because the model would copy these words into its outputs) and known pitfalls (Lizard CCN, Opengrep, Codacy/Semgrep migration).

---

## API reference

### Config
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/config` | Current configuration |
| `PUT` | `/api/config` | Update config (models, voices, TTS model) |
| `GET` | `/api/config/status` | API status: `mistral` (Mistral key set), `ttsAvailable` (alias of `mistral`, Mistral Voxtral is the only TTS provider) |
| `POST` | `/api/config/reset` | Reset to default config |
| `GET` | `/api/config/voices` | List Mistral TTS voices (optional `?lang=fr`) |
| `GET` | `/api/moderation-categories` | Available moderation categories + defaults by age |
| `POST` | `/api/providers/mistral/validate` | Validate a user-entered Mistral key — always 200 `{status}` (`ok`/`invalid`/`quota`/`network`/`missing`), no environment fallback |

### Profiles
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/profiles` | List all profiles |
| `POST` | `/api/profiles` | Create a profile |
| `PUT` | `/api/profiles/:id` | Update a profile (PIN required for < 15 years; 10 incorrect PINs / 15 min → 429 `rate_limited`) |
| `DELETE` | `/api/profiles/:id` | Delete a profile + cascading project deletion `{pin?}` → `{ok, deletedProjects}` |

### Projects
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/projects` | List projects (optional `?profileId=`) |
| `POST` | `/api/projects` | Create a project `{name, profileId}` |
| `GET` | `/api/projects/:pid` | Project details; `?profileId=` links a project without a profile to the profile that opens it |
| `PUT` | `/api/projects/:pid` | Rename `{name}` |
| `DELETE` | `/api/projects/:pid` | Delete the project |
| `GET` | `/api/projects/:pid/events` | Real-time SSE stream (`event: generation`) of generation transitions (`completed`/`failed`/`cancelled`) + keep-alive heartbeat |
### Sources
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/projects/:pid/sources/upload` | Multipart file import (OCR for JPG/PNG/PDF, direct reading for TXT/MD) |
| `POST` | `/api/projects/:pid/sources/text` | Free text `{text}` |
| `POST` | `/api/projects/:pid/sources/voice` | Voice STT (multipart audio) |
| `POST` | `/api/projects/:pid/sources/websearch` | URL scraping or web search `{query}` — returns an array of sources; 422 `url_blocked` if all addresses are rejected (internal network), 502 `all_sources_failed` if no source could be created |
| `POST` | `/api/projects/:pid/sources/moderate` | Resume pending or failed moderation checks `{sourceIds?}` (at most 10 per call, wait ≤ 10 s) → `{sources: [{id, moderation}]}` |
| `DELETE` | `/api/projects/:pid/sources/:sid` | Delete a source, its imported file, and the instruction that depends on it → `{ok, consigne}` |
| `POST` | `/api/projects/:pid/moderate` | Moderate `{text}` |
| `POST` | `/api/projects/:pid/detect-consigne` | Detect revision instructions (verified sources only) → `{consigne, costDelta}` |

### Generation
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/projects/:pid/generate/summary` | Revision sheet |
| `POST` | `/api/projects/:pid/generate/flashcards` | Flashcards |
| `POST` | `/api/projects/:pid/generate/quiz` | Multiple-choice quiz (4 choices, only one correct answer) |
| `POST` | `/api/projects/:pid/generate/fill-blank` | Fill-in-the-blank exercises |
| `POST` | `/api/projects/:pid/generate/dictation` | Dictation (words + example sentences + rules, 1 TTS audio per word; also offered by the auto-router) |
| `POST` | `/api/projects/:pid/generate/podcast` | Podcast |
| `POST` | `/api/projects/:pid/generate/image` | Illustration |
| `POST` | `/api/projects/:pid/generate/quiz-vocal` | Voice quiz |
| `POST` | `/api/projects/:pid/generate/quiz-review` | Adaptive revision `{generationId, weakQuestions}` |
| `POST` | `/api/projects/:pid/generate/remediation-summary` | Review sheet targeting incorrectly answered quiz questions `{generationId, weakQuestions}` — called in parallel with `quiz-review` by the remediation button in the quiz view |
| `POST` | `/api/projects/:pid/generate/route` | Routing analysis (plan of generators to launch) — returns `{plan, costDelta}` (routing cost only) |
| `POST` | `/api/projects/:pid/generate/auto/start` | Launch a server-side Auto batch `{runId, …}`: immediate 202 response, followed by background analysis and steps, at most 3 concurrent steps per Mistral key; the batch continues if the page is reloaded. 409 `auto_busy` if a batch is already running for this course |
| `POST` | `/api/projects/:pid/generate/auto/resume` | Resume an Auto batch interrupted by a server restart `{runId}`: its interrupted steps restart with the key from this request, without repeating the analysis (202 response) |
| `GET` | `/api/projects/:pid/auto-runs/:runId` | Auto batch status: analysis, steps, and the outcome of each |
| `POST` | `/api/projects/:pid/auto-runs/:runId/cancel` | Cancel an entire Auto batch (an individual step is canceled like a generation) |

All generation routes accept `{sourceIds?, lang?, ageGroup?, count?, useConsigne?}`; an unknown `ageGroup` or a `lang` that is not a valid language code (expected: `fr`, `pt-BR`…) → 400 `invalid_input`, before any AI call. `quiz-review` and `remediation-summary` also require `{generationId, weakQuestions}` and operate on the original quiz's sources.

### Generations CRUD
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/projects/:pid/generations/:gid/quiz-attempt` | Submit quiz answers `{answers}` |
| `POST` | `/api/projects/:pid/generations/:gid/fill-blank-attempt` | Submit fill-in-the-blank answers `{answers}` |
| `POST` | `/api/projects/:pid/generations/:gid/dictation-attempt` | Submit dictation answers `{answers}` (strict server-side scoring) |
| `POST` | `/api/projects/:pid/generations/:gid/vocal-answer` | Check a spoken answer (audio + questionIndex); the spoken answer is moderated before being checked (rejection: 400 `quiz.answerBlocked`), cost returned in `costDelta` |
| `POST` | `/api/projects/:pid/generations/:gid/read-aloud` | TTS read-aloud (sheets/flashcards) |
| `POST` | `/api/projects/:pid/generations/:gid/cancel` | Cancel an ongoing generation (the only way to cancel a pending generation) |
| `PUT` | `/api/projects/:pid/generations/:gid` | Rename `{title}` |
| `DELETE` | `/api/projects/:pid/generations/:gid` | Delete the generation and its media (audio, image) |

### Chat
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/projects/:pid/chat` | Retrieve chat history |
| `POST` | `/api/projects/:pid/chat` | Send a message `{message, lang, ageGroup, useConsigne?}` |
| `DELETE` | `/api/projects/:pid/chat` | Clear chat history |

---

## Architectural decisions

| Decision | Rationale |
|---|---|
| **Alpine.js over React/Vue** | Minimal footprint, lightweight reactivity with TypeScript compiled by Vite. Perfect for a hackathon where speed matters. |
| **JSON file persistence** | Zero dependencies, instant startup. No database to configure — just start and go. |
| **Vite + Handlebars** | The best of both worlds: fast HMR for development, HTML partials for code organization, Tailwind JIT. |
| **Centralized prompts** | All AI prompts in `prompts.ts` — easy to iterate on, test, and adapt by language/age group. |
| **Multiple-generation system** | Each generation is an independent object with its own ID — allows multiple sheets, quizzes, etc. per course. |
| **Age-adapted prompts** | 4 age groups with different vocabulary, complexity, and tone — the same content teaches differently depending on the learner. |
| **Agent-based features** | Image generation and web search use temporary Mistral Agents — a clean lifecycle with automatic cleanup. |
| **Smart URL scraping** | A single field accepts a mix of URLs and keywords — URLs are scraped via Readability (static pages) with a Lightpanda fallback (JS/SPA pages), while keywords trigger a Mistral web_search Agent. Each result creates an independent source. |
| **100% Mistral TTS** | Mistral Voxtral TTS (no additional key beyond `MISTRAL_API_KEY`) — speech synthesis integrated into cost tracking and voice selection by language. |

---

## Credits & acknowledgments

- **[Mistral AI](https://mistral.ai)** — AI models (Large, OCR, Voxtral STT, Voxtral TTS, Moderation, Small) + Worldwide Hackathon
- **[Alpine.js](https://alpinejs.dev)** — Lightweight reactive framework
- **[TailwindCSS](https://tailwindcss.com)** — Utility CSS framework
- **[Vite](https://vitejs.dev)** — Frontend build tool
- **[Lucide](https://lucide.dev)** — Icon library
- **[Marked](https://marked.js.org)** — Markdown parser
- **[Readability](https://github.com/mozilla/readability)** — Web content extraction (Firefox Reader View technology)
- **[Lightpanda](https://lightpanda.io)** — Ultra-lightweight headless browser for scraping JS/SPA pages
- **[Luciole](https://luciole-vision.com)** — Font designed for visually impaired readers, © Laurent Bourcellier & Jonathan Perez, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (“Reading comfort” option in profiles)

Started during the Mistral AI Worldwide Hackathon (March 2026), developed entirely by AI with [Claude Code](https://code.claude.com/), [Codex](https://openai.com/codex/), and [Gemini CLI](https://geminicli.com/).

---

## Author

**Julien LS** — [contact@jls42.org](mailto:contact@jls42.org)

## License

[AGPL-3.0](LICENSE) — Copyright (C) 2026 Julien LS

**Article translated from fr to en with gpt-6.1-sol.**
