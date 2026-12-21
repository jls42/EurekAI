<p align="center">
  <img src="public/assets/logo.webp" alt="Logo EurekAI" width="120" />
</p>

<h1 align="center">EurekAI</h1>

<p align="center">
  <strong>Trasforma qualsiasi contenuto in un'esperienza di apprendimento interattiva — con la tecnologia di <a href="https://mistral.ai">Mistral AI</a>.</strong>
</p>

<p align="center">
  <a href="README-en.md">🇬🇧 English</a> · <a href="README-es.md">🇪🇸 Español</a> · <a href="README-pt.md">🇧🇷 Português</a> · <a href="README-de.md">🇩🇪 Deutsch</a> · <a href="README-it.md">🇮🇹 Italiano</a> · <a href="README-nl.md">🇳🇱 Nederlands</a> · <a href="README-ar.md">🇸🇦 العربية</a><br>
  <a href="README-hi.md">🇮🇳 हिन्दी</a> · <a href="README-zh.md">🇨🇳 中文</a> · <a href="README-ja.md">🇯🇵 日本語</a> · <a href="README-ko.md">🇰🇷 한국어</a> · <a href="README-pl.md">🇵🇱 Polski</a> · <a href="README-ro.md">🇷🇴 Română</a> · <a href="README-sv.md">🇸🇪 Svenska</a>
</p>

<p align="center">
  <a href="https://www.youtube.com/watch?v=_b1TQz2leoI"><img src="https://img.shields.io/badge/▶️_Voir_la_démo-YouTube-red?style=for-the-badge&logo=youtube" alt="Demo YouTube"></a>
</p>

<h4 align="center">📊 Qualità del codice</h4>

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

## La storia — Perché EurekAI?

**EurekAI** è nato durante il [Mistral AI Worldwide Hackathon](https://luma.com/mistralhack-online) ([sito ufficiale](https://worldwide-hackathon.mistral.ai/)) (marzo 2026). Mi serviva un tema — e l'idea è nata da qualcosa di molto concreto: preparo regolarmente le verifiche con mia figlia, e ho pensato che dovesse essere possibile rendere tutto più ludico e interattivo grazie all'IA.

L'obiettivo: prendere **qualsiasi input** — una foto della lezione, un testo copiato e incollato, una registrazione vocale, una ricerca web — e trasformarlo in **schede di ripasso, flashcard, quiz, podcast, testi da completare, illustrazioni e altro ancora**. Il tutto alimentato dai modelli di Mistral AI, azienda francese, il che rende EurekAI una soluzione naturalmente adatta agli studenti scolarizzati in francese.

Il [prototipo iniziale](https://github.com/jls42/worldwide-hackathon.mistral.ai) è stato realizzato in 48 ore durante l'hackathon come proof of concept basata sui servizi Mistral — già funzionante, ma limitato. Da allora, EurekAI è diventato un vero progetto: testi da completare, navigazione negli esercizi, web scraping, moderazione parentale configurabile, revisione approfondita del codice e molto altro. Tutto il codice è generato dall'IA — principalmente [Claude Code](https://code.claude.com/), con alcuni contributi tramite [Codex](https://openai.com/codex/) e [Gemini CLI](https://geminicli.com/).

---

## Panoramica

<p align="center">
  <img src="docs/screenshots/eurekai-tour.gif" alt="Tour guidato di EurekAI: fonti, scheda, quiz, flashcard, illustrazioni" width="820" />
</p>

| | |
|---|---|
| ![Dashboard](docs/screenshots/dashboard.webp)<br>**Dashboard** — generazioni recenti, costo stimato per scheda e totale del progetto, pulsante «Auto — Magia!» | ![Fonti](docs/screenshots/sources.webp)<br>**Fonti** — importazione foto/PDF/testo/voce/web, generazione in un clic, rilevamento delle consegne |

Ogni fonte importata mostra il proprio [punteggio di affidabilità OCR, la moderazione e il costo stimato](docs/screenshots/sources-list.webp).

### I componenti in azione

| | |
|---|---|
| ![Scheda di ripasso](docs/screenshots/notes.gif)<br>**Scheda di ripasso** — punti chiave, vocabolario, citazioni con fonti, lettura audio per sezione | ![Quiz](docs/screenshots/quiz.gif)<br>**Quiz a scelta multipla** — una sola risposta corretta per domanda, feedback immediato con spiegazione, navigazione passo-passo |
| ![Flashcard](docs/screenshots/flashcards.gif)<br>**Flashcard** — carta da girare e poi autovalutazione «lo sapevo / non lo sapevo» | ![Testi da completare](docs/screenshots/fillblank.gif)<br>**Testi da completare** — suggerimento su richiesta, convalida tollerante |
| ![Dettato](docs/screenshots/dictation.gif)<br>**Dettato** — parola dettata in audio, correzione rigorosa lettera per lettera | ![Quiz vocale](docs/screenshots/vocal-quiz.gif)<br>**Quiz vocale** — domanda letta ad alta voce, risposta al microfono |
| ![Podcast](docs/screenshots/podcast.gif)<br>**Podcast** — mini-podcast a 2 voci, copione dialogato consultabile | ![Illustrazioni](docs/screenshots/illustrations.gif)<br>**Illustrazioni** — immagini educative generate da un Agent |
| ![Tutor IA](docs/screenshots/chat.gif)<br>**Tutor IA** — chat basata sui documenti del corso, risposte spiegate, può generare quiz e flashcard | |

### Primi passi

| | |
|---|---|
| ![Scelta del profilo](docs/screenshots/login.gif)<br>**Scelta del profilo** — ogni bambino ha il proprio spazio, il proprio avatar e la propria lingua | ![Creazione del profilo](docs/screenshots/profile-create.gif)<br>**Creazione del profilo** — età, avatar, PIN parentale per i minori di 15 anni |
| ![Creazione del corso](docs/screenshots/course.gif)<br>**Creazione del corso** — un progetto per ogni lezione, pronto a ricevere fonti | ![Impostazioni](docs/screenshots/settings.gif)<br>**Impostazioni** — stato API, scelta dei modelli IA con tariffe visualizzate |

---

## Funzionalità

| | Funzionalità | Descrizione |
|---|---|---|
| 📷 | **Importazione di file** | Importa le tue lezioni — foto, PDF (tramite Mistral OCR con punteggio di affidabilità medio, livelli `high`/`medium`/`low`) o file di testo (TXT, MD). Sessioni di caricamento con nuovo tentativo per singolo file e avanzamento individuale |
| 📝 | **Inserimento testo** | Digita o incolla qualsiasi testo direttamente |
| 🎤 | **Input vocale** | Registrati — Voxtral STT trascrive la tua voce |
| 🌐 | **Web / URL** | Incolla un URL (scraping diretto tramite Readability + Lightpanda) o digita una ricerca (Agent Mistral web_search) |
| 📄 | **Schede di ripasso** | Appunti strutturati con punti chiave, vocabolario, citazioni, aneddoti |
| 🃏 | **Flashcard** | Carte D/R interattive, lettura audio dialogata |
| ❓ | **Quiz a scelta multipla** | Domande a 4 opzioni di cui una sola risposta corretta, con ripasso adattivo degli errori (numero configurabile) |
| ✏️ | **Testi da completare** | Esercizi di completamento con suggerimenti e convalida tollerante |
| 🔤 | **Dettato** | Parole dettate in audio (Voxtral TTS) da un elenco importato, inserimento da tastiera, correzione rigorosa lettera per lettera con regola ortografica spiegata |
| 🎙️ | **Podcast** | Mini-podcast a 2 voci in audio — voci Mistral predefinite o voci personalizzate (genitori!) |
| 🖼️ | **Illustrazioni** | Immagini educative generate da un Agent Mistral |
| 🗣️ | **Quiz vocale** | Domande lette ad alta voce (voce personalizzata possibile), risposta orale, verifica IA |
| 💬 | **Tutor IA** | Chat contestuale con i documenti del tuo corso, con chiamata di strumenti |
| 🧠 | **Router automatico** | Un router basato su `mistral-small-latest` analizza il contenuto e propone una combinazione di generatori tra gli 8 tipi disponibili |
| 🔁 | **Continuità tra i corsi** | Importazioni, generazioni automatiche, registrazione al microfono, chat, ricerca web e lettura ad alta voce continuano per il rispettivo corso quando se ne apre un altro; una notifica indica il nome del corso quando terminano altrove |
| 🔒 | **Controllo parentale** | Moderazione configurabile per profilo (categorie personalizzabili), PIN parentale, restrizioni della chat |
| 🌍 | **Multilingue** | Interfaccia disponibile in 9 lingue; generazione IA pilotabile in 15 lingue tramite i prompt |
| 🔊 | **Lettura ad alta voce** | Ascolta le schede e le flashcard (dialogo domanda/risposta) tramite Mistral Voxtral TTS |
| 💶 | **Monitoraggio dei costi API** | Stima trasparente del costo in € di ogni generazione e fonte (token / caratteri / pagine / secondi audio). Badge per scheda + totale per progetto, visibile nella dashboard |
| 🎨 | **Tema per profilo** | Ogni profilo sceglie il proprio tema `dark` o `light` — memorizzato con il profilo e riapplicato a ogni cambio di profilo |

---

## Panoramica dell'architettura

<p align="center">
  <img src="public/assets/architecture-overview.webp" alt="Panoramica dell'architettura" width="800" />
</p>

---

## Mappa di utilizzo dei modelli

<p align="center">
  <img src="public/assets/model-map.webp" alt="Mappatura dei modelli IA alle attività" width="800" />
</p>

---

## Percorso utente

<p align="center">
  <img src="public/assets/user-journey.webp" alt="Percorso di apprendimento dello studente" width="800" />
</p>

---

## Approfondimento — Funzionalità

### Input multimodale

EurekAI accetta 4 tipi di fonti, moderate in base al profilo (moderazione attivata per impostazione predefinita per i profili bambino e adolescente):

- **Importazione di file** — File JPG, PNG o PDF elaborati da OCR Mistral — **OCR 4.1** (`mistral-ocr-4-1`) per impostazione predefinita, **OCR 3** (`mistral-ocr-2512`) opzionale nelle Impostazioni (meno costoso, ~½ del costo; legge meglio la scrittura a mano) — per testo stampato, tabelle e scrittura a mano; oppure file di testo (TXT, MD) importati direttamente. I caricamenti multi-file utilizzano un sistema di **sessioni di caricamento**: avanzamento individuale per file, nuovo tentativo del file non riuscito senza reinviare gli altri, chiusura della sessione al termine. L'OCR espone un **punteggio di affidabilità** medio (`average`, limitato in `[0,1]`, calcolato a partire da `averagePageConfidenceScore` restituiti da Mistral), mostrato nell'interfaccia utente come badge di livello `high` / `medium` / `low` (soglie ~0,9 / ~0,7) — avvisa senza bloccare se la scansione è di bassa qualità. La copia del documento inviata a Mistral per l'OCR viene eliminata non appena termina l'elaborazione, anche in caso di errore.
- **Testo libero** — Digita o incolla qualsiasi contenuto. Moderato prima dell'archiviazione se la moderazione è attiva.
- **Input vocale** — Registra l'audio nel browser. Trascritto da **Voxtral Mini Transcribe 2** (`voxtral-mini-2602`) per impostazione predefinita; **Voxtral Mini Transcribe 3**, **Voxtral Small Transcribe 3** e **Voxtral Small Transcribe 3.1** (anteprime Mistral) opzionali nelle Impostazioni. La lingua dell'interfaccia viene trasmessa al modello (`language`) per ottimizzare il riconoscimento.
- **Web / URL** — Incolla uno o più URL per estrarre direttamente il contenuto (Readability + Lightpanda per le pagine JS), oppure digita delle parole chiave per una ricerca web tramite Agent Mistral. Il campo unico accetta entrambi — URL e parole chiave vengono separati automaticamente e ogni risultato crea una fonte indipendente.

### Generazione di contenuti IA

Otto tipi di materiale didattico generato:

| Generatore | Modello | Output |
|---|---|---|
| **Scheda di ripasso** | `mistral-large-2512` | Titolo, riepilogo, punti chiave, vocabolario, citazioni, aneddoto |
| **Flashcard** | `mistral-large-2512` | Carte D/R con riferimenti alle fonti (numero configurabile) |
| **Quiz a scelta multipla** | `mistral-large-2512` | Domande a 4 opzioni di cui una sola risposta corretta, spiegazioni, ripasso adattivo (numero configurabile) |
| **Testi da completare** | `mistral-large-2512` | Frasi da completare con suggerimenti, convalida tollerante (Levenshtein) |
| **Dettato** | `mistral-large-2512` + Voxtral TTS | Parole chiave dettate in audio (1 MP3/parola) → inserimento da tastiera → correzione rigorosa (un accento dimenticato conta come errore) con regola spiegata |
| **Podcast** | `mistral-large-2512` + Voxtral TTS | Copione a 2 voci → audio MP3 |
| **Illustrazione** | Agent `mistral-large-2512` | Immagine educativa tramite lo strumento `image_generation` |
| **Quiz vocale** | `mistral-large-2512` + Voxtral TTS + STT | Domande TTS → risposta STT → verifica IA |

### Tutor IA tramite chat

Un tutor conversazionale con accesso completo ai documenti del corso:

- Utilizza `mistral-large-2512`
- **Chiamata di strumenti**: può generare schede, flashcard, quiz o testi da completare durante la conversazione
- Cronologia di 50 messaggi per corso
- Moderazione se attivata per il profilo: il messaggio viene verificato e le fonti segnalate, quelle la cui verifica non è riuscita e quelle non ancora verificate vengono escluse dal contesto e dagli strumenti (la verifica delle fonti non riuscite o non ancora verificate viene prima rilanciata, per al massimo 5 s)

### Router automatico

Il router utilizza `mistral-small-latest` per analizzare il contenuto delle fonti e proporre i generatori più pertinenti tra gli 8 disponibili. L'interfaccia mostra l'avanzamento in tempo reale: prima una fase di analisi, poi le singole generazioni con possibilità di annullamento.

L'Auto viene eseguito sul server: continua se la pagina viene ricaricata, se si apre un altro corso o se si cambia profilo, e un solo Auto alla volta viene eseguito per corso (una seconda scheda si unisce a quello in corso). Il server avvia al massimo 3 generazioni contemporaneamente per chiave Mistral. Ogni generazione completata ha il proprio messaggio, poi viene mostrato un riepilogo finale una sola volta; se termina mentre è visualizzato un altro corso, il messaggio ne indica il nome. Una generazione annullata singolarmente non conta come un errore nel riepilogo. «Annulla tutto» interrompe l'intero lotto del corso, con un unico messaggio. Se il server si riavvia durante un Auto, questo viene segnalato come interrotto, con un pulsante «Riprendi» che rilancia solo le generazioni non ancora terminate, senza rifare l'analisi.

Al massimo 3 generazioni lunghe avviate dalla scheda vengono eseguite contemporaneamente (generazioni avviate una per una, schede di richiamo): le successive attendono il proprio turno e un corso si apre senza aspettare la fine delle generazioni in corso.

### Apprendimento adattivo

- **Statistiche dei quiz**: tracciamento dei tentativi e della precisione per domanda
- **Ripasso del quiz**: genera 5-10 nuove domande mirate ai concetti deboli, a partire dalle fonti del quiz originale (il controllo di moderazione riguarda queste stesse fonti)
- **Rilevamento delle consegne**: rileva le istruzioni di ripasso ("So la mia lezione se so...") e le dà priorità nei generatori testuali compatibili (scheda, flashcard, quiz, testi da completare). Con la moderazione attiva, il rilevamento attende la verifica delle fonti e legge solo quelle ritenute sicure; la consegna conserva l'elenco delle proprie fonti originali: se una di esse viene segnalata, la consegna non viene né mostrata né applicata, e se una di esse viene eliminata, la consegna viene cancellata. Il suo costo viene conteggiato

### Sicurezza e controllo parentale

- **4 fasce d'età**: bambino (≤10 anni), adolescente (11-15), studente (16-25), adulto (26+)
- **Moderazione dei contenuti**: `mistral-moderation-2603` (Mistral Moderation 2) con 11 categorie disponibili, 6 bloccate per impostazione predefinita per i nuovi profili bambino/adolescente (`sexual`, `hate_and_discrimination`, `violence_and_threats`, `criminal`, `selfharm`, `jailbreaking`; `criminal` aggiunto dopo una verifica su 50 lezioni, storia inclusa, senza alcun falso positivo). Categorie personalizzabili per profilo nelle impostazioni; Moderation 2 ha suddiviso la vecchia categoria «contenuto pericoloso» in `dangerous` + `criminal` (i profili esistenti vengono migrati automaticamente e le categorie bloccate si applicano anche alle fonti già importate). Sicurezza predefinita: se la risposta del modello non consente di verificare una categoria bloccata, il contenuto viene rifiutato («Moderazione non disponibile»); con la moderazione attiva, sia la generazione sia la chat escludono le fonti segnalate, quelle la cui verifica è fallita e quelle in corso di verifica. Una fonte mai verificata (importata quando la moderazione era disattivata, oppure un vecchio progetto associato a un profilo) viene verificata prima dell'uso. Una moderazione interrotta da un riavvio viene ripresa all'avvio se la chiave del server lo consente; altrimenti, come una moderazione andata in errore, viene ripresa all'apertura del progetto o alla generazione successiva. Un pulsante «Riverifica» riavvia la verifica su richiesta. Con la moderazione attiva, finché una fonte non è giudicata sicura, il suo contenuto è nascosto al bambino (anteprima, testo, documento originale); un genitore può visualizzarlo con il proprio PIN, per una sola consultazione. La risposta orale del quiz vocale viene moderata prima di essere verificata. ID datato fissato in `helpers/moderation-model.ts`: l'alias `-latest`, deprecato, non è più elencato dall'API.
- **PIN parentale**: hash SHA-256, richiesto per i profili di età inferiore a 15 anni; massimo 10 codici errati ogni quarto d'ora per indirizzo IP (429 `rate_limited`). Per un deployment in produzione, prevedere un hash lento con salt (Argon2id, bcrypt).
- **Dati del server**: `/output` pubblica solo i file multimediali dei progetti (audio, immagini, file importati); `profiles.json`, `config.json`, `projects.json` e i `project.json` non vengono mai serviti
- **Restrizioni della chat**: chat IA disattivata per impostazione predefinita per i minori di 16 anni, attivabile dai genitori

### Sistema multi-profilo

- Profili multipli con nome, età, avatar, preferenze di lingua
- **Voci per profilo** (`Profile.mistralVoices?: { host?, guest? }` — ogni ruolo è facoltativo) — ogni bambino può avere la propria coppia di voci podcast/quiz vocale
- **Tema per profilo** (`Profile.theme: 'dark' | 'light'`) — cambio automatico al cambio di profilo, persistito lato backend
- Progetti collegati ai profili tramite `profileId`; un vecchio progetto senza profilo viene associato al primo profilo che lo apre, poi moderato in base a quel profilo
- Eliminazione a cascata: eliminare un profilo elimina tutti i suoi progetti

### Monitoraggio dei costi API

Ogni chiamata Mistral fatturabile (chat, OCR, STT, TTS, agenti), incluse il rilevamento della consegna e le risposte orali del quiz vocale, è strumentata per fornire una stima in € **trasparente** all'utente. La moderazione, gratuita, non viene conteggiata. I costi degli strumenti degli agenti sono inclusi: 0,03 $ per ricerca web e 0,10 $ per immagine generata (tariffe Mistral), più i token prodotti da questi strumenti, che la stima calcola alla tariffa di input del modello dell'agente.

- **Fonte di verità**: `helpers/pricing.ts` — `MODEL_PRICING` per prefisso di modello (es: `mistral-large` → input 0,5 €/M token, output 1,5 €/M token), `PRICING_SOURCES` con URL della documentazione Mistral per re-scraping periodico
- **Unità supportate**: `tokens`, `characters` (TTS), `pages` (OCR), `audio-seconds` (STT) — conversione gestita da `helpers/cost-calc.ts`
- **Catena di strumentazione**: `helpers/tracked-client.ts` (incapsula il client Mistral) → `helpers/usage-context.ts` (AsyncLocalStorage) → `helpers/cost-calc.ts` → `helpers/cost-persist.ts` → `helpers/cost-middleware.ts` (iniezione nella risposta HTTP)
- **UI**: badge costo per generazione (`src/partials/cost-badge-gen.html`), per fonte (`cost-badge-src.html`), totale cumulato nella dashboard (`Project.totalCost`)
- **Endpoint**: le risposte `/generate/*` e `/sources/*` decorano l'oggetto restituito (`Generation` / `Source`) con `estimatedCost`, `usage` e `costBreakdown`. `POST /generate/route` aggiunge un campo `costDelta: number` per il solo costo del routing; `POST /detect-consigne` (`{consigne, costDelta}`) e la verifica di una risposta orale restituiscono anch'essi il proprio `costDelta`. `GET /projects/:pid` restituisce il progetto arricchito con `totalCost` (somma calcolata da `costLog[]`) + la cronologia completa

### TTS (Mistral Voxtral) e voci personalizzate

- **Mistral Voxtral TTS**: **Voxtral TTS** (`voxtral-mini-tts-2603`) predefinito, **Voxtral TTS 3** (`voxtral-mini-tts-3-0`) e **Voxtral TTS 3.1** (`voxtral-mini-tts-3-1`), anteprime Mistral con voci native in più lingue, opzionali nelle Impostazioni; sintesi vocale 100% Mistral, nessuna chiave aggiuntiva necessaria. Vengono proposte solo le voci accettate dal modello scelto: Voxtral TTS rifiuta le voci aggiunte con Voxtral 3
- **Voci personalizzate**: i genitori possono creare le proprie voci tramite l'API Mistral Voices (a partire da un campione audio) e assegnarle ai ruoli host/ospite — i podcast e i quiz vocali vengono così letti con la voce di un genitore, rendendo l'esperienza ancora più coinvolgente per il bambino
- Due ruoli vocali configurabili: **host** (narratore principale) e **ospite** (seconda voce del podcast)
- Catalogo completo delle voci Mistral disponibile nelle impostazioni, filtrabile per lingua
- Una riproduzione (scheda, podcast, parola di dettato) si mette in pausa quando si esce dalla vista e riprende da dove si era interrotta
- L'audio della lettura ad alta voce delle flashcard viene creato al primo ascolto, poi conservato nella loro generazione: non viene né ricreato né riaddebitato a ogni ritorno
- I marcatori delle fonti (`[Source N]`) non vengono letti ad alta voce

### Internazionalizzazione

- Interfaccia disponibile in 9 lingue: fr, en, es, pt, it, nl, de, hi, ar
- I prompt IA supportano 15 lingue (fr, en, es, de, it, pt, nl, ja, zh, ko, ar, hi, pl, ro, sv)
- Lingua configurabile per profilo

---

## Stack tecnico

| Livello | Tecnologia | Ruolo |
|---|---|---|
| **Runtime** | Node.js + TypeScript 6.x | Server e sicurezza dei tipi |
| **Backend** | Express 5.x | API REST |
| **Server di sviluppo** | Vite 8.x (Rolldown) + tsx | HMR, partial Handlebars, proxy |
| **Frontend** | HTML + TailwindCSS 4.x + Alpine.js 3.x | Interfaccia reattiva, TypeScript compilato da Vite |
| **Templating** | vite-plugin-handlebars | Composizione HTML tramite partial |
| **IA** | Mistral AI SDK | Chat, OCR, STT, TTS, Agenti, Moderazione |
| **TTS** | Mistral Voxtral TTS | `voxtral-mini-tts-2603` (Voxtral TTS 3 e 3.1 opzionali), sintesi vocale integrata |
| **Icone** | Lucide 1.x | Libreria di icone SVG |
| **Web scraping** | Readability + linkedom | Estrazione del contenuto principale delle pagine web (tecnologia Firefox Reader View) |
| **Headless browser** | Lightpanda | Browser headless ultraleggero (Zig + V8) per le pagine JS/SPA — fallback scraping |
| **Markdown** | Marked | Rendering markdown nella chat |
| **Invio di file** | Multer 2.x | Gestione dei moduli multipart |
| **Audio** | ffmpeg-static | Concatenazione di segmenti audio |
| **Test** | Vitest | Test unitari — copertura misurata da SonarCloud |
| **Persistenza** | File JSON | Archiviazione senza dipendenze |

---

## Riferimento dei modelli

| Modello | Utilizzo | Perché |
|---|---|---|
| `mistral-large-2512` (Large 3, predefinito fissato) | Scheda, Flashcard, Podcast, Quiz, Testi a completamento, Chat, Verifica quiz vocale, Agente Immagine, Agente Web Search, Rilevamento consegna | Miglior multilingua + rispetto delle istruzioni; fissato perché l'alias `mistral-large-latest` serve Large 4 da novembre 2026, troppo lento per le nostre generazioni (ritiro di Large 3 annunciato per il 30/04/2027) |
| `mistral-5-0-flash` / `mistral-5-0-nano` (Mistral 5 Flash e Nano, opzione, anteprima) | Tutte le generazioni e la chat, a scelta nelle Impostazioni | Più economici ($0,21 / $0,60 e $0,105 / $0,30 per M token); ragionamento sempre attivo, fatturato in output; anteprima Mistral, senza possibilità di rifiutare la raccolta dati |
| `mistral-ocr-4-1` (OCR 4.1, predefinito) | OCR di documenti | Testo stampato, tabelle, scrittura manoscritta ($4 / 1000 pagine) |
| `mistral-ocr-2512` (OCR 3, opzione) | OCR di documenti | Selezionabile nelle Impostazioni, più economico ($2 / 1000 pagine), legge meglio la scrittura manoscritta |
| `voxtral-mini-2602` (Voxtral Mini Transcribe 2, predefinito) | Riconoscimento vocale (STT) | Input vocale e risposte orali del quiz vocale ($0,003 / min) |
| `voxtral-mini-transcribe-3-0` / `voxtral-small-transcribe-3-0` (Transcribe 3, opzione, anteprima) | Riconoscimento vocale (STT) | Selezionabili nelle Impostazioni ($0,0035 / min e $0,004 / min) |
| `voxtral-small-transcribe-3-1` (Small Transcribe 3.1, opzione, anteprima) | Riconoscimento vocale (STT) | Selezionabile nelle Impostazioni ($0,004 / min) |
| `voxtral-mini-tts-2603` (Voxtral TTS, predefinito) | Sintesi vocale (TTS) | Podcast, quiz vocale, dettato, lettura ad alta voce ($16 / M caratteri) |
| `voxtral-mini-tts-3-0` / `voxtral-mini-tts-3-1` (Voxtral TTS 3 e 3.1, opzione, anteprima) | Sintesi vocale (TTS) | Selezionabili nelle Impostazioni, voci native in più lingue ($13 / M caratteri) |
| `mistral-moderation-2603` | Moderazione dei contenuti | 6 categorie bloccate per bambino/adolescente (tra cui `jailbreaking`) |
| `mistral-small-latest` | Router automatico | Analisi rapida del contenuto per decisioni di routing |

Su smartphone, le Impostazioni mostrano sotto ogni selettore la dicitura completa del modello scelto (prezzo, «Consigliato» o «Anteprima»), che il menu chiuso troncava.

---

## Avvio rapido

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

> **Nota**: Mistral Voxtral TTS è l'unico provider TTS — nessuna chiave aggiuntiva necessaria oltre a `MISTRAL_API_KEY`.

> **Chiave API inserita dall'utente**: `MISTRAL_API_KEY` è ora **facoltativa**. Se è assente, l'app si avvia comunque e invita ogni utente a inserire **la propria chiave Mistral** nell'interfaccia. La chiave viene **memorizzata nel browser** (cifrata tramite Web Crypto + IndexedDB in contesto sicuro) e inviata per ogni richiesta — **mai persistita sul server**. Precedenza: chiave del profilo > chiave globale del browser > `MISTRAL_API_KEY` (env). Impostare `EUREKAI_REQUIRE_USER_KEY=true` obbliga ogni utente a fornire la propria chiave (la chiave env serve solo per i precaricamenti).

> **HTTPS locale (tablet/LAN)**: `localhost` è già un contesto sicuro. Per un accesso LAN (tablet), genera un certificato locale e attiva HTTPS: il browser può quindi cifrare la chiave che memorizza e la chiave è cifrata durante il transito:
> ```bash
> ./scripts/gen-cert.sh 192.168.1.42   # mkcert si dispo, sinon openssl self-signed
> export HTTPS_KEY=certs/key.pem HTTPS_CERT=certs/cert.pem
> npm run dev                          # Express + Vite en HTTPS
> ```

### Variabili d'ambiente

| Variabile | Richiesto | Predefinito | Ruolo |
|---|---|---|---|
| `MISTRAL_API_KEY` | facoltativo | — | Chiave API Mistral (chat, OCR, STT, TTS Voxtral, agenti, moderazione). Se assente, l'utente inserisce la propria chiave nell'app (memorizzata nel browser, mai sul server) |
| `EUREKAI_REQUIRE_USER_KEY` | facoltativo | `false` | `true` → disattiva il fallback su `MISTRAL_API_KEY` per le richieste IA (ogni utente DEVE fornire la propria chiave). Utile su un'istanza esposta |
| `HTTPS_KEY` / `HTTPS_CERT` | facoltativo | — | Percorsi chiave/certificato TLS (vedi `scripts/gen-cert.sh`) → Express e Vite servono in HTTPS (contesto sicuro LAN/tablet) |
| `PORT` | facoltativo | `3000` | Porta HTTP del backend Express |
| `NODE_ENV` | facoltativo | `development` | Se `production` → Express serve il frontend da `dist/` (altrimenti `public/`) |
| `SONAR_TOKEN` | facoltativo CI | — | Utilizzato esclusivamente dal workflow GitHub Actions SonarCloud |

### Test, qualità del codice e contributi

```bash
npm test                # vitest (déclenche pretest : typecheck + lint:complexity + lint:ci + lint:deadcode)
npm run test:coverage   # couverture vitest
npm run lint            # ESLint + typescript-eslint + sonarjs
npm run lint:fix        # auto-fix
npm run format          # prettier
npm run security        # Opengrep (SAST local) — bloque sur finding ERROR
```

**Hook Git (Husky)**: `pre-commit` esegue in sequenza `scripts/pre-commit-fast.sh` (conflitti, file di grandi dimensioni, shellcheck), `lint-staged` e poi `npm test`; `pre-push` esegue prima un controllo bloccante `npm audit` (blocca non appena una dipendenza, anche transitiva, presenta una vulnerabilità di livello `critical`, vedi `scripts/audit-verdict.mjs`) e poi `npm run security`. Ogni hook blocca il commit/push non appena una delle sue fasi fallisce.

**Strumenti esterni (facoltativi per avviare l'applicazione, indispensabili per `pretest` e per `npm run security`)**:

```bash
# Lizard (Python) pour lint:complexity (CCN > 8 sur l'allowlist)
pipx install lizard          # ou : pipx run lizard

# Opengrep (binaire standalone ~40 Mo) pour npm run security
./scripts/install-opengrep.sh   # installe dans ~/.local/bin/
```

Senza questi strumenti, `npm test` fallisce in `pretest` (lizard assente) e `npm run security` fallisce (opengrep assente). Gli hook husky bloccano quindi il commit/push.

---

## Deployment con container

L'immagine è pubblicata su **GitHub Container Registry**:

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

> **`:U`**: flag di Podman rootless che regola automaticamente i permessi del volume.

```bash
# Build local
podman build -t eurekai -f Containerfile .

# Publier sur ghcr.io (mainteneurs)
./scripts/publish-ghcr.sh
```

---

## Struttura del progetto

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

> **Per gli agenti IA che contribuiscono al codice**: consultare [`CLAUDE.md`](CLAUDE.md) (regole trasversali, indice) e le regole dettagliate di [`.claude/rules/`](.claude/rules/), caricate su richiesta in base ai file letti o modificati, per il contesto architetturale dettagliato, le regole obbligatorie (codici di errore, cost tracking e prompt senza parole meta, ovvero senza qualificatori del documento come il suo tipo, poiché il modello ricopierebbe queste parole nei propri output) e le insidie note (Lizard CCN, Opengrep, migrazione Codacy/Semgrep).

---

## Riferimento API

### Config
| Metodo | Endpoint | Descrizione |
|---|---|---|
| `GET` | `/api/config` | Configurazione corrente |
| `PUT` | `/api/config` | Modificare la config (modelli, voci, modello TTS) |
| `GET` | `/api/config/status` | Stato delle API: `mistral` (chiave Mistral definita), `ttsAvailable` (alias di `mistral`, Mistral Voxtral è l'unico provider TTS) |
| `POST` | `/api/config/reset` | Ripristinare la config predefinita |
| `GET` | `/api/config/voices` | Elencare le voci Mistral TTS (facoltativo `?lang=fr`) |
| `GET` | `/api/moderation-categories` | Categorie di moderazione disponibili + predefinite per età |
| `POST` | `/api/providers/mistral/validate` | Convalidare una chiave Mistral inserita dall'utente — sempre 200 `{status}` (`ok`/`invalid`/`quota`/`network`/`missing`), nessun fallback env |

### Profili
| Metodo | Endpoint | Descrizione |
|---|---|---|
| `GET` | `/api/profiles` | Elencare tutti i profili |
| `POST` | `/api/profiles` | Creare un profilo |
| `PUT` | `/api/profiles/:id` | Modificare un profilo (PIN richiesto per < 15 anni; 10 PIN errati / 15 min → 429 `rate_limited`) |
| `DELETE` | `/api/profiles/:id` | Eliminare un profilo + cascata progetti `{pin?}` → `{ok, deletedProjects}` |

### Progetti
| Metodo | Endpoint | Descrizione |
|---|---|---|
| `GET` | `/api/projects` | Elencare i progetti (`?profileId=` facoltativo) |
| `POST` | `/api/projects` | Creare un progetto `{name, profileId}` |
| `GET` | `/api/projects/:pid` | Dettagli del progetto; `?profileId=` associa un progetto senza profilo al profilo che lo apre |
| `PUT` | `/api/projects/:pid` | Rinominare `{name}` |
| `DELETE` | `/api/projects/:pid` | Eliminare il progetto |
| `GET` | `/api/projects/:pid/events` | Flusso SSE in tempo reale (`event: generation`) delle transizioni di generazione (`completed`/`failed`/`cancelled`) + heartbeat keep-alive |

### Fonti
| Metodo | Endpoint | Descrizione |
|---|---|---|
| `POST` | `/api/projects/:pid/sources/upload` | Importazione file multipart (OCR per JPG/PNG/PDF, lettura diretta per TXT/MD) |
| `POST` | `/api/projects/:pid/sources/text` | Testo libero `{text}` |
| `POST` | `/api/projects/:pid/sources/voice` | Voce STT (audio multipart) |
| `POST` | `/api/projects/:pid/sources/websearch` | Scraping URL o ricerca web `{query}` — restituisce un array di fonti; 422 `url_blocked` se tutti gli indirizzi vengono rifiutati (rete interna), 502 `all_sources_failed` se non è stato possibile creare alcuna fonte |
| `POST` | `/api/projects/:pid/sources/moderate` | Riprendi le moderazioni in sospeso o in errore `{sourceIds?}` (massimo 10 per chiamata, attesa ≤ 10 s) → `{sources: [{id, moderation}]}` |
| `DELETE` | `/api/projects/:pid/sources/:sid` | Elimina una fonte, il relativo file importato e la consegna che ne dipende → `{ok, consigne}` |
| `POST` | `/api/projects/:pid/moderate` | Modera `{text}` |
| `POST` | `/api/projects/:pid/detect-consigne` | Rileva le consegne di ripasso (solo fonti verificate) → `{consigne, costDelta}` |

### Generazione
| Metodo | Endpoint | Descrizione |
|---|---|---|
| `POST` | `/api/projects/:pid/generate/summary` | Scheda di ripasso |
| `POST` | `/api/projects/:pid/generate/flashcards` | Flashcard |
| `POST` | `/api/projects/:pid/generate/quiz` | Quiz a scelta multipla (4 opzioni, una sola risposta corretta) |
| `POST` | `/api/projects/:pid/generate/fill-blank` | Testi a completamento |
| `POST` | `/api/projects/:pid/generate/dictation` | Dettato (parole + frasi di esempio + regole, 1 audio TTS per parola; proposto anche dall'auto-router) |
| `POST` | `/api/projects/:pid/generate/podcast` | Podcast |
| `POST` | `/api/projects/:pid/generate/image` | Illustrazione |
| `POST` | `/api/projects/:pid/generate/quiz-vocal` | Quiz vocale |
| `POST` | `/api/projects/:pid/generate/quiz-review` | Ripasso adattivo `{generationId, weakQuestions}` |
| `POST` | `/api/projects/:pid/generate/remediation-summary` | Scheda di ripasso mirata sulle domande sbagliate di un quiz `{generationId, weakQuestions}` — chiamata in parallelo a `quiz-review` dal pulsante di recupero della vista quiz |
| `POST` | `/api/projects/:pid/generate/route` | Analisi di routing (piano dei generatori da avviare) — restituisce `{plan, costDelta}` (costo del solo routing) |
| `POST` | `/api/projects/:pid/generate/auto/start` | Avvia un batch Auto lato server `{runId, …}`: risposta 202 immediata, poi analisi e passaggi in background, al massimo 3 passaggi contemporaneamente per chiave Mistral; il batch continua se la pagina viene ricaricata. 409 `auto_busy` se è già in esecuzione un batch su questo corso |
| `POST` | `/api/projects/:pid/generate/auto/resume` | Riprendi un batch Auto interrotto da un riavvio del server `{runId}`: i passaggi interrotti ripartono con la chiave di questa richiesta, senza ripetere l'analisi (risposta 202) |
| `GET` | `/api/projects/:pid/auto-runs/:runId` | Stato di un batch Auto: analisi, passaggi ed esito di ciascuno |
| `POST` | `/api/projects/:pid/auto-runs/:runId/cancel` | Annulla un intero batch Auto (un singolo passaggio si annulla come una generazione) |

Tutte le rotte di generazione accettano `{sourceIds?, lang?, ageGroup?, count?, useConsigne?}`; un `ageGroup` sconosciuto o un `lang` che non è un codice lingua valido (atteso: `fr`, `pt-BR`…) → 400 `invalid_input`, prima di qualsiasi chiamata IA. `quiz-review` e `remediation-summary` richiedono inoltre `{generationId, weakQuestions}` e si basano sulle fonti del quiz originale.

### CRUD Generazioni
| Metodo | Endpoint | Descrizione |
|---|---|---|
| `POST` | `/api/projects/:pid/generations/:gid/quiz-attempt` | Invia le risposte del quiz `{answers}` |
| `POST` | `/api/projects/:pid/generations/:gid/fill-blank-attempt` | Invia le risposte dei testi a completamento `{answers}` |
| `POST` | `/api/projects/:pid/generations/:gid/dictation-attempt` | Invia le risposte del dettato `{answers}` (punteggio rigoroso lato server) |
| `POST` | `/api/projects/:pid/generations/:gid/vocal-answer` | Verifica una risposta orale (audio + questionIndex); la risposta orale viene moderata prima della verifica (rifiuto: 400 `quiz.answerBlocked`), costo restituito in `costDelta` |
| `POST` | `/api/projects/:pid/generations/:gid/read-aloud` | Lettura TTS ad alta voce (schede/flashcard) |
| `POST` | `/api/projects/:pid/generations/:gid/cancel` | Annulla una generazione in corso (unico percorso di annullamento per un pending) |
| `PUT` | `/api/projects/:pid/generations/:gid` | Rinomina `{title}` |
| `DELETE` | `/api/projects/:pid/generations/:gid` | Elimina la generazione e i relativi media (audio, immagine) |

### Chat
| Metodo | Endpoint | Descrizione |
|---|---|---|
| `GET` | `/api/projects/:pid/chat` | Recupera la cronologia della chat |
| `POST` | `/api/projects/:pid/chat` | Invia un messaggio `{message, lang, ageGroup, useConsigne?}` |
| `DELETE` | `/api/projects/:pid/chat` | Cancella la cronologia della chat |

---

## Decisioni architetturali

| Decisione | Motivazione |
|---|---|
| **Alpine.js invece di React/Vue** | Ingombro minimo, reattività leggera con TypeScript compilato da Vite. Perfetto per un hackathon in cui la velocità conta. |
| **Persistenza su file JSON** | Zero dipendenze, avvio istantaneo. Nessun database da configurare — si avvia e si è pronti. |
| **Vite + Handlebars** | Il meglio dei due mondi: HMR rapido per lo sviluppo, partial HTML per l'organizzazione del codice, Tailwind JIT. |
| **Prompt centralizzati** | Tutti i prompt IA in `prompts.ts` — facili da iterare, testare e adattare per lingua/fascia d'età. |
| **Sistema multi-generazione** | Ogni generazione è un oggetto indipendente con il proprio ID — consente più schede, quiz, ecc. per corso. |
| **Prompt adattati per età** | 4 fasce d'età con vocabolario, complessità e tono diversi — lo stesso contenuto insegna in modo diverso a seconda dello studente. |
| **Funzionalità basate sugli Agenti** | La generazione di immagini e la ricerca web utilizzano Agenti Mistral temporanei — ciclo di vita pulito con pulizia automatica. |
| **Scraping intelligente degli URL** | Un unico campo accetta URL e parole chiave mescolati — gli URL vengono sottoposti a scraping tramite Readability (pagine statiche) con fallback Lightpanda (pagine JS/SPA), le parole chiave attivano un Agente Mistral web_search. Ogni risultato crea una fonte indipendente. |
| **TTS 100% Mistral** | Mistral Voxtral TTS (nessuna chiave aggiuntiva oltre a `MISTRAL_API_KEY`) — sintesi vocale integrata nella catena dei costi e nella risoluzione della voce per lingua. |

---

## Crediti e ringraziamenti

- **[Mistral AI](https://mistral.ai)** — Modelli IA (Large, OCR, Voxtral STT, Voxtral TTS, Moderation, Small) + Worldwide Hackathon
- **[Alpine.js](https://alpinejs.dev)** — Framework reattivo leggero
- **[TailwindCSS](https://tailwindcss.com)** — Framework CSS di utilità
- **[Vite](https://vitejs.dev)** — Strumento di build frontend
- **[Lucide](https://lucide.dev)** — Libreria di icone
- **[Marked](https://marked.js.org)** — Parser Markdown
- **[Readability](https://github.com/mozilla/readability)** — Estrazione di contenuti web (tecnologia Firefox Reader View)
- **[Lightpanda](https://lightpanda.io)** — Browser headless ultraleggero per lo scraping di pagine JS/SPA
- **[Luciole](https://luciole-vision.com)** — Font progettato per lettori ipovedenti, © Laurent Bourcellier & Jonathan Perez, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (opzione «Comfort di lettura» dei profili)

Avviato durante il Mistral AI Worldwide Hackathon (marzo 2026), sviluppato interamente tramite IA con [Claude Code](https://code.claude.com/), [Codex](https://openai.com/codex/) e [Gemini CLI](https://geminicli.com/).

---

## Autore

**Julien LS** — [contact@jls42.org](mailto:contact@jls42.org)

## Licenza

[AGPL-3.0](LICENSE) — Copyright (C) 2026 Julien LS

**Articolo tradotto dal fr all'it con gemini-4-hydrogen-high.**
