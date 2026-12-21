<p align="center">
  <img src="public/assets/logo.webp" alt="EurekAI-logo" width="120" />
</p>

<h1 align="center">EurekAI</h1>

<p align="center">
  <strong>Verander elke inhoud in een interactieve leerervaring — aangedreven door <a href="https://mistral.ai">Mistral AI</a>.</strong>
</p>

<p align="center">
  <a href="README-en.md">🇬🇧 English</a> · <a href="README-es.md">🇪🇸 Español</a> · <a href="README-pt.md">🇧🇷 Português</a> · <a href="README-de.md">🇩🇪 Deutsch</a> · <a href="README-it.md">🇮🇹 Italiano</a> · <a href="README-nl.md">🇳🇱 Nederlands</a> · <a href="README-ar.md">🇸🇦 العربية</a><br>
  <a href="README-hi.md">🇮🇳 हिन्दी</a> · <a href="README-zh.md">🇨🇳 中文</a> · <a href="README-ja.md">🇯🇵 日本語</a> · <a href="README-ko.md">🇰🇷 한국어</a> · <a href="README-pl.md">🇵🇱 Polski</a> · <a href="README-ro.md">🇷🇴 Română</a> · <a href="README-sv.md">🇸🇪 Svenska</a>
</p>

<p align="center">
  <a href="https://www.youtube.com/watch?v=_b1TQz2leoI"><img src="https://img.shields.io/badge/▶️_Voir_la_démo-YouTube-red?style=for-the-badge&logo=youtube" alt="YouTube-demo"></a>
</p>

<h4 align="center">📊 Codekwaliteit</h4>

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

## Het verhaal — Waarom EurekAI?

**EurekAI** ontstond tijdens de [Mistral AI Worldwide Hackathon](https://luma.com/mistralhack-online) ([officiële website](https://worldwide-hackathon.mistral.ai/)) (maart 2026). Ik had een onderwerp nodig — en het idee kwam voort uit iets heel concreets: ik bereid regelmatig toetsen voor met mijn dochter, en ik dacht dat het mogelijk moest zijn om dat speelser en interactiever te maken met behulp van AI.

Het doel: **elke invoer** nemen — een foto van de les, geplakte tekst, een spraakopname, een zoekopdracht op het web — en deze omzetten in **samenvattingen, flashcards, quizzen, podcasts, invuloefeningen, illustraties en meer**. Allemaal aangedreven door de modellen van Mistral AI, een Frans bedrijf, wat EurekAI van nature geschikt maakt voor leerlingen in het Franstalig onderwijs.

Het [oorspronkelijke prototype](https://github.com/jls42/worldwide-hackathon.mistral.ai) werd in 48 uur tijdens de hackathon gebouwd als proof of concept op basis van de diensten van Mistral — al functioneel, maar beperkt. Sindsdien is EurekAI uitgegroeid tot een volwaardig project: invuloefeningen, navigatie door oefeningen, webscraping, configureerbaar ouderlijk toezicht, grondige codereviews en nog veel meer. De volledige code is door AI gegenereerd — voornamelijk [Claude Code](https://code.claude.com/), met enkele bijdragen via [Codex](https://openai.com/codex/) en [Gemini CLI](https://geminicli.com/).

---

## Overzicht

<p align="center">
  <img src="docs/screenshots/eurekai-tour.gif" alt="Rondleiding door EurekAI: bronnen, samenvatting, quiz, flashcards, illustraties" width="820" />
</p>

| | |
|---|---|
| ![Dashboard](docs/screenshots/dashboard.webp)<br>**Dashboard** — recente generaties, geschatte kosten per kaart en projecttotaal, knop "Auto — Magie!" | ![Bronnen](docs/screenshots/sources.webp)<br>**Bronnen** — importeren van foto/PDF/tekst/spraak/web, generatie met één klik, opdrachtdetectie |

Elke geïmporteerde bron toont zijn [OCR-betrouwbaarheidsscore, moderatiestatus en geschatte kosten](docs/screenshots/sources-list.webp).

### De onderdelen in actie

| | |
|---|---|
| ![Samenvatting](docs/screenshots/notes.gif)<br>**Samenvatting** — kernpunten, woordenschat, geciteerde bronnen, audio-voorleesfunctie per sectie | ![Quiz](docs/screenshots/quiz.gif)<br>**Meerkeuzequiz** — één juist antwoord per vraag, directe feedback met uitleg, stapsgewijze navigatie |
| ![Flashcards](docs/screenshots/flashcards.gif)<br>**Flashcards** — kaart omdraaien en zelfbeoordeling "wist ik / wist ik niet" | ![Invuloefeningen](docs/screenshots/fillblank.gif)<br>**Invuloefeningen** — hint op aanvraag, tolerante controle |
| ![Dictee](docs/screenshots/dictation.gif)<br>**Dictee** — woord voorgelezen als audio, strikte letter-voor-letter-correctie | ![Spraakquiz](docs/screenshots/vocal-quiz.gif)<br>**Spraakquiz** — vraag hardop voorgelezen, antwoord via de microfoon |
| ![Podcast](docs/screenshots/podcast.gif)<br>**Podcast** — minipodcast met 2 stemmen, meeleesbaar dialoogscript | ![Illustraties](docs/screenshots/illustrations.gif)<br>**Illustraties** — educatieve afbeeldingen gegenereerd door een Agent |
| ![AI-tutor](docs/screenshots/chat.gif)<br>**AI-tutor** — chat verankerd in de lesdocumenten, uitgelegde antwoorden, kan quizzen en flashcards genereren | |

### Aan de slag

| | |
|---|---|
| ![Profiel kiezen](docs/screenshots/login.gif)<br>**Profiel kiezen** — elk kind heeft zijn eigen ruimte, avatar en taal | ![Profiel aanmaken](docs/screenshots/profile-create.gif)<br>**Profiel aanmaken** — leeftijd, avatar, pincode voor ouders voor kinderen onder de 15 jaar |
| ![Cursus aanmaken](docs/screenshots/course.gif)<br>**Cursus aanmaken** — één project per les, klaar om bronnen te ontvangen | ![Instellingen](docs/screenshots/settings.gif)<br>**Instellingen** — API-status, keuze van AI-modellen met weergegeven tarieven |

---

## Functionaliteiten

| | Functionaliteit | Beschrijving |
|---|---|---|
| 📷 | **Bestanden importeren** | Importeer je lessen — foto, PDF (via Mistral OCR met gemiddelde betrouwbaarheidsscore, tiers `high`/`medium`/`low`) of tekstbestand (TXT, MD). Uploadsessies met opnieuw proberen per bestand en individuele voortgang |
| 📝 | **Tekstinvoer** | Typ of plak willekeurige tekst rechtstreeks |
| 🎤 | **Spraakinvoer** | Neem jezelf op — Voxtral STT transcribeert je stem |
| 🌐 | **Web / URL** | Plak een URL (directe scraping via Readability + Lightpanda) of typ een zoekopdracht (Mistral Agent web_search) |
| 📄 | **Samenvattingen** | Gestructureerde notities met kernpunten, woordenschat, citaten en anekdotes |
| 🃏 | **Flashcards** | Interactieve vraag-en-antwoordkaarten, gesproken dialoogweergave |
| ❓ | **Meerkeuzequiz** | Vragen met 4 keuzes waarvan één juist antwoord, met adaptieve herhaling van fouten (configureerbaar aantal) |
| ✏️ | **Invuloefeningen** | Zinnen om aan te vullen met hints en tolerante controle |
| 🔤 | **Dictee** | Woorden voorgelezen als audio (Voxtral TTS) uit een geïmporteerde lijst, toetsenbordinvoer, strikte letter-voor-letter-correctie met uitgelegde spellingsregel |
| 🎙️ | **Podcast** | Minipodcast met 2 stemmen in audio — standaard Mistral-stemmen of gepersonaliseerde stemmen (ouders!) |
| 🖼️ | **Illustraties** | Educatieve afbeeldingen gegenereerd door een Mistral Agent |
| 🗣️ | **Spraakquiz** | Vragen hardop voorgelezen (aangepaste stem mogelijk), mondeling antwoord, AI-controle |
| 💬 | **AI-tutor** | Contextuele chat met je lesdocumenten, met tool-aanroepen |
| 🧠 | **Automatische router** | Een router op basis van `mistral-small-latest` analyseert de inhoud en stelt een combinatie van generatoren voor uit de 8 beschikbare types |
| 🔁 | **Continuïteit tussen cursussen** | Imports, automatische generaties, microfoonopnames, chat, webzoekopdrachten en hardop voorlezen lopen door voor hun cursus wanneer je een andere opent; een melding noemt de cursus zodra iets elders is afgerond |
| 🔒 | **Ouderlijk toezicht** | Configureerbare moderatie per profiel (aanpasbare categorieën), pincode voor ouders, chatbeperkingen |
| 🌍 | **Meertalig** | Interface beschikbaar in 9 talen; AI-generatie aanstuurbaar in 15 talen via prompts |
| 🔊 | **Hardop voorlezen** | Luister naar samenvattingen en flashcards (vraag/antwoord-dialoog) via Mistral Voxtral TTS |
| 💶 | **API-kosten bijhouden** | Transparante schatting van de kosten in € voor elke generatie en bron (tokens / tekens / pagina's / seconden audio). Badge per kaart + totaal per project, zichtbaar op het dashboard |
| 🎨 | **Thema per profiel** | Elk profiel kiest zijn thema `dark` of `light` — opgeslagen bij het profiel en opnieuw toegepast bij elke profielwissel |

---

## Architectuuroverzicht

<p align="center">
  <img src="public/assets/architecture-overview.webp" alt="Architectuuroverzicht" width="800" />
</p>

---

## Overzicht van modelgebruik

<p align="center">
  <img src="public/assets/model-map.webp" alt="Koppeling van AI-modellen aan taken" width="800" />
</p>

---

## Gebruikersreis

<p align="center">
  <img src="public/assets/user-journey.webp" alt="Leertraject van de leerling" width="800" />
</p>

---

## Diepgaand overzicht — Functionaliteiten

### Multimodale invoer

EurekAI accepteert 4 soorten bronnen, gemodereerd afhankelijk van het profiel (moderatie staat standaard aan voor kinder- en tienerprofielen):

- **Bestanden importeren** — JPG-, PNG- of PDF-bestanden verwerkt door Mistral OCR — standaard **OCR 4.1** (`mistral-ocr-4-1`), en **OCR 3** (`mistral-ocr-2512`) als optie in de Instellingen (goedkoper, ~½ van de kosten; leest handschrift beter) — voor gedrukte tekst, tabellen en handschrift; of tekstbestanden (TXT, MD) die rechtstreeks worden geïmporteerd. Uploads van meerdere bestanden gebruiken een systeem van **uploadsessies**: individuele voortgang per bestand, het mislukte bestand opnieuw proberen zonder de andere opnieuw in te dienen, en de sessie sluiten wanneer deze klaar is. OCR levert een gemiddelde **betrouwbaarheidsscore** (`average`, begrensd binnen `[0,1]`, berekend op basis van `averagePageConfidenceScore` geretourneerd door Mistral), weergegeven in de UI als een tier-badge `high` / `medium` / `low` (drempels ~0,9 / ~0,7) — waarschuwt zonder te blokkeren bij een scan van slechte kwaliteit. De kopie van het document die voor OCR naar Mistral is verzonden, wordt direct na afloop van de verwerking verwijderd, zelfs bij een fout.
- **Vrije tekst** — Typ of plak willekeurige inhoud. Gemodereerd vóór opslag als moderatie actief is.
- **Spraakinvoer** — Neem audio op in de browser. Standaard getranscribeerd door **Voxtral Mini Transcribe 2** (`voxtral-mini-2602`); **Voxtral Mini Transcribe 3**, **Voxtral Small Transcribe 3** en **Voxtral Small Transcribe 3.1** (Mistral-previews) als optie in de Instellingen. De taal van de interface wordt meegegeven aan het model (`language`) om de herkenning te optimaliseren.
- **Web / URL** — Plak een of meer URL's om de inhoud rechtstreeks te scrapen (Readability + Lightpanda voor JS-pagina's), of typ trefwoorden voor een webzoekopdracht via Mistral Agent. Het enkele invoerveld accepteert beide — URL's en trefwoorden worden automatisch gescheiden, en elk resultaat maakt een afzonderlijke bron aan.

### AI-inhoudsgeneratie

Acht soorten gegenereerd leermateriaal:

| Generator | Model | Uitvoer |
|---|---|---|
| **Samenvatting** | `mistral-large-2512` | Titel, korte samenvatting, kernpunten, woordenschat, citaten, anekdote |
| **Flashcards** | `mistral-large-2512` | Vraag-en-antwoordkaarten met bronverwijzingen (configureerbaar aantal) |
| **Meerkeuzequiz** | `mistral-large-2512` | Vragen met 4 keuzes waarvan één juist antwoord, uitleg, adaptieve herhaling (configureerbaar aantal) |
| **Invuloefeningen** | `mistral-large-2512` | Zinnen om aan te vullen met hints, tolerante controle (Levenshtein) |
| **Dictee** | `mistral-large-2512` + Voxtral TTS | Sleutelwoorden voorgelezen als audio (1 MP3/woord) → toetsenbordinvoer → strikte correctie (een vergeten accent telt als fout) met uitgelegde regel |
| **Podcast** | `mistral-large-2512` + Voxtral TTS | Script met 2 stemmen → MP3-audio |
| **Illustratie** | Agent `mistral-large-2512` | Educatieve afbeelding via de tool `image_generation` |
| **Spraakquiz** | `mistral-large-2512` + Voxtral TTS + STT | TTS-vragen → STT-antwoord → AI-controle |

### AI-tutor via chat

Een conversatietutor met volledige toegang tot de lesdocumenten:

- Gebruikt `mistral-large-2512`
- **Tool-aanroepen**: kan tijdens het gesprek samenvattingen, flashcards, quizzen of invuloefeningen genereren
- Geschiedenis van 50 berichten per cursus
- Moderatie indien ingeschakeld voor het profiel: het bericht wordt gecontroleerd en gemarkeerde bronnen, bronnen waarvan de controle is mislukt en nog niet gecontroleerde bronnen worden uitgesloten van de context en de tools (de controle van mislukte of nog niet gecontroleerde bronnen wordt eerst opnieuw gestart, maximaal 5 s)

### Automatische router

De router gebruikt `mistral-small-latest` om de inhoud van de bronnen te analyseren en de meest relevante generatoren uit de 8 beschikbare voor te stellen. De interface toont de voortgang in realtime: eerst een analysefase, daarna de afzonderlijke generaties die geannuleerd kunnen worden.

Auto draait op de server: het gaat door als de pagina wordt herladen, als je een andere cursus opent of als je van profiel wisselt, en er draait maximaal één Auto tegelijk per cursus (een tweede tabblad sluit aan bij het lopende proces). De server start maximaal 3 generaties tegelijk per Mistral-sleutel. Elke voltooide generatie krijgt een eigen melding, waarna één keer een eindoverzicht wordt getoond; als dit eindigt terwijl een andere cursus wordt weergegeven, noemt de melding de betreffende cursus. Een afzonderlijk geannuleerde generatie telt in het overzicht niet als mislukt. "Alles annuleren" stopt de volledige batch van de cursus, met één melding. Als de server opnieuw opstart tijdens een Auto-sessie, wordt deze gemarkeerd als onderbroken, met een knop "Hervatten" die alleen de niet-voltooide generaties opnieuw start zonder de analyse opnieuw uit te voeren.

Er draaien maximaal 3 lange generaties die vanuit het tabblad zijn gestart tegelijk (generaties die één voor één zijn gestart, herhalingssamenvattingen): volgende generaties wachten op hun beurt en een cursus opent zonder te wachten tot lopende generaties klaar zijn.

### Adaptief leren

- **Quizstatistieken**: bijhouden van pogingen en nauwkeurigheid per vraag
- **Quizherhaling**: genereert 5-10 nieuwe vragen gericht op zwakke concepten, op basis van de bronnen van de oorspronkelijke quiz (de moderatiecontrole geldt voor diezelfde bronnen)
- **Opdrachtdetectie**: detecteert leerinstructies ("Ik ken mijn les als ik weet...") en geeft deze prioriteit in de compatibele tekstgeneratoren (samenvatting, flashcards, quiz, invuloefeningen). Wanneer moderatie actief is, wacht de detectie op de controle van de bronnen en leest alleen de als veilig beoordeelde bronnen; de opdracht bewaart de lijst van haar oorspronkelijke bronnen: als een daarvan wordt gemarkeerd, wordt de opdracht niet weergegeven en niet toegepast, en als een daarvan wordt verwijderd, wordt de opdracht gewist. De kosten ervan worden meegerekend

### Beveiliging & ouderlijk toezicht

- **4 leeftijdsgroepen**: kind (≤10 jaar), tiener (11-15), student (16-25), volwassene (26+)
- **Inhoudsmoderatie**: `mistral-moderation-2603` (Mistral Moderation 2) met 11 beschikbare categorieën, waarvan 6 standaard geblokkeerd voor nieuwe kind-/tienerprofielen (`sexual`, `hate_and_discrimination`, `violence_and_threats`, `criminal`, `selfharm`, `jailbreaking`; `criminal` toegevoegd na een meting op 50 lessen, inclusief geschiedenis, zonder enige vals-positieve melding). Categorieën zijn per profiel aanpasbaar in de instellingen; Moderation 2 heeft de oude categorie «gevaarlijke inhoud» opgesplitst in `dangerous` + `criminal` (bestaande profielen worden automatisch gemigreerd en de geblokkeerde categorieën zijn ook van toepassing op reeds geïmporteerde bronnen). Veiligheid als standaard: als het antwoord van het model het controleren van een geblokkeerde categorie niet toelaat, wordt de inhoud geweigerd («Moderatie niet beschikbaar»); wanneer moderatie actief is, sluiten zowel de generatie als de chat gemelde bronnen, bronnen waarvan de controle is mislukt en bronnen die nog worden gecontroleerd uit. Een bron die nog nooit is gecontroleerd (geïmporteerd toen moderatie was uitgeschakeld, of een oud project dat aan een profiel is gekoppeld) wordt vóór gebruik gecontroleerd. Een moderatie die door een herstart wordt onderbroken, wordt bij het opstarten hervat als de serversleutel dit toelaat; anders wordt deze, net als een mislukte moderatie, hervat bij het openen van het project of bij de volgende generatie. Een knop «Opnieuw controleren» start de controle op aanvraag opnieuw. Wanneer moderatie actief is, blijft de inhoud van een bron (voorbeeldweergave, tekst, origineel document) voor het kind verborgen zolang deze niet veilig is bevonden; een ouder kan deze met zijn pincode voor een eenmalige inzage weergeven. Het gesproken antwoord van de spraakquiz wordt gemodereerd voordat het wordt gecontroleerd. Gedateerde ID vastgepind in `helpers/moderation-model.ts`: de verouderde alias `-latest` wordt niet meer door de API vermeld.
- **Ouderlijke pincode**: SHA-256-hash, vereist voor profielen jonger dan 15 jaar; maximaal 10 foute codes per kwartier en per IP-adres (429 `rate_limited`). Voorzie voor een productieomgeving een trage hash met salt (Argon2id, bcrypt).
- **Servergegevens**: `/output` publiceert alleen de projectmedia (audio, afbeeldingen, geïmporteerde bestanden); `profiles.json`, `config.json`, `projects.json` en de `project.json` worden nooit geserveerd
- **Chatbeperkingen**: AI-chat standaard uitgeschakeld voor jongeren onder de 16 jaar, inschakelbaar door ouders

### Multiprofielsysteem

- Meerdere profielen met naam, leeftijd, avatar, taalvoorkeuren
- **Stemmen per profiel** (`Profile.mistralVoices?: { host?, guest? }` — elke rol is optioneel) — elk kind kan zijn eigen stemmenpaar voor podcasts/spraakquizzen hebben
- **Thema per profiel** (`Profile.theme: 'dark' | 'light'`) — schakelt automatisch om bij het wisselen van profiel, opgeslagen aan de backendzijde
- Projecten gekoppeld aan profielen via `profileId`; een oud project zonder profiel wordt gekoppeld aan het eerste profiel dat het opent en vervolgens gemodereerd volgens dat profiel
- Cascadeverwijdering: het verwijderen van een profiel verwijdert al zijn projecten

### API-kostenregistratie

Elke factureerbare Mistral-aanroep (chat, OCR, STT, TTS, agents), inclusief instructiedetectie en gesproken antwoorden van de spraakquiz, is geïnstrumenteerd om de gebruiker een **transparante** €-schatting te bieden. Moderatie is gratis en wordt niet meegeteld. De toolkosten van de agents zijn inbegrepen: 0,03 $ per zoekopdracht op het web en 0,10 $ per gegenereerde afbeelding (Mistral-tarieven), plus de door deze tools gegenereerde tokens, die in de schatting worden meegenomen tegen het invoertarief van het agentmodel.

- **Bron van waarheid**: `helpers/pricing.ts` — `MODEL_PRICING` per modelprefix (bijv.: `mistral-large` → input 0,5 €/M tokens, output 1,5 €/M tokens), `PRICING_SOURCES` met URL's van de Mistral-documentatie voor periodiek opnieuw scrapen
- **Ondersteunde eenheden**: `tokens`, `characters` (TTS), `pages` (OCR), `audio-seconds` (STT) — conversie aangestuurd door `helpers/cost-calc.ts`
- **Instrumentatieketen**: `helpers/tracked-client.ts` (omhult de Mistral-client) → `helpers/usage-context.ts` (AsyncLocalStorage) → `helpers/cost-calc.ts` → `helpers/cost-persist.ts` → `helpers/cost-middleware.ts` (injectie in het HTTP-antwoord)
- **UI**: kostenbadge per generatie (`src/partials/cost-badge-gen.html`), per bron (`cost-badge-src.html`), cumulatief totaal in het dashboard (`Project.totalCost`)
- **Endpoints**: de antwoorden `/generate/*` en `/sources/*` verrijken het geretourneerde object (`Generation` / `Source`) met `estimatedCost`, `usage` en `costBreakdown`. `POST /generate/route` voegt een veld `costDelta: number` toe voor alleen de routeringskosten; `POST /detect-consigne` (`{consigne, costDelta}`) en de controle van een gesproken antwoord sturen ook hun `costDelta` terug. `GET /projects/:pid` retourneert het project verrijkt met `totalCost` (som berekend vanuit `costLog[]`) + de volledige geschiedenis

### TTS (Mistral Voxtral) & aangepaste stemmen

- **Mistral Voxtral TTS**: standaard **Voxtral TTS** (`voxtral-mini-tts-2603`), met **Voxtral TTS 3** (`voxtral-mini-tts-3-0`) en **Voxtral TTS 3.1** (`voxtral-mini-tts-3-1`), Mistral-previews met native stemmen in meer talen, als optie in de Instellingen; 100% Mistral-spraak­synthese, geen extra sleutel nodig. Alleen de stemmen die het gekozen model accepteert worden aangeboden: Voxtral TTS weigert stemmen die met Voxtral 3 zijn toegevoegd
- **Aangepaste stemmen**: ouders kunnen hun eigen stemmen aanmaken via de Mistral Voices API (op basis van een audiofragment) en ze toewijzen aan de rollen gastheer/gast — de podcasts en spraakquizzen worden dan voorgelezen met de stem van een ouder, wat de ervaring voor het kind nog meeslepender maakt
- Twee configureerbare stemrollen: **gastheer** (hoofdverteller) en **gast** (tweede stem van de podcast)
- Volledige catalogus van Mistral-stemmen beschikbaar in de instellingen, filterbaar op taal
- Een voorleessessie (samenvatting, podcast, dicteewoord) pauzeert wanneer je de weergave verlaat en hervat waar deze gebleven was
- De audio voor het hardop voorlezen van de flashcards wordt bij het eerste beluisteren aangemaakt en daarna in hun generatie bewaard: deze wordt bij terugkeer niet opnieuw aangemaakt of gefactureerd
- Bronmarkeringen (`[Source N]`) worden niet hardop voorgelezen

### Internationalisatie

- Interface beschikbaar in 9 talen: fr, en, es, pt, it, nl, de, hi, ar
- AI-prompts ondersteunen 15 talen (fr, en, es, de, it, pt, nl, ja, zh, ko, ar, hi, pl, ro, sv)
- Taal per profiel configureerbaar

---

## Technische stack

| Laag | Technologie | Rol |
|---|---|---|
| **Runtime** | Node.js + TypeScript 6.x | Server en typeveiligheid |
| **Backend** | Express 5.x | REST API |
| **Ontwikkelserver** | Vite 8.x (Rolldown) + tsx | HMR, Handlebars-partials, proxy |
| **Frontend** | HTML + TailwindCSS 4.x + Alpine.js 3.x | Reactieve interface, TypeScript gecompileerd door Vite |
| **Templating** | vite-plugin-handlebars | HTML-compositie via partials |
| **AI** | Mistral AI SDK | Chat, OCR, STT, TTS, Agents, Moderatie |
| **TTS** | Mistral Voxtral TTS | `voxtral-mini-tts-2603` (Voxtral TTS 3 en 3.1 optioneel), geïntegreerde spraaksynthese |
| **Pictogrammen** | Lucide 1.x | SVG-pictogrambibliotheek |
| **Webscraping** | Readability + linkedom | Extractie van de hoofdinhoud van webpagina's (Firefox Reader View-technologie) |
| **Headless browser** | Lightpanda | Ultralichte headless browser (Zig + V8) voor JS/SPA-pagina's — fallback voor scraping |
| **Markdown** | Marked | Markdown-weergave in de chat |
| **Bestandsupload** | Multer 2.x | Verwerking van multipart-formulieren |
| **Audio** | ffmpeg-static | Samenvoegen van audiosegmenten |
| **Tests** | Vitest | Unit-tests — dekking gemeten door SonarCloud |
| **Persistentie** | JSON-bestanden | Opslag zonder afhankelijkheden |

---

## Modelreferentie

| Model | Gebruik | Waarom |
|---|---|---|
| `mistral-large-2512` (Large 3, standaard vastgepind) | Samenvatting, Flashcards, Podcast, Quiz, Invuloefeningen, Chat, Controle spraakquiz, Image Agent, Web Search Agent, Instructiedetectie | Beste meertaligheid + opvolgen van instructies; vastgepind omdat de alias `mistral-large-latest` sinds november 2026 Large 4 bedient, wat te traag is voor onze generaties (uitfasering van Large 3 aangekondigd voor 30/04/2027) |
| `mistral-5-0-flash` / `mistral-5-0-nano` (Mistral 5 Flash en Nano, optie, preview) | Alle generaties en de chat, naar keuze in Instellingen | Goedkoper ($0,21 / $0,60 en $0,105 / $0,30 per M tokens); redeneren staat altijd aan en wordt gefactureerd als uitvoer; Mistral-preview, zonder mogelijkheid om gegevensverzameling te weigeren |
| `mistral-ocr-4-1` (OCR 4.1, standaard) | Document-OCR | Gedrukte tekst, tabellen, handschrift ($4 / 1000 pagina's) |
| `mistral-ocr-2512` (OCR 3, optie) | Document-OCR | Selecteerbaar in Instellingen, goedkoper ($2 / 1000 pagina's), leest handschrift beter |
| `voxtral-mini-2602` (Voxtral Mini Transcribe 2, standaard) | Spraakherkenning (STT) | Spraakinvoer en gesproken antwoorden van de spraakquiz ($0,003 / min) |
| `voxtral-mini-transcribe-3-0` / `voxtral-small-transcribe-3-0` (Transcribe 3, optie, preview) | Spraakherkenning (STT) | Selecteerbaar in Instellingen ($0,0035 / min en $0,004 / min) |
| `voxtral-small-transcribe-3-1` (Small Transcribe 3.1, optie, preview) | Spraakherkenning (STT) | Selecteerbaar in Instellingen ($0,004 / min) |
| `voxtral-mini-tts-2603` (Voxtral TTS, standaard) | Spraaksynthese (TTS) | Podcasts, spraakquiz, dictee, hardop voorlezen ($16 / M tekens) |
| `voxtral-mini-tts-3-0` / `voxtral-mini-tts-3-1` (Voxtral TTS 3 en 3.1, optie, preview) | Spraaksynthese (TTS) | Selecteerbaar in Instellingen, native stemmen in meer talen ($13 / M tekens) |
| `mistral-moderation-2603` | Inhoudsmoderatie | 6 geblokkeerde categorieën voor kind/tiener (waaronder `jailbreaking`) |
| `mistral-small-latest` | Automatische router | Snelle inhoudsanalyse voor routeringsbeslissingen |

Op een telefoon tonen de Instellingen onder elke keuzelijst de volledige omschrijving van het gekozen model (prijs, «Aanbevolen» of «Preview»), die in het gesloten menu werd afgekapt.

---

## Snelstart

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

> **Opmerking**: Mistral Voxtral TTS is de enige TTS-provider — geen extra sleutel nodig naast `MISTRAL_API_KEY`.

> **Door de gebruiker ingevoerde API-sleutel**: `MISTRAL_API_KEY` is voortaan **optioneel**. Als deze ontbreekt, start de app toch op en nodigt elke gebruiker uit om **zijn eigen Mistral-sleutel** in de interface in te voeren. De sleutel wordt **opgeslagen in de browser** (versleuteld via Web Crypto + IndexedDB in een beveiligde context) en per verzoek meegestuurd — **nooit opgeslagen op de server**. Voorrang: profielsleutel > algemene browsersleutel > `MISTRAL_API_KEY` (env). Het instellen van `EUREKAI_REQUIRE_USER_KEY=true` dwingt elke gebruiker om zijn eigen sleutel aan te leveren (de env-sleutel wordt dan alleen nog voor vooraf laden gebruikt).

> **Lokale HTTPS (tablet/LAN)**: `localhost` is al een beveiligde context. Voor toegang via LAN (tablet) genereer je een lokaal certificaat en schakel je HTTPS in: de browser kan de opgeslagen sleutel dan versleutelen, en de sleutel wordt tijdens het transport versleuteld:
> ```bash
> ./scripts/gen-cert.sh 192.168.1.42   # mkcert si dispo, sinon openssl self-signed
> export HTTPS_KEY=certs/key.pem HTTPS_CERT=certs/cert.pem
> npm run dev                          # Express + Vite en HTTPS
> ```

### Omgevingsvariabelen

| Variabele | Vereist | Standaard | Rol |
|---|---|---|---|
| `MISTRAL_API_KEY` | optioneel | — | Mistral API-sleutel (chat, OCR, STT, Voxtral TTS, agents, moderatie). Indien afwezig voert de gebruiker zijn sleutel in de app in (opgeslagen in de browser, nooit op de server) |
| `EUREKAI_REQUIRE_USER_KEY` | optioneel | `false` | `true` → schakelt de fallback naar `MISTRAL_API_KEY` uit voor AI-verzoeken (elke gebruiker MOET zijn eigen sleutel aanleveren). Nuttig op een openbaar toegankelijke instantie |
| `HTTPS_KEY` / `HTTPS_CERT` | optioneel | — | Paden naar TLS-sleutel/-certificaat (zie `scripts/gen-cert.sh`) → Express en Vite serveren via HTTPS (beveiligde context voor LAN/tablet) |
| `PORT` | optioneel | `3000` | HTTP-poort van de Express-backend |
| `NODE_ENV` | optioneel | `development` | Indien `production` → Express serveert de frontend vanuit `dist/` (anders `public/`) |
| `SONAR_TOKEN` | optioneel CI | — | Alleen gebruikt door de GitHub Actions SonarCloud-workflow |

### Tests, codekwaliteit en bijdragen

```bash
npm test                # vitest (déclenche pretest : typecheck + lint:complexity + lint:ci + lint:deadcode)
npm run test:coverage   # couverture vitest
npm run lint            # ESLint + typescript-eslint + sonarjs
npm run lint:fix        # auto-fix
npm run format          # prettier
npm run security        # Opengrep (SAST local) — bloque sur finding ERROR
```

**Git-hooks (Husky)**: `pre-commit` voert achtereenvolgens `scripts/pre-commit-fast.sh` (conflicten, grote bestanden, shellcheck), `lint-staged` en daarna `npm test` uit; `pre-push` voert eerst een blokkerende controle `npm audit` uit (blokkeert zodra een afhankelijkheid, ook transitief, een kwetsbaarheid van niveau `critical` heeft, zie `scripts/audit-verdict.mjs`) en daarna `npm run security`. Elke hook blokkeert de commit/push zodra een van de stappen mislukt.

**Externe tools (optioneel om de applicatie te starten, onmisbaar voor `pretest` en `npm run security`)**:

```bash
# Lizard (Python) pour lint:complexity (CCN > 8 sur l'allowlist)
pipx install lizard          # ou : pipx run lizard

# Opengrep (binaire standalone ~40 Mo) pour npm run security
./scripts/install-opengrep.sh   # installe dans ~/.local/bin/
```

Zonder deze tools mislukt `npm test` bij `pretest` (lizard ontbreekt) en mislukt `npm run security` (opengrep ontbreekt). De husky-hooks blokkeren dan de commit/push.

---

## Implementatie met container

De image wordt gepubliceerd op **GitHub Container Registry**:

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

> **`:U`**: rootless Podman-vlag die automatisch de machtigingen van het volume aanpast.

```bash
# Build local
podman build -t eurekai -f Containerfile .

# Publier sur ghcr.io (mainteneurs)
./scripts/publish-ghcr.sh
```

---

## Projectstructuur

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

> **Voor AI-agents die bijdragen aan de code**: raadpleeg [`CLAUDE.md`](CLAUDE.md) (overkoepelende regels, index) en de gedetailleerde regels in [`.claude/rules/`](.claude/rules/), die op aanvraag worden geladen op basis van de gelezen of gewijzigde bestanden, voor de gedetailleerde architectuurcontext, de verplichte regels (foutcodes, cost tracking, en prompts zonder metawoorden — dat wil zeggen zonder kwalificaties van het document zoals het type ervan, omdat het model die woorden in zijn uitvoer zou overnemen) en de bekende valkuilen (Lizard CCN, Opengrep, Codacy/Semgrep-migratie).

---

## API-referentie

### Config
| Methode | Endpoint | Beschrijving |
|---|---|---|
| `GET` | `/api/config` | Huidige configuratie |
| `PUT` | `/api/config` | Configuratie wijzigen (modellen, stemmen, TTS-model) |
| `GET` | `/api/config/status` | Status van de API's: `mistral` (Mistral-sleutel ingesteld), `ttsAvailable` (alias van `mistral`, Mistral Voxtral is de enige TTS-provider) |
| `POST` | `/api/config/reset` | Standaardconfiguratie herstellen |
| `GET` | `/api/config/voices` | Mistral TTS-stemmen weergeven (optioneel `?lang=fr`) |
| `GET` | `/api/moderation-categories` | Beschikbare moderatiecategorieën + standaardwaarden per leeftijd |
| `POST` | `/api/providers/mistral/validate` | Een door de gebruiker ingevoerde Mistral-sleutel valideren — altijd 200 `{status}` (`ok`/`invalid`/`quota`/`network`/`missing`), geen env-fallback |

### Profielen
| Methode | Endpoint | Beschrijving |
|---|---|---|
| `GET` | `/api/profiles` | Alle profielen weergeven |
| `POST` | `/api/profiles` | Een profiel aanmaken |
| `PUT` | `/api/profiles/:id` | Een profiel bewerken (pincode vereist voor < 15 jaar; 10 foute pincodes / 15 min → 429 `rate_limited`) |
| `DELETE` | `/api/profiles/:id` | Een profiel verwijderen + cascade projecten `{pin?}` → `{ok, deletedProjects}` |

### Projecten
| Methode | Endpoint | Beschrijving |
|---|---|---|
| `GET` | `/api/projects` | Projecten weergeven (`?profileId=` optioneel) |
| `POST` | `/api/projects` | Een project aanmaken `{name, profileId}` |
| `GET` | `/api/projects/:pid` | Projectdetails; `?profileId=` koppelt een project zonder profiel aan het profiel dat het opent |
| `PUT` | `/api/projects/:pid` | Hernoemen `{name}` |
| `DELETE` | `/api/projects/:pid` | Het project verwijderen |
| `GET` | `/api/projects/:pid/events` | Realtime SSE-stream (`event: generation`) van generatie-overgangen (`completed`/`failed`/`cancelled`) + keep-alive heartbeat |

### Bronnen
| Methode | Endpoint | Beschrijving |
|---|---|---|
| `POST` | `/api/projects/:pid/sources/upload` | Multipart-bestandsimport (OCR voor JPG/PNG/PDF, direct uitlezen voor TXT/MD) |
| `POST` | `/api/projects/:pid/sources/text` | Vrije tekst `{text}` |
| `POST` | `/api/projects/:pid/sources/voice` | Spraak-STT (multipart-audio) |
| `POST` | `/api/projects/:pid/sources/websearch` | URL-scraping of webzoekopdracht `{query}` — retourneert een array van bronnen; 422 `url_blocked` als alle adressen worden geweigerd (intern netwerk), 502 `all_sources_failed` als er geen enkele bron kon worden aangemaakt |
| `POST` | `/api/projects/:pid/sources/moderate` | Wachtende of mislukte moderaties hervatten `{sourceIds?}` (maximaal 10 per aanroep, wachttijd ≤ 10 s) → `{sources: [{id, moderation}]}` |
| `DELETE` | `/api/projects/:pid/sources/:sid` | Een bron, het bijbehorende geïmporteerde bestand en de afhankelijke instructie verwijderen → `{ok, consigne}` |
| `POST` | `/api/projects/:pid/moderate` | Modereren `{text}` |
| `POST` | `/api/projects/:pid/detect-consigne` | Herzieningsinstructies detecteren (alleen geverifieerde bronnen) → `{consigne, costDelta}` |

### Generatie
| Methode | Endpoint | Beschrijving |
|---|---|---|
| `POST` | `/api/projects/:pid/generate/summary` | Herhalingsfiche |
| `POST` | `/api/projects/:pid/generate/flashcards` | Flashcards |
| `POST` | `/api/projects/:pid/generate/quiz` | Meerkeuzequiz (4 keuzes, slechts één juist antwoord) |
| `POST` | `/api/projects/:pid/generate/fill-blank` | Invulteksten |
| `POST` | `/api/projects/:pid/generate/dictation` | Dictee (woorden + voorbeeldzinnen + regels, 1 TTS-audio per woord; ook voorgesteld door de auto-router) |
| `POST` | `/api/projects/:pid/generate/podcast` | Podcast |
| `POST` | `/api/projects/:pid/generate/image` | Illustratie |
| `POST` | `/api/projects/:pid/generate/quiz-vocal` | Spraakquiz |
| `POST` | `/api/projects/:pid/generate/quiz-review` | Adaptieve herhaling `{generationId, weakQuestions}` |
| `POST` | `/api/projects/:pid/generate/remediation-summary` | Opfrisfiche gericht op de fout beantwoorde vragen van een quiz `{generationId, weakQuestions}` — parallel aangeroepen met `quiz-review` via de remedieringsknop in de quizweergave |
| `POST` | `/api/projects/:pid/generate/route` | Routeringsanalyse (plan van uit te voeren generators) — retourneert `{plan, costDelta}` (alleen de kosten van de routering) |
| `POST` | `/api/projects/:pid/generate/auto/start` | Een server-side Auto-batch starten `{runId, …}`: directe 202-respons, daarna analyse en stappen op de achtergrond, maximaal 3 stappen tegelijk per Mistral-sleutel; de batch loopt door als de pagina wordt herladen. 409 `auto_busy` als er al een batch voor deze cursus draait |
| `POST` | `/api/projects/:pid/generate/auto/resume` | Een door een serverherstart onderbroken Auto-batch hervatten `{runId}`: de onderbroken stappen gaan verder met de sleutel van dit verzoek, zonder de analyse opnieuw uit te voeren (202-respons) |
| `GET` | `/api/projects/:pid/auto-runs/:runId` | Status van een Auto-batch: analyse, stappen en de uitkomst van elke stap |
| `POST` | `/api/projects/:pid/auto-runs/:runId/cancel` | Een volledige Auto-batch annuleren (een afzonderlijke stap wordt geannuleerd zoals een generatie) |

Alle generatieroutes accepteren `{sourceIds?, lang?, ageGroup?, count?, useConsigne?}`; een onbekende `ageGroup` of een `lang` die geen geldige taalcode is (verwacht: `fr`, `pt-BR`…) → 400 `invalid_input`, vóór elke AI-aanroep. `quiz-review` en `remediation-summary` vereisen bovendien `{generationId, weakQuestions}` en hebben betrekking op de bronnen van de oorspronkelijke quiz.

### CRUD Generaties
| Methode | Endpoint | Beschrijving |
|---|---|---|
| `POST` | `/api/projects/:pid/generations/:gid/quiz-attempt` | Quizantwoorden indienen `{answers}` |
| `POST` | `/api/projects/:pid/generations/:gid/fill-blank-attempt` | Antwoorden voor invulteksten indienen `{answers}` |
| `POST` | `/api/projects/:pid/generations/:gid/dictation-attempt` | Dictee-antwoorden indienen `{answers}` (strikte serverscore) |
| `POST` | `/api/projects/:pid/generations/:gid/vocal-answer` | Een gesproken antwoord controleren (audio + questionIndex); het gesproken antwoord wordt gemodereerd voordat het wordt gecontroleerd (weigering: 400 `quiz.answerBlocked`), kosten geretourneerd in `costDelta` |
| `POST` | `/api/projects/:pid/generations/:gid/read-aloud` | TTS-voorlezen (fiches/flashcards) |
| `POST` | `/api/projects/:pid/generations/:gid/cancel` | Een lopende generatie annuleren (enige manier om een pending-generatie te annuleren) |
| `PUT` | `/api/projects/:pid/generations/:gid` | Hernoemen `{title}` |
| `DELETE` | `/api/projects/:pid/generations/:gid` | De generatie en bijbehorende media (audio, afbeelding) verwijderen |

### Chat
| Methode | Endpoint | Beschrijving |
|---|---|---|
| `GET` | `/api/projects/:pid/chat` | Chatgeschiedenis ophalen |
| `POST` | `/api/projects/:pid/chat` | Een bericht verzenden `{message, lang, ageGroup, useConsigne?}` |
| `DELETE` | `/api/projects/:pid/chat` | Chatgeschiedenis wissen |

---

## Architectuurbeslissingen

| Beslissing | Onderbouwing |
|---|---|
| **Alpine.js in plaats van React/Vue** | Minimale voetafdruk, lichte reactiviteit met TypeScript gecompileerd door Vite. Perfect voor een hackathon waarbij snelheid telt. |
| **Persistentie in JSON-bestanden** | Geen afhankelijkheden, directe start. Geen database om te configureren — starten en meteen aan de slag. |
| **Vite + Handlebars** | Het beste van twee werelden: snelle HMR voor ontwikkeling, HTML-partials voor codeorganisatie, Tailwind JIT. |
| **Gecentraliseerde prompts** | Alle AI-prompts in `prompts.ts` — eenvoudig te itereren, testen en aan te passen per taal/leeftijdsgroep. |
| **Multi-generatiesysteem** | Elke generatie is een onafhankelijk object met een eigen ID — maakt meerdere fiches, quizzen, enz. per cursus mogelijk. |
| **Prompts aangepast aan de leeftijd** | 4 leeftijdsgroepen met verschillende woordenschat, complexiteit en toon — dezelfde inhoud onderwijst anders afhankelijk van de lerende. |
| **Functies op basis van Agents** | Het genereren van afbeeldingen en zoeken op het web maken gebruik van tijdelijke Mistral Agents — schone levenscyclus met automatische opschoning. |
| **Slimme URL-scraping** | Eén enkel veld accepteert door elkaar geplaatste URL's en trefwoorden — URL's worden gescraped via Readability (statische pagina's) met Lightpanda als fallback (JS/SPA-pagina's), trefwoorden activeren een Mistral web_search-agent. Elk resultaat maakt een onafhankelijke bron aan. |
| **100% Mistral TTS** | Mistral Voxtral TTS (geen extra sleutel nodig naast `MISTRAL_API_KEY`) — spraaksynthese geïntegreerd in de kostenketen en stemselectie per taal. |

---

## Credits & dankwoord

- **[Mistral AI](https://mistral.ai)** — AI-modellen (Large, OCR, Voxtral STT, Voxtral TTS, Moderation, Small) + Worldwide Hackathon
- **[Alpine.js](https://alpinejs.dev)** — Lichtgewicht reactief framework
- **[TailwindCSS](https://tailwindcss.com)** — Utility-first CSS-framework
- **[Vite](https://vitejs.dev)** — Frontend build-tool
- **[Lucide](https://lucide.dev)** — Icoonbibliotheek
- **[Marked](https://marked.js.org)** — Markdown-parser
- **[Readability](https://github.com/mozilla/readability)** — Extractie van webinhoud (Firefox Reader View-technologie)
- **[Lightpanda](https://lightpanda.io)** — Ultralichte headless browser voor het scrapen van JS/SPA-pagina's
- **[Luciole](https://luciole-vision.com)** — Lettertype ontworpen voor slechtziende lezers, © Laurent Bourcellier & Jonathan Perez, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (optie 'Leescomfort' in profielen)

Geïnitieerd tijdens de Mistral AI Worldwide Hackathon (maart 2026), volledig door AI ontwikkeld met [Claude Code](https://code.claude.com/), [Codex](https://openai.com/codex/) en [Gemini CLI](https://geminicli.com/).

---

## Auteur

**Julien LS** — [contact@jls42.org](mailto:contact@jls42.org)

## Licentie

[AGPL-3.0](LICENSE) — Copyright (C) 2026 Julien LS

**Artikel vertaald van fr naar nl met gemini-4-hydrogen-high.**
