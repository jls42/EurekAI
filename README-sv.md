<p align="center">
  <img src="public/assets/logo.webp" alt="EurekAI-logotyp" width="120" />
</p>

<h1 align="center">EurekAI</h1>

<p align="center">
  <strong>Förvandla vilket innehåll som helst till en interaktiv inlärningsupplevelse — driven av <a href="https://mistral.ai">Mistral AI</a>.</strong>
</p>

<p align="center">
  <a href="README-en.md">🇬🇧 English</a> · <a href="README-es.md">🇪🇸 Español</a> · <a href="README-pt.md">🇧🇷 Português</a> · <a href="README-de.md">🇩🇪 Deutsch</a> · <a href="README-it.md">🇮🇹 Italiano</a> · <a href="README-nl.md">🇳🇱 Nederlands</a> · <a href="README-ar.md">🇸🇦 العربية</a><br>
  <a href="README-hi.md">🇮🇳 हिन्दी</a> · <a href="README-zh.md">🇨🇳 中文</a> · <a href="README-ja.md">🇯🇵 日本語</a> · <a href="README-ko.md">🇰🇷 한국어</a> · <a href="README-pl.md">🇵🇱 Polski</a> · <a href="README-ro.md">🇷🇴 Română</a> · <a href="README-sv.md">🇸🇪 Svenska</a>
</p>

<p align="center">
  <a href="https://www.youtube.com/watch?v=_b1TQz2leoI"><img src="https://img.shields.io/badge/▶️_Voir_la_démo-YouTube-red?style=for-the-badge&logo=youtube" alt="YouTube-demo"></a>
</p>

<h4 align="center">📊 Kodkvalitet</h4>

<p align="center">
  <a href="https://sonarcloud.io/summary/new_code?id=jls42_EurekAI"><img src="https://sonarcloud.io/api/project_badges/measure?project=jls42_EurekAI&metric=alert_status" alt="Quality Gate"></a>
  <a href="https://sonarcloud.io/summary/new_code?id=jls42_EurekAI"><img src="https://sonarcloud.io/api/project_badges/measure?project=jls42_EurekAI&metric=security_rating" alt="Säkerhetsbetyg"></a>
  <a href="https://sonarcloud.io/summary/new_code?id=jls42_EurekAI"><img src="https://sonarcloud.io/api/project_badges/measure?project=jls42_EurekAI&metric=reliability_rating" alt="Tillförlitlighetsbetyg"></a>
  <a href="https://sonarcloud.io/summary/new_code?id=jls42_EurekAI"><img src="https://sonarcloud.io/api/project_badges/measure?project=jls42_EurekAI&metric=sqale_rating" alt="Underhållbarhetsbetyg"></a>
</p>
<p align="center">
  <a href="https://sonarcloud.io/summary/new_code?id=jls42_EurekAI"><img src="https://sonarcloud.io/api/project_badges/measure?project=jls42_EurekAI&metric=coverage" alt="Kodtäckning"></a>
  <a href="https://sonarcloud.io/summary/new_code?id=jls42_EurekAI"><img src="https://sonarcloud.io/api/project_badges/measure?project=jls42_EurekAI&metric=vulnerabilities" alt="Sårbarheter"></a>
  <a href="https://sonarcloud.io/summary/new_code?id=jls42_EurekAI"><img src="https://sonarcloud.io/api/project_badges/measure?project=jls42_EurekAI&metric=code_smells" alt="Code Smells"></a>
  <a href="https://sonarcloud.io/summary/new_code?id=jls42_EurekAI"><img src="https://sonarcloud.io/api/project_badges/measure?project=jls42_EurekAI&metric=ncloc" alt="Kodrader"></a>
</p>
<p align="center">
  <a href="https://app.codacy.com/gh/jls42/EurekAI/dashboard?utm_source=gh&utm_medium=referral&utm_content=&utm_campaign=Badge_grade"><img src="https://app.codacy.com/project/badge/Grade/e4e3a71712194157a90c2335f84ba7e4" alt="Codacy-märke"></a>
  <a href="https://www.codefactor.io/repository/github/jls42/eurekai"><img src="https://www.codefactor.io/repository/github/jls42/eurekai/badge" alt="CodeFactor"></a>
</p>

---

## Bakgrund — Varför EurekAI?

**EurekAI** föddes under [Mistral AI Worldwide Hackathon](https://luma.com/mistralhack-online) ([officiell webbplats](https://worldwide-hackathon.mistral.ai/)) (mars 2026). Jag behövde ett ämne — och idén kom från något väldigt konkret: jag pluggar regelbundet inför prov med min dotter, och jag tänkte att det borde gå att göra det roligare och mer interaktivt med hjälp av AI.

Målet: att ta **vilken indata som helst** — ett foto av lektionen, inklistrad text, en röstinspelning, en webbsökning — och förvandla den till **sammanfattningsblad, flashcards, quiz, podcaster, lucktexter, illustrationer och mycket mer**. Allt drivs av modeller från Mistral AI, ett franskt företag, vilket gör EurekAI till en lösning som naturligt lämpar sig för elever som studerar på franska.

Den [ursprungliga prototypen](https://github.com/jls42/worldwide-hackathon.mistral.ai) skapades på 48 timmar under hackathonet som ett proof of concept byggt på Mistrals tjänster — redan funktionell, men begränsad. Sedan dess har EurekAI blivit ett riktigt projekt: lucktexter, navigering i övningar, webbskrapning, konfigurerbar föräldramoderering, djupgående kodgranskning och mycket mer. Hela koden är genererad av AI — huvudsakligen [Claude Code](https://code.claude.com/), med några bidrag via [Codex](https://openai.com/codex/) och [Gemini CLI](https://geminicli.com/).

---

## Översikt

<p align="center">
  <img src="docs/screenshots/eurekai-tour.gif" alt="Guidad tur i EurekAI: källor, sammanfattning, quiz, flashcards, illustrationer" width="820" />
</p>

| | |
|---|---|
| ![Instrumentpanel](docs/screenshots/dashboard.webp)<br>**Instrumentpanel** — senaste genereringarna, uppskattad kostnad per kort och totalt för projektet, knappen "Auto — Magi!" | ![Källor](docs/screenshots/sources.webp)<br>**Källor** — import av foto/PDF/text/röst/webb, generering med ett klick, detektering av instruktioner |

Varje importerad källa visar sitt [OCR-konfidenspoäng, sin moderering och sin uppskattade kostnad](docs/screenshots/sources-list.webp).

### Komponenterna i praktiken

| | |
|---|---|
| ![Sammanfattningsblad](docs/screenshots/notes.gif)<br>**Sammanfattningsblad** — nyckelpunkter, ordförråd, källhänvisade citat, ljuduppläsning per avsnitt | ![Quiz](docs/screenshots/quiz.gif)<br>**Flervalsquiz** — endast ett rätt svar per fråga, omedelbar återkoppling med förklaring, steg-för-steg-navigering |
| ![Flashcards](docs/screenshots/flashcards.gif)<br>**Flashcards** — vändbart kort följt av självskattning "jag visste / jag visste inte" | ![Lucktexter](docs/screenshots/fillblank.gif)<br>**Lucktexter** — ledtråd på begäran, tolerant validering |
| ![Diktamen](docs/screenshots/dictation.gif)<br>**Diktamen** — ord som dikteras med ljud, strikt rättning bokstav för bokstav | ![Röstquiz](docs/screenshots/vocal-quiz.gif)<br>**Röstquiz** — fråga som läses upp högt, svar via mikrofon |
| ![Podcast](docs/screenshots/podcast.gif)<br>**Podcast** — minipodcast med 2 röster, läsbart dialogmanus | ![Illustrationer](docs/screenshots/illustrations.gif)<br>**Illustrationer** — pedagogiska bilder genererade av Agent |
| ![AI-handledare](docs/screenshots/chat.gif)<br>**AI-handledare** — chatt förankrad i kursens dokument, förklarade svar, kan generera quiz och flashcards | |

### Kom igång

| | |
|---|---|
| ![Val av profil](docs/screenshots/login.gif)<br>**Val av profil** — varje barn har sitt eget utrymme, sin avatar och sitt språk | ![Skapa profil](docs/screenshots/profile-create.gif)<br>**Skapa profil** — ålder, avatar, föräldra-PIN för barn under 15 år |
| ![Skapa kurs](docs/screenshots/course.gif)<br>**Skapa kurs** — ett projekt per lektion, redo att ta emot källor | ![Inställningar](docs/screenshots/settings.gif)<br>**Inställningar** — API-status, val av AI-modeller med visade priser |

---

## Funktioner

| | Funktion | Beskrivning |
|---|---|---|
| 📷 | **Filimport** | Importera dina lektioner — foto, PDF (via Mistral OCR med genomsnittligt konfidenspoäng, nivåer `high`/`medium`/`low`) eller textfil (TXT, MD). Uppladdningssessioner med nytt försök per fil och individuell förloppsindikator |
| 📝 | **Textinmatning** | Skriv eller klistra in valfri text direkt |
| 🎤 | **Röstinmatning** | Spela in dig själv — Voxtral STT transkriberar din röst |
| 🌐 | **Webb / URL** | Klistra in en URL (direkt skrapning via Readability + Lightpanda) eller skriv en sökning (Mistral-agent web_search) |
| 📄 | **Sammanfattningsblad** | Strukturerade anteckningar med nyckelpunkter, ordförråd, citat, anekdoter |
| 🃏 | **Flashcards** | Interaktiva fråge-/svarskort, uppläst dialog |
| ❓ | **Flervalsquiz** | Frågor med 4 alternativ varav endast ett är rätt, med adaptiv repetition av fel (konfigurerbart antal) |
| ✏️ | **Lucktexter** | Fyll-i-övningar med ledtrådar och tolerant validering |
| 🔤 | **Diktamen** | Ord som dikteras med ljud (Voxtral TTS) från en importerad lista, inmatning via tangentbord, strikt rättning bokstav för bokstav med förklarad stavningsregel |
| 🎙️ | **Podcast** | Minipodcast med 2 röster i ljudformat — Mistrals standardröster eller anpassade röster (föräldrar!) |
| 🖼️ | **Illustrationer** | Pedagogiska bilder genererade av en Mistral-agent |
| 🗣️ | **Röstquiz** | Frågor som läses upp högt (anpassad röst möjlig), muntligt svar, AI-verifiering |
| 💬 | **AI-handledare** | Kontextuell chatt med dina kursdokument, med verktygsanrop |
| 🧠 | **Automatisk router** | En router baserad på `mistral-small-latest` analyserar innehållet och föreslår en kombination av generatorer bland de 8 tillgängliga typerna |
| 🔁 | **Kontinuitet mellan kurser** | Importer, automatiska genereringar, mikrofoninspelning, chatt, webbsökning och uppläsning fortsätter mot sin kurs när man öppnar en annan; en avisering nämner kursen när det blir klart på annat håll |
| 🔒 | **Föräldrakontroll** | Konfigurerbar moderering per profil (anpassningsbara kategorier), föräldra-PIN, chattbegränsningar |
| 🌍 | **Flerspråkig** | Gränssnitt tillgängligt på 9 språk; AI-generering styrbar på 15 språk via prompterna |
| 🔊 | **Uppläsning** | Lyssna på sammanfattningar och flashcards (fråga/svar-dialog) via Mistral Voxtral TTS |
| 💶 | **Spårning av API-kostnader** | Transparent uppskattning av kostnaden i € för varje generering och källa (tokens / tecken / sidor / ljudsekunder). Märke per kort + totalt per projekt, synligt i instrumentpanelen |
| 🎨 | **Tema per profil** | Varje profil väljer sitt tema `dark` eller `light` — sparas med profilen och tillämpas på nytt vid varje profilbyte |

---

## Arkitekturöversikt

<p align="center">
  <img src="public/assets/architecture-overview.webp" alt="Arkitekturöversikt" width="800" />
</p>

---

## Karta över modellanvändning

<p align="center">
  <img src="public/assets/model-map.webp" alt="Kartläggning av AI-modeller till uppgifter" width="800" />
</p>

---

## Användarresa

<p align="center">
  <img src="public/assets/user-journey.webp" alt="Elevens inlärningsresa" width="800" />
</p>

---

## Djupdykning — Funktioner

### Multimodal inmatning

EurekAI accepterar 4 typer av källor, som modereras beroende på profil (moderering aktiverad som standard för barn- och tonårsprofiler):

- **Filimport** — JPG-, PNG- eller PDF-filer som behandlas med Mistral OCR — **OCR 4.1** (`mistral-ocr-4-1`) som standard, **OCR 3** (`mistral-ocr-2512`) som alternativ i Inställningar (billigare, ~½ av kostnaden; läser handstil bättre) — för tryckt text, tabeller och handstil; eller textfiler (TXT, MD) som importeras direkt. Uppladdningar av flera filer använder ett system med **uppladdningssessioner**: individuellt förlopp per fil, nytt försök för misslyckad fil utan att skicka om de andra, stängning av sessionen när den är klar. OCR exponerar ett genomsnittligt **konfidenspoäng** (`average`, begränsat inom `[0,1]`, beräknat utifrån `averagePageConfidenceScore` som returneras av Mistral), som visas i gränssnittet som ett nivåmärke `high` / `medium` / `low` (tröskelvärden ~0,9 / ~0,7) — varnar utan att blockera om skanningen håller låg kvalitet. Kopian av dokumentet som skickats till Mistral för OCR raderas så snart behandlingen är klar, även vid fel.
- **Fri text** — Skriv eller klistra in valfritt innehåll. Modereras före lagring om moderering är aktiv.
- **Röstinmatning** — Spela in ljud i webbläsaren. Transkriberas av **Voxtral Mini Transcribe 2** (`voxtral-mini-2602`) som standard; **Voxtral Mini Transcribe 3**, **Voxtral Small Transcribe 3** och **Voxtral Small Transcribe 3.1** (förhandsversioner från Mistral) som alternativ i Inställningar. Gränssnittets språk skickas till modellen (`language`) för att optimera igenkänningen.
- **Webb / URL** — Klistra in en eller flera URL:er för att skrapa innehållet direkt (Readability + Lightpanda för JS-sidor), eller skriv nyckelord för en webbsökning via Mistral-agent. Det enda fältet accepterar båda — URL:er och nyckelord separeras automatiskt, varje resultat skapar en fristående källa.

### AI-innehållsgenerering

Åtta typer av genererat studiematerial:

| Generator | Modell | Utdata |
|---|---|---|
| **Sammanfattningsblad** | `mistral-large-2512` | Titel, sammanfattning, nyckelpunkter, ordförråd, citat, anekdot |
| **Flashcards** | `mistral-large-2512` | Fråge-/svarskort med källhänvisningar (konfigurerbart antal) |
| **Flervalsquiz** | `mistral-large-2512` | Frågor med 4 alternativ varav endast ett är rätt, förklaringar, adaptiv repetition (konfigurerbart antal) |
| **Lucktexter** | `mistral-large-2512` | Meningar att fylla i med ledtrådar, tolerant validering (Levenshtein) |
| **Diktamen** | `mistral-large-2512` + Voxtral TTS | Nyckelord dikterade med ljud (1 MP3/ord) → tangentbordsinmatning → strikt rättning (en glömd accent räknas som fel) med förklarad regel |
| **Podcast** | `mistral-large-2512` + Voxtral TTS | Manus med 2 röster → MP3-ljud |
| **Illustration** | Agent `mistral-large-2512` | Pedagogisk bild via verktyget `image_generation` |
| **Röstquiz** | `mistral-large-2512` + Voxtral TTS + STT | TTS-frågor → STT-svar → AI-verifiering |

### AI-handledare via chatt

En konversationshandledare med full tillgång till kursdokumenten:

- Använder `mistral-large-2512`
- **Verktygsanrop**: kan generera sammanfattningar, flashcards, quiz eller lucktexter under konversationen
- Historik på 50 meddelanden per kurs
- Moderering om aktiverad för profilen: meddelandet kontrolleras, och flaggade källor, källor vars kontroll misslyckats samt källor som ännu inte kontrollerats utesluts från kontexten och verktygen (kontrollen av misslyckade eller ännu okontrollerade källor startas om först, högst 5 s)

### Automatisk router

Routern använder `mistral-small-latest` för att analysera källornas innehåll och föreslå de mest relevanta generatorerna bland de 8 tillgängliga. Gränssnittet visar förloppet i realtid: först en analysfas, därefter de enskilda genereringarna med möjlighet att avbryta.

Auto körs på servern: det fortsätter om sidan laddas om, om man öppnar en annan kurs eller om man byter profil, och endast ett Auto åt gången körs per kurs (en andra flik ansluter till den pågående). Servern startar högst 3 genereringar samtidigt per Mistral-nyckel. Varje slutförd generering får sitt eget meddelande, och därefter visas en slutlig sammanställning en enda gång; om den slutförs medan en annan kurs visas namnger meddelandet dess kurs. En enskilt avbruten generering räknas inte som ett fel i sammanställningen. "Avbryt alla" stoppar hela kursens batch med ett enda meddelande. Om servern startar om under ett Auto markeras det som avbrutet, med en "Återuppta"-knapp som bara startar om de genereringar som inte hann bli klara, utan att göra om analysen.

Högst 3 långa genereringar som startats från fliken körs samtidigt (genereringar som startats en och en, repetitionsblad): efterföljande väntar på sin tur, och en kurs öppnas utan att vänta på att pågående genereringar ska bli klara.

### Adaptivt lärande

- **Quizstatistik**: spårning av försök och träffsäkerhet per fråga
- **Quizrepetition**: genererar 5–10 nya frågor inriktade på svaga begrepp, utifrån källorna för det ursprungliga quizet (modereringsskyddet gäller samma källor)
- **Detektering av instruktioner**: identifierar studieinstruktioner ("Jag kan min lektion om jag kan...") och prioriterar dem i kompatibla textgeneratorer (sammanfattning, flashcards, quiz, lucktexter). När moderering är aktiv väntar detekteringen på verifiering av källorna och läser bara de som bedömts som säkra; instruktionen behåller listan över sina ursprungskällor: om någon av dem blir flaggad varken visas eller tillämpas instruktionen, och om någon av dem tas bort raderas instruktionen. Dess kostnad räknas in

### Säkerhet & föräldrakontroll

- **4 åldersgrupper**: barn (≤10 år), tonåring (11-15), student (16-25), vuxen (26+)
- **Innehållsmoderering**: `mistral-moderation-2603` (Mistral Moderation 2) med 11 tillgängliga kategorier, 6 blockerade som standard för nya barn-/tonårsprofiler (`sexual`, `hate_and_discrimination`, `violence_and_threats`, `criminal`, `selfharm`, `jailbreaking`; `criminal` tillagt efter en mätning på 50 lektioner, inklusive historia, utan ett enda falskt positivt utslag). Anpassningsbara kategorier per profil i inställningarna; Moderation 2 har delat upp den tidigare kategorin ”farligt innehåll” i `dangerous` + `criminal` (befintliga profiler migreras automatiskt, och de blockerade kategorierna gäller även redan importerade källor). Säkerhet som standard: om modellens svar inte gör det möjligt att verifiera en blockerad kategori nekas innehållet (”Moderering otillgänglig”); med moderering aktiv exkluderar både generering och chatt flaggade källor, källor vars verifiering misslyckats samt källor som håller på att verifieras. En källa som aldrig verifierats (importerad när modereringen var inaktiverad, eller ett gammalt projekt kopplat till en profil) verifieras före användning. En moderering som avbrutits av en omstart återupptas vid uppstart om servernyckeln tillåter det; annars, liksom en moderering som fallerat, återupptas den när projektet öppnas eller vid nästa generering. En knapp ”Verifiera igen” startar om verifieringen på begäran. Med moderering aktiv döljs innehållet i en källa för barnet så länge den inte bedöms som säker (förhandsvisning, text, originaldokument); en förälder kan visa den med sin PIN-kod, för en enskild visning. Det muntliga svaret i röstquizet modereras innan det verifieras. Daterat id fäst i `helpers/moderation-model.ts`: aliaset `-latest`, som är utfasat, listas inte längre av API:et.
- **Föräldra-PIN**: SHA-256-hash, krävs för profiler under 15 år; högst 10 felaktiga koder per kvart och IP-adress (429 `rate_limited`). För en produktionsdriftsättning, planera för en långsam hash med salt (Argon2id, bcrypt).
- **Serverdata**: `/output` publicerar endast projektens media (ljud, bilder, importerade filer); `profiles.json`, `config.json`, `projects.json` och `project.json` serveras aldrig
- **Chattbegränsningar**: AI-chatt inaktiverad som standard för användare under 16 år, kan aktiveras av föräldrar

### Multiprofilsystem

- Flera profiler med namn, ålder, avatar, språkinställningar
- **Röster per profil** (`Profile.mistralVoices?: { host?, guest? }` — varje roll är valfri) — varje barn kan ha sitt eget par av röster för podd/röstquiz
- **Tema per profil** (`Profile.theme: 'dark' | 'light'`) — automatisk växling vid profilbyte, sparat på backend-sidan
- Projekt kopplade till profiler via `profileId`; ett gammalt projekt utan profil kopplas till den första profil som öppnar det och modereras sedan enligt den profilen
- Kaskadradering: att radera en profil raderar alla dess projekt

### API-kostnadsuppföljning

Varje debiterbart Mistral-anrop (chatt, OCR, STT, TTS, agenter), inklusive instruktionsdetektering och muntliga svar i röstquizet, är instrumenterat för att ge en **transparent** uppskattning i € till användaren. Modereringen, som är gratis, räknas inte. Kostnader för agentverktyg ingår: 0,03 $ per webbsökning och 0,10 $ per genererad bild (Mistral-priser), plus de tokens som produceras av dessa verktyg, vilka uppskattningen räknar till ingångstaxan för agentens modell.

- **Sanningskälla**: `helpers/pricing.ts` — `MODEL_PRICING` per modellprefix (t.ex. `mistral-large` → indata 0,5 €/M tokens, utdata 1,5 €/M tokens), `PRICING_SOURCES` med URL:er till Mistral-dokumentation för regelbunden omskrapning
- **Enheter som stöds**: `tokens`, `characters` (TTS), `pages` (OCR), `audio-seconds` (STT) — konvertering styrd av `helpers/cost-calc.ts`
- **Instrumenteringskedja**: `helpers/tracked-client.ts` (omsluter Mistral-klienten) → `helpers/usage-context.ts` (AsyncLocalStorage) → `helpers/cost-calc.ts` → `helpers/cost-persist.ts` → `helpers/cost-middleware.ts` (injektion i HTTP-svaret)
- **UI**: kostnadsbricka per generering (`src/partials/cost-badge-gen.html`), per källa (`cost-badge-src.html`), ackumulerad totalsumma i kontrollpanelen (`Project.totalCost`)
- **Endpoints**: svaren `/generate/*` och `/sources/*` dekorerar det returnerade objektet (`Generation` / `Source`) med `estimatedCost`, `usage` och `costBreakdown`. `POST /generate/route` lägger till fältet `costDelta: number` för enbart routningskostnaden; `POST /detect-consigne` (`{consigne, costDelta}`) och verifieringen av ett muntligt svar returnerar också sin `costDelta`. `GET /projects/:pid` returnerar projektet berikat med `totalCost` (summa beräknad från `costLog[]`) + fullständig historik

### TTS (Mistral Voxtral) & anpassade röster

- **Mistral Voxtral TTS**: **Voxtral TTS** (`voxtral-mini-tts-2603`) som standard, **Voxtral TTS 3** (`voxtral-mini-tts-3-0`) och **Voxtral TTS 3.1** (`voxtral-mini-tts-3-1`), Mistral-förhandsversioner med inbyggda röster på fler språk, som tillval i Inställningar; 100 % Mistral-talsyntes, ingen extra nyckel behövs. Endast de röster som den valda modellen accepterar föreslås: Voxtral TTS nekar röster som lagts till med Voxtral 3
- **Anpassade röster**: föräldrar kan skapa sina egna röster via API:et Mistral Voices (från ett ljudprov) och tilldela dem till rollerna värd/gäst — poddar och röstquiz läses då upp med en förälders röst, vilket gör upplevelsen ännu mer uppslukande för barnet
- Två konfigurerbara röstroller: **värd** (huvudberättare) och **gäst** (poddens andra röst)
- Komplett katalog över Mistral-röster tillgänglig i inställningarna, filtrerbar efter språk
- En uppspelning (sammanfattning, podd, diktamensord) pausas när man lämnar dess vy och återupptas där den slutade
- Ljudet för högläsning av flashcards skapas vid första uppspelningen och sparas sedan i deras generering: det varken återskapas eller debiteras på nytt vid varje återbesök
- Källmarkörerna (`[Source N]`) läses inte upp högt

### Internationalisering

- Gränssnitt tillgängligt på 9 språk: fr, en, es, pt, it, nl, de, hi, ar
- AI-prompter stöder 15 språk (fr, en, es, de, it, pt, nl, ja, zh, ko, ar, hi, pl, ro, sv)
- Språk konfigurerbart per profil

---

## Teknisk stack

| Lager | Teknik | Roll |
|---|---|---|
| **Runtime** | Node.js + TypeScript 6.x | Server och typsäkerhet |
| **Backend** | Express 5.x | REST-API |
| **Utvecklingsserver** | Vite 8.x (Rolldown) + tsx | HMR, Handlebars-partials, proxy |
| **Frontend** | HTML + TailwindCSS 4.x + Alpine.js 3.x | Reaktivt gränssnitt, TypeScript kompilerat av Vite |
| **Templating** | vite-plugin-handlebars | HTML-komposition med partials |
| **AI** | Mistral AI SDK | Chatt, OCR, STT, TTS, Agenter, Moderering |
| **TTS** | Mistral Voxtral TTS | `voxtral-mini-tts-2603` (Voxtral TTS 3 och 3.1 som tillval), inbyggd talsyntes |
| **Ikoner** | Lucide 1.x | Bibliotek med SVG-ikoner |
| **Webbskrapning** | Readability + linkedom | Extrahering av huvudinnehåll från webbsidor (Firefox Reader View-teknik) |
| **Headless browser** | Lightpanda | Ultralätt headless-webbläsare (Zig + V8) för JS/SPA-sidor — fallback för skrapning |
| **Markdown** | Marked | Markdown-rendering i chatten |
| **Filuppladdning** | Multer 2.x | Hantering av multipart-formulär |
| **Ljud** | ffmpeg-static | Sammanfogning av ljudsegment |
| **Tester** | Vitest | Enhetstester — täckning mätt av SonarCloud |
| **Persistens** | JSON-filer | Lagring utan beroenden |

---

## Modellreferens

| Modell | Användning | Varför |
|---|---|---|
| `mistral-large-2512` (Large 3, fastlåst standard) | Sammanfattning, Flashcards, Podd, Quiz, Lucktexter, Chatt, Verifiering röstquiz, Bildagent, Webbsökningsagent, Instruktionsdetektering | Bäst flerspråkighet + instruktionsföljning; fastlåst eftersom aliaset `mistral-large-latest` serverar Large 4 sedan november 2026, för långsamt för våra genereringar (borttagning av Large 3 aviserad till 30/04/2027) |
| `mistral-5-0-flash` / `mistral-5-0-nano` (Mistral 5 Flash och Nano, tillval, förhandsversion) | Alla genereringar och chatt, valbart i Inställningar | Billigare ($0,21 / $0,60 och $0,105 / $0,30 per M tokens); tänkande alltid aktivt, debiteras som utdata; Mistral-förhandsversion, utan möjlighet att neka datainsamling |
| `mistral-ocr-4-1` (OCR 4.1, standard) | Dokument-OCR | Tryckt text, tabeller, handskrift ($4 / 1000 sidor) |
| `mistral-ocr-2512` (OCR 3, tillval) | Dokument-OCR | Valbar i Inställningar, billigare ($2 / 1000 sidor), läser handskrift bättre |
| `voxtral-mini-2602` (Voxtral Mini Transcribe 2, standard) | Röstigenkänning (STT) | Röstinmatning och muntliga svar i röstquiz ($0,003 / min) |
| `voxtral-mini-transcribe-3-0` / `voxtral-small-transcribe-3-0` (Transcribe 3, tillval, förhandsversion) | Röstigenkänning (STT) | Valbara i Inställningar ($0,0035 / min och $0,004 / min) |
| `voxtral-small-transcribe-3-1` (Small Transcribe 3.1, tillval, förhandsversion) | Röstigenkänning (STT) | Valbar i Inställningar ($0,004 / min) |
| `voxtral-mini-tts-2603` (Voxtral TTS, standard) | Talsyntes (TTS) | Poddar, röstquiz, diktamen, högläsning ($16 / M tecken) |
| `voxtral-mini-tts-3-0` / `voxtral-mini-tts-3-1` (Voxtral TTS 3 och 3.1, tillval, förhandsversion) | Talsyntes (TTS) | Valbara i Inställningar, inbyggda röster på fler språk ($13 / M tecken) |
| `mistral-moderation-2603` | Innehållsmoderering | 6 blockerade kategorier för barn/tonåring (varav `jailbreaking`) |
| `mistral-small-latest` | Automatisk router | Snabb innehållsanalys för routningsbeslut |

På telefon visar Inställningar under varje väljare den fullständiga etiketten för den valda modellen (pris, ”Rekommenderad” eller ”Förhandsversion”), som den stängda menyn klippte av.

---

## Snabbstart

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

> **Obs**: Mistral Voxtral TTS är den enda TTS-leverantören — ingen extra nyckel behövs utöver `MISTRAL_API_KEY`.

> **API-nyckel angiven av användaren**: `MISTRAL_API_KEY` är numera **valfri**. Om den saknas startar appen ändå och uppmanar varje användare att ange **sin egen Mistral-nyckel** i gränssnittet. Nyckeln **lagras i webbläsaren** (krypterad via Web Crypto + IndexedDB i säker kontext) och skickas per förfrågan — **sparas aldrig på servern**. Prioritetsordning: profilnyckel > global webbläsarnyckel > `MISTRAL_API_KEY` (env). Att ange `EUREKAI_REQUIRE_USER_KEY=true` tvingar varje användare att uppge sin nyckel (env-nyckeln används då endast för förinläsningar).

> **Lokal HTTPS (surfplatta/LAN)**: `localhost` är redan en säker kontext. För LAN-åtkomst (surfplatta), generera ett lokalt certifikat och aktivera HTTPS: webbläsaren kan då kryptera nyckeln den lagrar, och nyckeln är krypterad under överföringen:
> ```bash
> ./scripts/gen-cert.sh 192.168.1.42   # mkcert si dispo, sinon openssl self-signed
> export HTTPS_KEY=certs/key.pem HTTPS_CERT=certs/cert.pem
> npm run dev                          # Express + Vite en HTTPS
> ```

### Miljövariabler

| Variabel | Krävs | Standard | Roll |
|---|---|---|---|
| `MISTRAL_API_KEY` | valfri | — | Mistral API-nyckel (chatt, OCR, STT, Voxtral TTS, agenter, moderering). Om den saknas anger användaren sin nyckel i appen (lagras i webbläsaren, aldrig på servern) |
| `EUREKAI_REQUIRE_USER_KEY` | valfri | `false` | `true` → inaktiverar fallback på `MISTRAL_API_KEY` för AI-förfrågningar (varje användare MÅSTE ange sin nyckel). Användbart på en exponerad instans |
| `HTTPS_KEY` / `HTTPS_CERT` | valfri | — | Sökvägar till TLS-nyckel/-certifikat (se `scripts/gen-cert.sh`) → Express och Vite serverar över HTTPS (säker kontext LAN/surfplatta) |
| `PORT` | valfri | `3000` | HTTP-port för Express-backend |
| `NODE_ENV` | valfri | `development` | Om `production` → Express serverar frontend från `dist/` (annars `public/`) |
| `SONAR_TOKEN` | valfri CI | — | Används endast av GitHub Actions-arbetsflödet för SonarCloud |

### Tester, kodkvalitet och bidrag

```bash
npm test                # vitest (déclenche pretest : typecheck + lint:complexity + lint:ci + lint:deadcode)
npm run test:coverage   # couverture vitest
npm run lint            # ESLint + typescript-eslint + sonarjs
npm run lint:fix        # auto-fix
npm run format          # prettier
npm run security        # Opengrep (SAST local) — bloque sur finding ERROR
```

**Git-hooks (Husky)**: `pre-commit` kör i tur och ordning `scripts/pre-commit-fast.sh` (konflikter, stora filer, shellcheck), `lint-staged` och sedan `npm test`; `pre-push` kör först en blockerande kontroll `npm audit` (blockerar så snart ett beroende, även transitivt, har en sårbarhet på nivån `critical`, se `scripts/audit-verdict.mjs`) och sedan `npm run security`. Varje hook blockerar commit/push så snart något av dess steg misslyckas.

**Externa verktyg (valfria för att starta applikationen, nödvändiga för `pretest` och `npm run security`)**:

```bash
# Lizard (Python) pour lint:complexity (CCN > 8 sur l'allowlist)
pipx install lizard          # ou : pipx run lizard

# Opengrep (binaire standalone ~40 Mo) pour npm run security
./scripts/install-opengrep.sh   # installe dans ~/.local/bin/
```

Utan dessa verktyg misslyckas `npm test` vid `pretest` (lizard saknas) och `npm run security` misslyckas (opengrep saknas). Husky-hooks blockerar då commit/push.

---

## Driftsättning med container

Avbildningen publiceras på **GitHub Container Registry**:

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

> **`:U`**: rootless Podman-flagga som automatiskt justerar volymens behörigheter.

```bash
# Build local
podman build -t eurekai -f Containerfile .

# Publier sur ghcr.io (mainteneurs)
./scripts/publish-ghcr.sh
```

---

## Projektstruktur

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

> **För AI-agenter som bidrar med kod**: se [`CLAUDE.md`](CLAUDE.md) (övergripande regler, index) och de detaljerade reglerna i [`.claude/rules/`](.claude/rules/), som laddas vid behov beroende på vilka filer som läses eller ändras, för detaljerad arkitekturkontext, obligatoriska regler (felkoder, kostnadsspårning samt prompter utan metaord, det vill säga utan beskrivningar av dokumentet såsom dess typ, eftersom modellen skulle kopiera dessa ord i sina utdata) och kända fallgropar (Lizard CCN, Opengrep, Codacy/Semgrep-migrering).

---

## API-referens

### Konfiguration
| Metod | Endpoint | Beskrivning |
|---|---|---|
| `GET` | `/api/config` | Aktuell konfiguration |
| `PUT` | `/api/config` | Ändra konfiguration (modeller, röster, TTS-modell) |
| `GET` | `/api/config/status` | API-status: `mistral` (Mistral-nyckel angiven), `ttsAvailable` (alias för `mistral`, Mistral Voxtral är den enda TTS-leverantören) |
| `POST` | `/api/config/reset` | Återställ till standardkonfiguration |
| `GET` | `/api/config/voices` | Lista Mistral TTS-röster (valfritt `?lang=fr`) |
| `GET` | `/api/moderation-categories` | Tillgängliga modereringskategorier + standardvärden per ålder |
| `POST` | `/api/providers/mistral/validate` | Validera en Mistral-nyckel som användaren angett — alltid 200 `{status}` (`ok`/`invalid`/`quota`/`network`/`missing`), ingen env-fallback |

### Profiler
| Metod | Endpoint | Beskrivning |
|---|---|---|
| `GET` | `/api/profiles` | Lista alla profiler |
| `POST` | `/api/profiles` | Skapa en profil |
| `PUT` | `/api/profiles/:id` | Ändra en profil (PIN krävs för < 15 år; 10 felaktiga PIN / 15 min → 429 `rate_limited`) |
| `DELETE` | `/api/profiles/:id` | Radera en profil + kaskad projekt `{pin?}` → `{ok, deletedProjects}` |

### Projekt
| Metod | Endpoint | Beskrivning |
|---|---|---|
| `GET` | `/api/projects` | Lista projekt (`?profileId=` valfritt) |
| `POST` | `/api/projects` | Skapa ett projekt `{name, profileId}` |
| `GET` | `/api/projects/:pid` | Projektdetaljer; `?profileId=` kopplar ett projekt utan profil till profilen som öppnar det |
| `PUT` | `/api/projects/:pid` | Byt namn `{name}` |
| `DELETE` | `/api/projects/:pid` | Radera projektet |
| `GET` | `/api/projects/:pid/events` | Realtids-SSE-ström (`event: generation`) för genereringsövergångar (`completed`/`failed`/`cancelled`) + keep-alive-heartbeat |

### Källor
| Metod | Endpoint | Beskrivning |
|---|---|---|
| `POST` | `/api/projects/:pid/sources/upload` | Import av multipart-filer (OCR för JPG/PNG/PDF, direktläsning för TXT/MD) |
| `POST` | `/api/projects/:pid/sources/text` | Fri text `{text}` |
| `POST` | `/api/projects/:pid/sources/voice` | Röst-STT (multipart-ljud) |
| `POST` | `/api/projects/:pid/sources/websearch` | URL-skrapning eller webbsökning `{query}` — returnerar en array med källor; 422 `url_blocked` om alla adresser nekas (internt nätverk), 502 `all_sources_failed` om ingen källa kunde skapas |
| `POST` | `/api/projects/:pid/sources/moderate` | Återuppta väntande eller felaktiga modereringar `{sourceIds?}` (högst 10 per anrop, väntetid ≤ 10 s) → `{sources: [{id, moderation}]}` |
| `DELETE` | `/api/projects/:pid/sources/:sid` | Ta bort en källa, dess importerade fil och den instruktion som beror på den → `{ok, consigne}` |
| `POST` | `/api/projects/:pid/moderate` | Moderera `{text}` |
| `POST` | `/api/projects/:pid/detect-consigne` | Identifiera repetitionsinstruktioner (endast verifierade källor) → `{consigne, costDelta}` |

### Generering
| Metod | Endpoint | Beskrivning |
|---|---|---|
| `POST` | `/api/projects/:pid/generate/summary` | Repetitionsblad |
| `POST` | `/api/projects/:pid/generate/flashcards` | Flashcards |
| `POST` | `/api/projects/:pid/generate/quiz` | Flervalsquiz (4 alternativ, endast ett rätt svar) |
| `POST` | `/api/projects/:pid/generate/fill-blank` | Lucktexter |
| `POST` | `/api/projects/:pid/generate/dictation` | Diktamen (ord + exempelfraser + regler, 1 TTS-ljud per ord; föreslås även av auto-routern) |
| `POST` | `/api/projects/:pid/generate/podcast` | Podcast |
| `POST` | `/api/projects/:pid/generate/image` | Illustration |
| `POST` | `/api/projects/:pid/generate/quiz-vocal` | Röstquiz |
| `POST` | `/api/projects/:pid/generate/quiz-review` | Adaptiv repetition `{generationId, weakQuestions}` |
| `POST` | `/api/projects/:pid/generate/remediation-summary` | Riktat repetitionsblad baserat på felbesvarade frågor i ett quiz `{generationId, weakQuestions}` — anropas parallellt med `quiz-review` av åtgärdsknappen i quizvyn |
| `POST` | `/api/projects/:pid/generate/route` | Routinganalys (plan över generatorer som ska köras) — returnerar `{plan, costDelta}` (kostnad enbart för routing) |
| `POST` | `/api/projects/:pid/generate/auto/start` | Starta en Auto-batch på serversidan `{runId, …}` : omedelbart 202-svar, sedan analys och steg i bakgrunden, högst 3 steg samtidigt per Mistral-nyckel; batchen fortsätter om sidan laddas om. 409 `auto_busy` om en batch redan körs för denna kurs |
| `POST` | `/api/projects/:pid/generate/auto/resume` | Återuppta en Auto-batch som avbrutits av en serveromstart `{runId}` : dess avbrutna steg startar om med denna begärans nyckel, utan att göra om analysen (202-svar) |
| `GET` | `/api/projects/:pid/auto-runs/:runId` | Status för en Auto-batch: analys, steg och utfall för varje steg |
| `POST` | `/api/projects/:pid/auto-runs/:runId/cancel` | Avbryt en hel Auto-batch (ett enskilt steg avbryts som en generering) |

Alla genereringsrutter accepterar `{sourceIds?, lang?, ageGroup?, count?, useConsigne?}` ; en okänd `ageGroup` eller en `lang` som inte är en giltig språkkod (förväntat: `fr`, `pt-BR`…) → 400 `invalid_input`, före eventuellt AI-anrop. `quiz-review` och `remediation-summary` kräver dessutom `{generationId, weakQuestions}` och baseras på ursprungsquizets källor.

### CRUD Genereringar
| Metod | Endpoint | Beskrivning |
|---|---|---|
| `POST` | `/api/projects/:pid/generations/:gid/quiz-attempt` | Skicka in quizsvar `{answers}` |
| `POST` | `/api/projects/:pid/generations/:gid/fill-blank-attempt` | Skicka in svar för lucktexter `{answers}` |
| `POST` | `/api/projects/:pid/generations/:gid/dictation-attempt` | Skicka in svar för diktamen `{answers}` (strikt serverpoängsättning) |
| `POST` | `/api/projects/:pid/generations/:gid/vocal-answer` | Verifiera ett muntligt svar (ljud + questionIndex); det muntliga svaret modereras innan det verifieras (avslag: 400 `quiz.answerBlocked`), kostnad returneras i `costDelta` |
| `POST` | `/api/projects/:pid/generations/:gid/read-aloud` | TTS-uppläsning (repetitionsblad/flashcards) |
| `POST` | `/api/projects/:pid/generations/:gid/cancel` | Avbryt en pågående generering (enda sättet att avbryta en väntande) |
| `PUT` | `/api/projects/:pid/generations/:gid` | Byt namn `{title}` |
| `DELETE` | `/api/projects/:pid/generations/:gid` | Ta bort genereringen och dess media (ljud, bild) |

### Chatt
| Metod | Endpoint | Beskrivning |
|---|---|---|
| `GET` | `/api/projects/:pid/chat` | Hämta chatthistorik |
| `POST` | `/api/projects/:pid/chat` | Skicka ett meddelande `{message, lang, ageGroup, useConsigne?}` |
| `DELETE` | `/api/projects/:pid/chat` | Rensa chatthistorik |

---

## Arkitektoniska beslut

| Beslut | Motivering |
|---|---|
| **Alpine.js i stället för React/Vue** | Minimalt fotavtryck, lättviktig reaktivitet med TypeScript kompilerat av Vite. Perfekt för ett hackathon där hastigheten är avgörande. |
| **Persistens i JSON-filer** | Noll beroenden, omedelbar start. Ingen databas att konfigurera — man startar och kör igång direkt. |
| **Vite + Handlebars** | Det bästa av två världar: snabb HMR för utveckling, HTML-partials för kodstruktur, Tailwind JIT. |
| **Centraliserade prompter** | Alla AI-prompter i `prompts.ts` — lätt att iterera, testa och anpassa per språk/åldersgrupp. |
| **System för flera genereringar** | Varje generering är ett fristående objekt med eget ID — möjliggör flera repetitionsblad, quiz osv. per kurs. |
| **Åldersanpassade prompter** | 4 åldersgrupper med olika ordförråd, komplexitet och ton — samma innehåll lärs ut olika beroende på den studerande. |
| **Agentbaserade funktioner** | Bildgenerering och webbsökning använder tillfälliga Mistral-agenter — ren livscykel med automatisk rensning. |
| **Smart URL-skrapning** | Ett enda fält tar emot blandade URL:er och nyckelord — URL:er skrapas via Readability (statiska sidor) med Lightpanda som fallback (JS/SPA-sidor), nyckelord utlöser en Mistral web_search-agent. Varje resultat skapar en fristående källa. |
| **100 % Mistral TTS** | Mistral Voxtral TTS (ingen extra nyckel utöver `MISTRAL_API_KEY`) — röstsyntes integrerad i kostnadskedjan och röstupplösningen per språk. |

---

## Erkännanden & tack

- **[Mistral AI](https://mistral.ai)** — AI-modeller (Large, OCR, Voxtral STT, Voxtral TTS, Moderation, Small) + Worldwide Hackathon
- **[Alpine.js](https://alpinejs.dev)** — Lättviktigt reaktivt ramverk
- **[TailwindCSS](https://tailwindcss.com)** — CSS-ramverk med utility-klasser
- **[Vite](https://vitejs.dev)** — Byggverktyg för frontend
- **[Lucide](https://lucide.dev)** — Ikonbibliotek
- **[Marked](https://marked.js.org)** — Markdown-parser
- **[Readability](https://github.com/mozilla/readability)** — Extraktion av webbinnehåll (tekniken bakom Firefox Reader View)
- **[Lightpanda](https://lightpanda.io)** — Ultralätt headless-webbläsare för skrapning av JS/SPA-sidor
- **[Luciole](https://luciole-vision.com)** — Typsnitt utformat för synskadade läsare, © Laurent Bourcellier & Jonathan Perez, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (alternativet ”Läskomfort” i profilerna)

Initierat under Mistral AI Worldwide Hackathon (mars 2026), helt utvecklat med AI med hjälp av [Claude Code](https://code.claude.com/), [Codex](https://openai.com/codex/) och [Gemini CLI](https://geminicli.com/).

---

## Författare

**Julien LS** — [contact@jls42.org](mailto:contact@jls42.org)

## Licens

[AGPL-3.0](LICENSE) — Copyright (C) 2026 Julien LS

**Artikel översatt från fr till sv med gemini-4-hydrogen-high.**
