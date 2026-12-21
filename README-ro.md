<p align="center">
  <img src="public/assets/logo.webp" alt="Logo EurekAI" width="120" />
</p>

<h1 align="center">EurekAI</h1>

<p align="center">
  <strong>Transformă orice conținut într-o experiență interactivă de învățare — propulsat de <a href="https://mistral.ai">Mistral AI</a>.</strong>
</p>

<p align="center">
  <a href="README-en.md">🇬🇧 English</a> · <a href="README-es.md">🇪🇸 Español</a> · <a href="README-pt.md">🇧🇷 Português</a> · <a href="README-de.md">🇩🇪 Deutsch</a> · <a href="README-it.md">🇮🇹 Italiano</a> · <a href="README-nl.md">🇳🇱 Nederlands</a> · <a href="README-ar.md">🇸🇦 العربية</a><br>
  <a href="README-hi.md">🇮🇳 हिन्दी</a> · <a href="README-zh.md">🇨🇳 中文</a> · <a href="README-ja.md">🇯🇵 日本語</a> · <a href="README-ko.md">🇰🇷 한국어</a> · <a href="README-pl.md">🇵🇱 Polski</a> · <a href="README-ro.md">🇷🇴 Română</a> · <a href="README-sv.md">🇸🇪 Svenska</a>
</p>

<p align="center">
  <a href="https://www.youtube.com/watch?v=_b1TQz2leoI"><img src="https://img.shields.io/badge/▶️_Voir_la_démo-YouTube-red?style=for-the-badge&logo=youtube" alt="Demo YouTube"></a>
</p>

<h4 align="center">📊 Calitatea codului</h4>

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

## Povestea — De ce EurekAI?

**EurekAI** a luat naștere în timpul [Mistral AI Worldwide Hackathon](https://luma.com/mistralhack-online) ([site oficial](https://worldwide-hackathon.mistral.ai/)) (martie 2026). Aveam nevoie de o temă — iar ideea a venit dintr-o situație foarte concretă: pregătesc în mod regulat lucrările de control împreună cu fiica mea și mi-am spus că ar trebui să fie posibil să facem acest lucru mai jucăuș și mai interactiv cu ajutorul AI.

Obiectivul: să preiei **orice fel de material** — o fotografie a lecției, un text copiat, o înregistrare vocală, o căutare web — și să îl transformi în **fișe de recapitulare, flashcarduri, quizuri, podcasturi, texte cu spații libere, ilustrații și multe altele**. Totul este propulsat de modelele Mistral AI, o companie franceză, ceea ce face din EurekAI o soluție adaptată în mod natural elevilor care studiază în limba franceză.

[Prototipul inițial](https://github.com/jls42/worldwide-hackathon.mistral.ai) a fost conceput în 48 de ore în timpul hackathonului ca o dovadă de concept construită pe serviciile Mistral — deja funcțional, dar limitat. De atunci, EurekAI a devenit un proiect în toată regula: texte cu spații libere, navigare prin exerciții, scraping web, moderare parentală configurabilă, revizuire aprofundată a codului și multe altele. Întregul cod este generat de AI — în principal [Claude Code](https://code.claude.com/), cu câteva contribuții prin [Codex](https://openai.com/codex/) și [Gemini CLI](https://geminicli.com/).

---

## Prezentare generală

<p align="center">
  <img src="docs/screenshots/eurekai-tour.gif" alt="Tur ghidat al EurekAI: surse, fișă, quiz, flashcarduri, ilustrații" width="820" />
</p>

| | |
|---|---|
| ![Tablou de bord](docs/screenshots/dashboard.webp)<br>**Tablou de bord** — generări recente, cost estimat per card și total proiect, butonul „Auto — Magie!” | ![Surse](docs/screenshots/sources.webp)<br>**Surse** — import foto/PDF/text/voce/web, generare cu un singur clic, detectare a cerințelor |

Fiecare sursă importată își afișează [scorul de încredere OCR, moderarea și costul estimat](docs/screenshots/sources-list.webp).

### Componentele în acțiune

| | |
|---|---|
| ![Fișă de recapitulare](docs/screenshots/notes.gif)<br>**Fișă de recapitulare** — puncte-cheie, vocabular, citate cu sursă, redare audio pe secțiuni | ![Quiz](docs/screenshots/quiz.gif)<br>**Quiz cu variante multiple** — un singur răspuns corect per întrebare, feedback imediat cu explicație, navigare pas cu pas |
| ![Flashcarduri](docs/screenshots/flashcards.gif)<br>**Flashcarduri** — cartonaș de întors, urmat de autoevaluare „știam / nu știam” | ![Texte cu spații libere](docs/screenshots/fillblank.gif)<br>**Texte cu spații libere** — indiciu la cerere, validare tolerantă |
| ![Dictare](docs/screenshots/dictation.gif)<br>**Dictare** — cuvânt dictat audio, corectare strictă literă cu literă | ![Quiz vocal](docs/screenshots/vocal-quiz.gif)<br>**Quiz vocal** — întrebare citită cu voce tare, răspuns la microfon |
| ![Podcast](docs/screenshots/podcast.gif)<br>**Podcast** — mini-podcast pe 2 voci, scenariu dialogat disponibil pentru consultare | ![Ilustrații](docs/screenshots/illustrations.gif)<br>**Ilustrații** — imagini educaționale generate de Agent |
| ![Tutore AI](docs/screenshots/chat.gif)<br>**Tutore AI** — chat ancorat în documentele cursului, răspunsuri explicate, poate genera quizuri și flashcarduri | |

### Primii pași

| | |
|---|---|
| ![Alegerea profilului](docs/screenshots/login.gif)<br>**Alegerea profilului** — fiecare copil are propriul spațiu, avatar și limbă | ![Crearea profilului](docs/screenshots/profile-create.gif)<br>**Crearea profilului** — vârstă, avatar, PIN parental pentru cei sub 15 ani |
| ![Crearea cursului](docs/screenshots/course.gif)<br>**Crearea cursului** — un proiect per lecție, gata să primească surse | ![Setări](docs/screenshots/settings.gif)<br>**Setări** — stare API, alegerea modelelor AI cu tarifele afișate |

---

## Funcționalități

| | Funcționalitate | Descriere |
|---|---|---|
| 📷 | **Import de fișiere** | Importați-vă lecțiile — fotografie, PDF (prin Mistral OCR cu scor de încredere mediat, niveluri `high`/`medium`/`low`) sau fișier text (TXT, MD). Sesiuni de încărcare cu reîncercare per fișier și progres individual |
| 📝 | **Introducere text** | Tastați sau lipiți direct orice text |
| 🎤 | **Intrare vocală** | Înregistrați-vă — Voxtral STT vă transcrie vocea |
| 🌐 | **Web / URL** | Lipiți un URL (scraping direct prin Readability + Lightpanda) sau tastați o căutare (Agent Mistral web_search) |
| 📄 | **Fișe de recapitulare** | Note structurate cu puncte-cheie, vocabular, citate, anecdote |
| 🃏 | **Flashcarduri** | Cartonașe Î/R interactive, redare audio dialogată |
| ❓ | **Quiz cu variante multiple** | Întrebări cu 4 opțiuni dintre care un singur răspuns corect, cu recapitulare adaptivă a greșelilor (număr configurabil) |
| ✏️ | **Texte cu spații libere** | Exerciții de completat cu indicii și validare tolerantă |
| 🔤 | **Dictare** | Cuvinte dictate audio (Voxtral TTS) dintr-o listă importată, introducere de la tastatură, corectare strictă literă cu literă cu regula de ortografie explicată |
| 🎙️ | **Podcast** | Mini-podcast audio pe 2 voci — voci Mistral implicite sau voci personalizate (părinți!) |
| 🖼️ | **Ilustrații** | Imagini educaționale generate de un Agent Mistral |
| 🗣️ | **Quiz vocal** | Întrebări citite cu voce tare (voce personalizată posibilă), răspuns oral, verificare AI |
| 💬 | **Tutore AI** | Chat contextual cu documentele cursului, cu apelare de instrumente |
| 🧠 | **Router automat** | Un router bazat pe `mistral-small-latest` analizează conținutul și propune o combinație de generatoare dintre cele 8 tipuri disponibile |
| 🔁 | **Continuitate între cursuri** | Importurile, generările automate, înregistrarea la microfon, chatul, căutarea web și citirea cu voce tare continuă pentru cursul lor atunci când deschideți alt curs; o notificare numește cursul când acțiunea se termină în altă parte |
| 🔒 | **Control parental** | Moderare configurabilă per profil (categorii personalizabile), PIN parental, restricții pentru chat |
| 🌍 | **Multilingv** | Interfață disponibilă în 9 limbi; generare AI controlabilă în 15 limbi prin prompturi |
| 🔊 | **Citire cu voce tare** | Ascultați fișele și flashcardurile (dialog întrebare/răspuns) prin Mistral Voxtral TTS |
| 💶 | **Urmărirea costurilor API** | Estimare transparentă a costului în € pentru fiecare generare și sursă (tokeni / caractere / pagini / secunde audio). Insignă per card + total per proiect, vizibil în tabloul de bord |
| 🎨 | **Temă per profil** | Fiecare profil își alege tema `dark` sau `light` — memorată împreună cu profilul și reaplicată la fiecare schimbare de profil |

---

## Prezentare generală a arhitecturii

<p align="center">
  <img src="public/assets/architecture-overview.webp" alt="Prezentare generală a arhitecturii" width="800" />
</p>

---

## Harta utilizării modelelor

<p align="center">
  <img src="public/assets/model-map.webp" alt="Asocierea modelelor AI pe sarcini" width="800" />
</p>

---

## Parcursul utilizatorului

<p align="center">
  <img src="public/assets/user-journey.webp" alt="Parcursul de învățare al elevului" width="800" />
</p>

---

## Analiză detaliată — Funcționalități

### Intrare multimodală

EurekAI acceptă 4 tipuri de surse, moderate în funcție de profil (moderare activată implicit pentru profilurile de copil și adolescent):

- **Import de fișiere** — Fișiere JPG, PNG sau PDF procesate prin OCR Mistral — **OCR 4.1** (`mistral-ocr-4-1`) implicit, **OCR 3** (`mistral-ocr-2512`) opțional în Setări (mai ieftin, ~½ din cost; citește mai bine scrisul de mână) — pentru text tipărit, tabele și scris de mână; sau fișiere text (TXT, MD) importate direct. Încărcările multi-fișier folosesc un sistem de **sesiuni de încărcare**: progres individual per fișier, reîncercarea fișierului eșuat fără a le retrimite pe celelalte, închiderea sesiunii la finalizare. OCR expune un **scor de încredere** mediat (`average`, limitat în `[0,1]`, calculat pe baza `averagePageConfidenceScore` returnate de Mistral), afișat în interfață sub formă de insignă de nivel `high` / `medium` / `low` (praguri ~0,9 / ~0,7) — avertizează fără a bloca dacă scanarea este de calitate slabă. Copia documentului trimisă la Mistral pentru OCR este ștearsă imediat după finalizarea procesării, chiar și în caz de eșec.
- **Text liber** — Tastați sau lipiți orice conținut. Moderat înainte de stocare dacă moderarea este activă.
- **Intrare vocală** — Înregistrați audio în browser. Transcris de **Voxtral Mini Transcribe 2** (`voxtral-mini-2602`) implicit; **Voxtral Mini Transcribe 3**, **Voxtral Small Transcribe 3** și **Voxtral Small Transcribe 3.1** (previzualizări Mistral) opțional în Setări. Limba interfeței este transmisă modelului (`language`) pentru a optimiza recunoașterea.
- **Web / URL** — Lipiți unul sau mai multe URL-uri pentru a extrage conținutul direct (Readability + Lightpanda pentru paginile JS) sau tastați cuvinte-cheie pentru o căutare web prin Agent Mistral. Câmpul unic le acceptă pe ambele — URL-urile și cuvintele-cheie sunt separate automat, iar fiecare rezultat creează o sursă independentă.

### Generare de conținut AI

Opt tipuri de materiale de învățare generate:

| Generator | Model | Rezultat |
|---|---|---|
| **Fișă de recapitulare** | `mistral-large-2512` | Titlu, rezumat, puncte-cheie, vocabular, citate, anecdotă |
| **Flashcarduri** | `mistral-large-2512` | Cartonașe Î/R cu referințe la surse (număr configurabil) |
| **Quiz cu variante multiple** | `mistral-large-2512` | Întrebări cu 4 opțiuni dintre care un singur răspuns corect, explicații, recapitulare adaptivă (număr configurabil) |
| **Texte cu spații libere** | `mistral-large-2512` | Propoziții de completat cu indicii, validare tolerantă (Levenshtein) |
| **Dictare** | `mistral-large-2512` + Voxtral TTS | Cuvinte-cheie dictate audio (1 MP3/cuvânt) → introducere de la tastatură → corectare strictă (un accent uitat se consideră greșeală) cu regula explicată |
| **Podcast** | `mistral-large-2512` + Voxtral TTS | Scenariu pe 2 voci → audio MP3 |
| **Ilustrație** | Agent `mistral-large-2512` | Imagine educațională prin instrumentul `image_generation` |
| **Quiz vocal** | `mistral-large-2512` + Voxtral TTS + STT | Întrebări TTS → răspuns STT → verificare AI |

### Tutore AI prin chat

Un tutore conversațional cu acces complet la documentele cursului:

- Folosește `mistral-large-2512`
- **Apelare de instrumente**: poate genera fișe, flashcarduri, quizuri sau texte cu spații libere în timpul conversației
- Istoric de 50 de mesaje per curs
- Moderare dacă este activată pentru profil: mesajul este verificat, iar sursele semnalate, cele a căror verificare a eșuat și cele neverificate încă sunt excluse din context și din instrumente (verificarea surselor eșuate sau neverificate este mai întâi relansată, cel mult 5 s)

### Router automat

Routerul folosește `mistral-small-latest` pentru a analiza conținutul surselor și a propune cele mai relevante generatoare dintre cele 8 disponibile. Interfața afișează progresul în timp real: mai întâi o fază de analiză, apoi generările individuale cu posibilitate de anulare.

Modul Auto rulează pe server: continuă dacă pagina este reîncărcată, dacă se deschide un alt curs sau dacă se schimbă profilul, iar un singur Auto rulează la un moment dat per curs (o a doua filă se alătură celui în curs). Serverul lansează cel mult 3 generări simultan per cheie Mistral. Fiecare generare finalizată are mesajul ei, apoi se afișează o singură dată un bilanț final; dacă se termină în timp ce este afișat un alt curs, mesajul îi numește cursul. O generare anulată individual nu se contorizează ca eșec în bilanț. „Anulează tot” oprește întregul lot al cursului, cu un singur mesaj. Dacă serverul repornește în timpul unui Auto, acesta este semnalat ca întrerupt, cu un buton „Reia” care relansează doar generările care nu se terminaseră, fără a reface analiza.

Cel mult 3 generări lungi lansate din filă rulează simultan (generări lansate una câte una, fișe de reamintire): următoarele își așteaptă rândul, iar un curs se deschide fără a aștepta finalizarea generărilor în curs.

### Învățare adaptivă

- **Statistici de quiz**: urmărirea încercărilor și a preciziei per întrebare
- **Recapitulare de quiz**: generează 5-10 întrebări noi care vizează conceptele slabe, pe baza surselor quizului inițial (verificarea de moderare vizează aceleași surse)
- **Detectarea cerințelor**: detectează instrucțiunile de recapitulare („Îmi știu lecția dacă știu...”) și le prioritizează în generatoarele textuale compatibile (fișă, flashcarduri, quiz, texte cu spații libere). Cu moderarea activă, detectarea așteaptă verificarea surselor și le citește doar pe cele considerate sigure; cerința păstrează lista surselor sale de origine: dacă una dintre ele devine semnalată, cerința nu este nici afișată, nici aplicată, iar dacă una dintre ele este ștearsă, cerința este ștearsă. Costul său este contorizat

### Securitate și control parental

- **4 grupe de vârstă**: copil (≤10 ani), adolescent (11-15), student (16-25), adult (26+)
- **Moderarea conținutului**: `mistral-moderation-2603` (Mistral Moderation 2) cu 11 categorii disponibile, 6 blocate implicit pentru noile profiluri de copil/adolescent (`sexual`, `hate_and_discrimination`, `violence_and_threats`, `criminal`, `selfharm`, `jailbreaking`; `criminal` adăugat după o evaluare pe 50 de lecții, inclusiv istorie, fără niciun fals pozitiv). Categorii personalizabile per profil în setări; Moderation 2 a împărțit vechea categorie „conținut periculos” în `dangerous` + `criminal` (profilurile existente sunt migrate automat, iar categoriile blocate se aplică și surselor deja importate). Securitate implicită: dacă răspunsul modelului nu permite verificarea unei categorii blocate, conținutul este respins („Moderare indisponibilă”); cu moderarea activă, atât generarea, cât și chatul exclud sursele semnalate, pe cele a căror verificare a eșuat și pe cele aflate în curs de verificare. O sursă neverificată vreodată (importată când moderarea era dezactivată sau un proiect vechi asociat unui profil) este verificată înainte de utilizare. O moderare întreruptă de o repornire este reluată la pornire dacă cheia serverului o permite; în caz contrar, la fel ca o moderare eșuată, este reluată la deschiderea proiectului sau la următoarea generare. Un buton „Reverifică” relansează verificarea la cerere. Cu moderarea activă, cât timp o sursă nu este considerată sigură, conținutul ei este ascuns copilului (previzualizare, text, document original); un părinte îl poate afișa cu codul său PIN, pentru o singură consultare. Răspunsul oral al quizului vocal este moderat înainte de a fi verificat. ID datat fixat în `helpers/moderation-model.ts`: aliasul `-latest`, depreciat, nu mai este listat de API.
- **PIN parental**: hash SHA-256, necesar pentru profilurile sub 15 ani; cel mult 10 coduri greșite pe sfert de oră și per adresă IP (429 `rate_limited`). Pentru o implementare în producție, prevedeți un hash lent cu salt (Argon2id, bcrypt).
- **Datele serverului**: `/output` publică doar fișierele media ale proiectelor (audio, imagini, fișiere importate); `profiles.json`, `config.json`, `projects.json` și `project.json` nu sunt niciodată servite
- **Restricțiile chatului**: chat AI dezactivat implicit pentru persoanele sub 16 ani, activabil de către părinți

### Sistem multi-profil

- Profiluri multiple cu nume, vârstă, avatar, preferințe de limbă
- **Voci per profil** (`Profile.mistralVoices?: { host?, guest? }` — fiecare rol este opțional) — fiecare copil poate avea propria pereche de voci pentru podcast/quiz vocal
- **Temă per profil** (`Profile.theme: 'dark' | 'light'`) — comutare automată la schimbarea profilului, persistată pe backend
- Proiecte legate de profiluri prin `profileId`; un proiect vechi fără profil este asociat primului profil care îl deschide, apoi moderat conform acestui profil
- Ștergere în cascadă: ștergerea unui profil șterge toate proiectele sale

### Urmărirea costurilor API

Fiecare apel Mistral facturabil (chat, OCR, STT, TTS, agenți), inclusiv detectarea cerinței și răspunsurile orale ale quizului vocal, este instrumentat pentru a oferi utilizatorului o estimare **transparentă** în €. Moderarea, gratuită, nu este contorizată. Taxele pentru instrumentele agenților sunt incluse: 0,03 $ per căutare web și 0,10 $ per imagine generată (tarife Mistral), plus tokenurile produse de aceste instrumente, pe care estimarea le calculează la tariful de intrare al modelului agentului.

- **Sursă de adevăr**: `helpers/pricing.ts` — `MODEL_PRICING` după prefixul modelului (ex.: `mistral-large` → intrare 0,5 €/M tokenuri, ieșire 1,5 €/M tokenuri), `PRICING_SOURCES` cu URL-uri din documentația Mistral pentru re-scraping periodic
- **Unități suportate**: `tokens`, `characters` (TTS), `pages` (OCR), `audio-seconds` (STT) — conversie gestionată de `helpers/cost-calc.ts`
- **Lanț de instrumentare**: `helpers/tracked-client.ts` (încapsulează clientul Mistral) → `helpers/usage-context.ts` (AsyncLocalStorage) → `helpers/cost-calc.ts` → `helpers/cost-persist.ts` → `helpers/cost-middleware.ts` (injectare în răspunsul HTTP)
- **UI**: insignă de cost per generare (`src/partials/cost-badge-gen.html`), per sursă (`cost-badge-src.html`), total cumulat în panoul de bord (`Project.totalCost`)
- **Endpoints**: răspunsurile `/generate/*` și `/sources/*` decorează obiectul returnat (`Generation` / `Source`) cu `estimatedCost`, `usage` și `costBreakdown`. `POST /generate/route` adaugă un câmp `costDelta: number` doar pentru costul de rutare; `POST /detect-consigne` (`{consigne, costDelta}`) și verificarea unui răspuns oral își returnează, de asemenea, propriul `costDelta`. `GET /projects/:pid` returnează proiectul îmbogățit cu `totalCost` (sumă calculată din `costLog[]`) + istoricul complet

### TTS (Mistral Voxtral) și voci personalizate

- **Mistral Voxtral TTS**: **Voxtral TTS** (`voxtral-mini-tts-2603`) implicit, **Voxtral TTS 3** (`voxtral-mini-tts-3-0`) și **Voxtral TTS 3.1** (`voxtral-mini-tts-3-1`), versiuni preview Mistral cu voci native în mai multe limbi, opțional în Setări; sinteză vocală 100% Mistral, fără cheie suplimentară necesară. Sunt propuse doar vocile acceptate de modelul ales: Voxtral TTS respinge vocile adăugate odată cu Voxtral 3
- **Voci personalizate**: părinții își pot crea propriile voci prin API-ul Mistral Voices (dintr-un eșantion audio) și le pot atribui rolurilor gazdă/invitat — podcasturile și quizurile vocale sunt apoi citite cu vocea unui părinte, făcând experiența și mai captivantă pentru copil
- Două roluri vocale configurabile: **gazdă** (narator principal) și **invitat** (a doua voce a podcastului)
- Catalog complet al vocilor Mistral disponibil în setări, filtrabil după limbă
- O redare (fișă, podcast, cuvânt de dictare) se pune pe pauză când se părăsește vizualizarea ei și se reia de unde s-a oprit
- Fișierul audio pentru citirea cu voce tare a flashcard-urilor este creat la prima ascultare, apoi păstrat în generarea lor: nu este nici recreat, nici refacturat la fiecare revenire
- Marcatorii de surse (`[Source N]`) nu sunt citiți cu voce tare

### Internaționalizare

- Interfață disponibilă în 9 limbi: fr, en, es, pt, it, nl, de, hi, ar
- Prompturile AI suportă 15 limbi (fr, en, es, de, it, pt, nl, ja, zh, ko, ar, hi, pl, ro, sv)
- Limbă configurabilă per profil

---

## Stack tehnic

| Strat | Tehnologie | Rol |
|---|---|---|
| **Runtime** | Node.js + TypeScript 6.x | Server și siguranța tipurilor |
| **Backend** | Express 5.x | API REST |
| **Server de dezvoltare** | Vite 8.x (Rolldown) + tsx | HMR, parțiale Handlebars, proxy |
| **Frontend** | HTML + TailwindCSS 4.x + Alpine.js 3.x | Interfață reactivă, TypeScript compilat de Vite |
| **Templating** | vite-plugin-handlebars | Compoziție HTML prin parțiale |
| **AI** | Mistral AI SDK | Chat, OCR, STT, TTS, Agenți, Moderare |
| **TTS** | Mistral Voxtral TTS | `voxtral-mini-tts-2603` (Voxtral TTS 3 și 3.1 opțional), sinteză vocală integrată |
| **Pictograme** | Lucide 1.x | Bibliotecă de pictograme SVG |
| **Web scraping** | Readability + linkedom | Extragerea conținutului principal al paginilor web (tehnologia Firefox Reader View) |
| **Headless browser** | Lightpanda | Browser headless ultra-ușor (Zig + V8) pentru paginile JS/SPA — fallback pentru scraping |
| **Markdown** | Marked | Randare markdown în chat |
| **Încărcare de fișiere** | Multer 2.x | Gestionarea formularelor multipart |
| **Audio** | ffmpeg-static | Concatenare de segmente audio |
| **Teste** | Vitest | Teste unitare — acoperire măsurată de SonarCloud |
| **Persistență** | Fișiere JSON | Stocare fără dependențe |

---

## Referința modelelor

| Model | Utilizare | De ce |
|---|---|---|
| `mistral-large-2512` (Large 3, implicit fixat) | Fișă, Flashcard-uri, Podcast, Quiz, Texte cu spații libere, Chat, Verificare quiz vocal, Agent Image, Agent Web Search, Detectare cerință | Cel mai bun suport multilingv + respectarea instrucțiunilor; fixat deoarece aliasul `mistral-large-latest` servește Large 4 din noiembrie 2026, prea lent pentru generările noastre (retragerea Large 3 anunțată pentru 30/04/2027) |
| `mistral-5-0-flash` / `mistral-5-0-nano` (Mistral 5 Flash și Nano, opțional, preview) | Toate generările și chatul, la alegere în Setări | Mai ieftine ($0,21 / $0,60 și $0,105 / $0,30 per M tokenuri); raționament mereu activ, facturat la ieșire; versiune preview Mistral, fără posibilitatea de a refuza colectarea datelor |
| `mistral-ocr-4-1` (OCR 4.1, implicit) | OCR de documente | Text tipărit, tabele, scris de mână ($4 / 1000 pagini) |
| `mistral-ocr-2512` (OCR 3, opțional) | OCR de documente | Selectabil în Setări, mai ieftin ($2 / 1000 pagini), citește mai bine scrisul de mână |
| `voxtral-mini-2602` (Voxtral Mini Transcribe 2, implicit) | Recunoaștere vocală (STT) | Intrare vocală și răspunsuri orale ale quizului vocal ($0,003 / min) |
| `voxtral-mini-transcribe-3-0` / `voxtral-small-transcribe-3-0` (Transcribe 3, opțional, preview) | Recunoaștere vocală (STT) | Selectabile în Setări ($0,0035 / min și $0,004 / min) |
| `voxtral-small-transcribe-3-1` (Small Transcribe 3.1, opțional, preview) | Recunoaștere vocală (STT) | Selectabil în Setări ($0,004 / min) |
| `voxtral-mini-tts-2603` (Voxtral TTS, implicit) | Sinteză vocală (TTS) | Podcasturi, quiz vocal, dictare, citire cu voce tare ($16 / M caractere) |
| `voxtral-mini-tts-3-0` / `voxtral-mini-tts-3-1` (Voxtral TTS 3 și 3.1, opțional, preview) | Sinteză vocală (TTS) | Selectabile în Setări, voci native în mai multe limbi ($13 / M caractere) |
| `mistral-moderation-2603` | Moderarea conținutului | 6 categorii blocate pentru copil/adolescent (inclusiv `jailbreaking`) |
| `mistral-small-latest` | Ruter automat | Analiză rapidă a conținutului pentru decizii de rutare |

Pe telefon, Setările afișează sub fiecare selector eticheta completă a modelului ales (preț, „Recomandat” sau „Preview”), pe care meniul închis o trunchia.

---

## Pornire rapidă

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

> **Notă**: Mistral Voxtral TTS este singurul furnizor TTS — nu este necesară nicio cheie suplimentară dincolo de `MISTRAL_API_KEY`.

> **Cheie API introdusă de utilizator**: `MISTRAL_API_KEY` este acum **opțională**. Dacă lipsește, aplicația pornește oricum și invită fiecare utilizator să își introducă **propria cheie Mistral** în interfață. Cheia este **stocată în browser** (criptată prin Web Crypto + IndexedDB în context securizat) și trimisă per cerere — **niciodată persistată pe server**. Prioritate: cheia profilului > cheia globală a browserului > `MISTRAL_API_KEY` (env). Setarea `EUREKAI_REQUIRE_USER_KEY=true` obligă fiecare utilizator să își furnizeze cheia (cheia din env mai servește doar pentru preîncărcări).

> **HTTPS local (tabletă/LAN)**: `localhost` este deja un context securizat. Pentru un acces LAN (tabletă), generează un certificat local și activează HTTPS: browserul poate atunci cripta cheia pe care o stochează, iar cheia este criptată în timpul tranzitului:
> ```bash
> ./scripts/gen-cert.sh 192.168.1.42   # mkcert si dispo, sinon openssl self-signed
> export HTTPS_KEY=certs/key.pem HTTPS_CERT=certs/cert.pem
> npm run dev                          # Express + Vite en HTTPS
> ```

### Variabile de mediu

| Variabilă | Necesară | Implicit | Rol |
|---|---|---|---|
| `MISTRAL_API_KEY` | opțional | — | Cheie API Mistral (chat, OCR, STT, TTS Voxtral, agenți, moderare). Dacă lipsește, utilizatorul își introduce cheia în aplicație (stocată în browser, niciodată pe server) |
| `EUREKAI_REQUIRE_USER_KEY` | opțional | `false` | `true` → dezactivează fallback-ul pe `MISTRAL_API_KEY` pentru cererile AI (fiecare utilizator TREBUIE să își furnizeze cheia). Util pe o instanță expusă |
| `HTTPS_KEY` / `HTTPS_CERT` | opțional | — | Căi cheie/certificat TLS (cf. `scripts/gen-cert.sh`) → Express și Vite servesc în HTTPS (context securizat LAN/tabletă) |
| `PORT` | opțional | `3000` | Port HTTP al backend-ului Express |
| `NODE_ENV` | opțional | `development` | Dacă `production` → Express servește frontend-ul din `dist/` (altfel `public/`) |
| `SONAR_TOKEN` | opțional CI | — | Utilizat exclusiv de fluxul de lucru GitHub Actions SonarCloud |

### Teste, calitatea codului și contribuție

```bash
npm test                # vitest (déclenche pretest : typecheck + lint:complexity + lint:ci + lint:deadcode)
npm run test:coverage   # couverture vitest
npm run lint            # ESLint + typescript-eslint + sonarjs
npm run lint:fix        # auto-fix
npm run format          # prettier
npm run security        # Opengrep (SAST local) — bloque sur finding ERROR
```

**Hook-uri Git (Husky)**: `pre-commit` rulează succesiv `scripts/pre-commit-fast.sh` (conflicte, fișiere mari, shellcheck), `lint-staged` apoi `npm test`; `pre-push` execută mai întâi o verificare blocantă `npm audit` (blochează de îndată ce o dependență, chiar și tranzitivă, are o vulnerabilitate de nivel `critical`, cf. `scripts/audit-verdict.mjs`) apoi `npm run security`. Fiecare hook blochează commit-ul/push-ul de îndată ce una dintre etapele sale eșuează.

**Instrumente externe (opționale pentru lansarea aplicației, indispensabile pentru `pretest` și `npm run security`)**:

```bash
# Lizard (Python) pour lint:complexity (CCN > 8 sur l'allowlist)
pipx install lizard          # ou : pipx run lizard

# Opengrep (binaire standalone ~40 Mo) pour npm run security
./scripts/install-opengrep.sh   # installe dans ~/.local/bin/
```

Fără aceste instrumente, `npm test` eșuează la `pretest` (lizard lipsă) și `npm run security` eșuează (opengrep lipsă). Hook-urile husky blochează atunci commit-ul/push-ul.

---

## Implementare cu container

Imaginea este publicată pe **GitHub Container Registry**:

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

> **`:U`**: flag Podman rootless care ajustează automat permisiunile volumului.

```bash
# Build local
podman build -t eurekai -f Containerfile .

# Publier sur ghcr.io (mainteneurs)
./scripts/publish-ghcr.sh
```

---

## Structura proiectului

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

> **Pentru agenții AI care contribuie la cod**: consultați [`CLAUDE.md`](CLAUDE.md) (reguli transversale, index) și regulile detaliate din [`.claude/rules/`](.claude/rules/), încărcate la cerere în funcție de fișierele citite sau modificate, pentru contextul de arhitectură detaliat, regulile obligatorii (coduri de eroare, cost tracking și prompturi fără cuvinte meta, adică fără calificative ale documentului precum tipul său, deoarece modelul ar copia aceste cuvinte în ieșirile sale) și capcanele cunoscute (Lizard CCN, Opengrep, migrare Codacy/Semgrep).

---

## Referința API

### Config
| Metodă | Endpoint | Descriere |
|---|---|---|
| `GET` | `/api/config` | Configurația curentă |
| `PUT` | `/api/config` | Modificarea configurației (modele, voci, model TTS) |
| `GET` | `/api/config/status` | Starea API-urilor: `mistral` (cheie Mistral definită), `ttsAvailable` (alias pentru `mistral`, Mistral Voxtral este singurul furnizor TTS) |
| `POST` | `/api/config/reset` | Resetarea configurației la valorile implicite |
| `GET` | `/api/config/voices` | Listarea vocilor Mistral TTS (opțional `?lang=fr`) |
| `GET` | `/api/moderation-categories` | Categorii de moderare disponibile + valori implicite după vârstă |
| `POST` | `/api/providers/mistral/validate` | Validarea unei chei Mistral introduse de utilizator — întotdeauna 200 `{status}` (`ok`/`invalid`/`quota`/`network`/`missing`), fără fallback env |

### Profiluri
| Metodă | Endpoint | Descriere |
|---|---|---|
| `GET` | `/api/profiles` | Listarea tuturor profilurilor |
| `POST` | `/api/profiles` | Crearea unui profil |
| `PUT` | `/api/profiles/:id` | Modificarea unui profil (PIN necesar pentru < 15 ani; 10 PIN-uri greșite / 15 min → 429 `rate_limited`) |
| `DELETE` | `/api/profiles/:id` | Ștergerea unui profil + cascadă proiecte `{pin?}` → `{ok, deletedProjects}` |

### Proiecte
| Metodă | Endpoint | Descriere |
|---|---|---|
| `GET` | `/api/projects` | Listarea proiectelor (`?profileId=` opțional) |
| `POST` | `/api/projects` | Crearea unui proiect `{name, profileId}` |
| `GET` | `/api/projects/:pid` | Detaliile proiectului; `?profileId=` asociază un proiect fără profil profilului care îl deschide |
| `PUT` | `/api/projects/:pid` | Redenumire `{name}` |
| `DELETE` | `/api/projects/:pid` | Ștergerea proiectului |
| `GET` | `/api/projects/:pid/events` | Flux SSE în timp real (`event: generation`) al tranzițiilor de generare (`completed`/`failed`/`cancelled`) + heartbeat keep-alive |

### Surse
| Metodă | Endpoint | Descriere |
|---|---|---|
| `POST` | `/api/projects/:pid/sources/upload` | Import fișiere multipart (OCR pentru JPG/PNG/PDF, citire directă pentru TXT/MD) |
| `POST` | `/api/projects/:pid/sources/text` | Text liber `{text}` |
| `POST` | `/api/projects/:pid/sources/voice` | Voce STT (audio multipart) |
| `POST` | `/api/projects/:pid/sources/websearch` | Scraping URL sau căutare web `{query}` — returnează un tablou de surse; 422 `url_blocked` dacă toate adresele sunt refuzate (rețea internă), 502 `all_sources_failed` dacă nicio sursă nu a putut fi creată |
| `POST` | `/api/projects/:pid/sources/moderate` | Reluare moderări în așteptare sau în eroare `{sourceIds?}` (cel mult 10 per apel, așteptare ≤ 10 s) → `{sources: [{id, moderation}]}` |
| `DELETE` | `/api/projects/:pid/sources/:sid` | Șterge o sursă, fișierul său importat și instrucțiunea care depinde de ea → `{ok, consigne}` |
| `POST` | `/api/projects/:pid/moderate` | Moderează `{text}` |
| `POST` | `/api/projects/:pid/detect-consigne` | Detectează instrucțiunile de recapitulare (doar surse verificate) → `{consigne, costDelta}` |

### Generare
| Metodă | Endpoint | Descriere |
|---|---|---|
| `POST` | `/api/projects/:pid/generate/summary` | Fișă de recapitulare |
| `POST` | `/api/projects/:pid/generate/flashcards` | Flashcards |
| `POST` | `/api/projects/:pid/generate/quiz` | Quiz cu variante multiple (4 opțiuni, un singur răspuns corect) |
| `POST` | `/api/projects/:pid/generate/fill-blank` | Texte cu spații libere |
| `POST` | `/api/projects/:pid/generate/dictation` | Dictare (cuvinte + propoziții-exemplu + reguli, 1 audio TTS per cuvânt; propusă și de auto-router) |
| `POST` | `/api/projects/:pid/generate/podcast` | Podcast |
| `POST` | `/api/projects/:pid/generate/image` | Ilustrație |
| `POST` | `/api/projects/:pid/generate/quiz-vocal` | Quiz vocal |
| `POST` | `/api/projects/:pid/generate/quiz-review` | Recapitulare adaptivă `{generationId, weakQuestions}` |
| `POST` | `/api/projects/:pid/generate/remediation-summary` | Fișă de recapitulare axată pe întrebările greșite ale unui quiz `{generationId, weakQuestions}` — apelată în paralel cu `quiz-review` prin butonul de remediere din vizualizarea quiz |
| `POST` | `/api/projects/:pid/generate/route` | Analiză de rutare (planul generatoarelor de lansat) — returnează `{plan, costDelta}` (doar costul rutării) |
| `POST` | `/api/projects/:pid/generate/auto/start` | Lansează un lot Auto pe partea de server `{runId, …}`: răspuns 202 imediat, apoi analiză și etape în fundal, cel mult 3 etape simultan per cheie Mistral; lotul continuă dacă pagina este reîncărcată. 409 `auto_busy` dacă un lot rulează deja pentru acest curs |
| `POST` | `/api/projects/:pid/generate/auto/resume` | Reia un lot Auto întrerupt de o repornire a serverului `{runId}`: etapele sale întrerupte repornesc cu cheia acestei cereri, fără a reface analiza (răspuns 202) |
| `GET` | `/api/projects/:pid/auto-runs/:runId` | Starea unui lot Auto: analiză, etape și rezultatul fiecăreia |
| `POST` | `/api/projects/:pid/auto-runs/:runId/cancel` | Anulează un lot Auto întreg (o singură etapă se anulează ca o generare) |

Toate rutele de generare acceptă `{sourceIds?, lang?, ageGroup?, count?, useConsigne?}`; un `ageGroup` necunoscut sau un `lang` care nu este un cod de limbă valid (așteptat: `fr`, `pt-BR`…) → 400 `invalid_input`, înainte de orice apel AI. `quiz-review` și `remediation-summary` necesită în plus `{generationId, weakQuestions}` și vizează sursele quizului original.

### CRUD Generări
| Metodă | Endpoint | Descriere |
|---|---|---|
| `POST` | `/api/projects/:pid/generations/:gid/quiz-attempt` | Trimite răspunsurile la quiz `{answers}` |
| `POST` | `/api/projects/:pid/generations/:gid/fill-blank-attempt` | Trimite răspunsurile la textele cu spații libere `{answers}` |
| `POST` | `/api/projects/:pid/generations/:gid/dictation-attempt` | Trimite răspunsurile de dictare `{answers}` (scor strict pe server) |
| `POST` | `/api/projects/:pid/generations/:gid/vocal-answer` | Verifică un răspuns oral (audio + questionIndex); răspunsul oral este moderat înainte de a fi verificat (refuz: 400 `quiz.answerBlocked`), cost returnat în `costDelta` |
| `POST` | `/api/projects/:pid/generations/:gid/read-aloud` | Citire TTS cu voce tare (fișe/flashcards) |
| `POST` | `/api/projects/:pid/generations/:gid/cancel` | Anulează o generare în curs (singura cale de anulare a unui pending) |
| `PUT` | `/api/projects/:pid/generations/:gid` | Redenumește `{title}` |
| `DELETE` | `/api/projects/:pid/generations/:gid` | Șterge generarea și fișierele sale media (audio, imagine) |

### Chat
| Metodă | Endpoint | Descriere |
|---|---|---|
| `GET` | `/api/projects/:pid/chat` | Preia istoricul chatului |
| `POST` | `/api/projects/:pid/chat` | Trimite un mesaj `{message, lang, ageGroup, useConsigne?}` |
| `DELETE` | `/api/projects/:pid/chat` | Șterge istoricul chatului |

---

## Decizii de arhitectură

| Decizie | Justificare |
|---|---|
| **Alpine.js în loc de React/Vue** | Amprentă minimă, reactivitate ușoară cu TypeScript compilat de Vite. Perfect pentru un hackathon unde viteza contează. |
| **Persistență în fișiere JSON** | Zero dependențe, pornire instantanee. Nicio bază de date de configurat — pornim și suntem gata de drum. |
| **Vite + Handlebars** | Ce e mai bun din ambele lumi: HMR rapid pentru dezvoltare, partials HTML pentru organizarea codului, Tailwind JIT. |
| **Prompturi centralizate** | Toate prompturile AI în `prompts.ts` — ușor de iterat, testat și adaptat pe limbă/grupă de vârstă. |
| **Sistem multi-generări** | Fiecare generare este un obiect independent cu propriul ID — permite mai multe fișe, quizuri etc. per curs. |
| **Prompturi adaptate pe vârstă** | 4 grupe de vârstă cu vocabular, complexitate și ton diferite — același conținut predă diferit în funcție de cursant. |
| **Funcționalități bazate pe Agenți** | Generarea de imagini și căutarea web utilizează Agenți Mistral temporari — ciclu de viață curat cu curățare automată. |
| **Scraping inteligent de URL-uri** | Un câmp unic acceptă URL-uri și cuvinte-cheie amestecate — URL-urile sunt extrase (scraping) prin Readability (pagini statice) cu fallback Lightpanda (pagini JS/SPA), iar cuvintele-cheie declanșează un Agent Mistral web_search. Fiecare rezultat creează o sursă independentă. |
| **TTS 100% Mistral** | Mistral Voxtral TTS (nicio cheie suplimentară dincolo de `MISTRAL_API_KEY`) — sinteză vocală integrată în lanțul de cost și în rezolvarea vocii per limbă. |

---

## Credite și mulțumiri

- **[Mistral AI](https://mistral.ai)** — Modele AI (Large, OCR, Voxtral STT, Voxtral TTS, Moderation, Small) + Worldwide Hackathon
- **[Alpine.js](https://alpinejs.dev)** — Framework reactiv ușor
- **[TailwindCSS](https://tailwindcss.com)** — Framework CSS utilitar
- **[Vite](https://vitejs.dev)** — Instrument de build frontend
- **[Lucide](https://lucide.dev)** — Bibliotecă de pictograme
- **[Marked](https://marked.js.org)** — Parser Markdown
- **[Readability](https://github.com/mozilla/readability)** — Extragere de conținut web (tehnologia Firefox Reader View)
- **[Lightpanda](https://lightpanda.io)** — Browser headless ultra-ușor pentru scraping de pagini JS/SPA
- **[Luciole](https://luciole-vision.com)** — Font conceput pentru cititorii cu deficiențe de vedere, © Laurent Bourcellier & Jonathan Perez, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (opțiunea „Confort la citire” din profiluri)

Inițiat în timpul Mistral AI Worldwide Hackathon (martie 2026), dezvoltat integral cu AI folosind [Claude Code](https://code.claude.com/), [Codex](https://openai.com/codex/) și [Gemini CLI](https://geminicli.com/).

---

## Autor

**Julien LS** — [contact@jls42.org](mailto:contact@jls42.org)

## Licență

[AGPL-3.0](LICENSE) — Copyright (C) 2026 Julien LS

**Articol tradus din fr în ro cu gemini-4-hydrogen-high.**
