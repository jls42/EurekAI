<p align="center">
  <img src="public/assets/logo.webp" alt="EurekAI-Logo" width="120" />
</p>

<h1 align="center">EurekAI</h1>

<p align="center">
  <strong>Verwandelt jeden Inhalt in ein interaktives Lernerlebnis — angetrieben von <a href="https://mistral.ai">Mistral AI</a>.</strong>
</p>

<p align="center">
  <a href="README-en.md">🇬🇧 English</a> · <a href="README-es.md">🇪🇸 Español</a> · <a href="README-pt.md">🇧🇷 Português</a> · <a href="README-de.md">🇩🇪 Deutsch</a> · <a href="README-it.md">🇮🇹 Italiano</a> · <a href="README-nl.md">🇳🇱 Nederlands</a> · <a href="README-ar.md">🇸🇦 العربية</a><br>
  <a href="README-hi.md">🇮🇳 हिन्दी</a> · <a href="README-zh.md">🇨🇳 中文</a> · <a href="README-ja.md">🇯🇵 日本語</a> · <a href="README-ko.md">🇰🇷 한국어</a> · <a href="README-pl.md">🇵🇱 Polski</a> · <a href="README-ro.md">🇷🇴 Română</a> · <a href="README-sv.md">🇸🇪 Svenska</a>
</p>

<p align="center">
  <a href="https://www.youtube.com/watch?v=_b1TQz2leoI"><img src="https://img.shields.io/badge/▶️_Voir_la_démo-YouTube-red?style=for-the-badge&logo=youtube" alt="YouTube-Demo"></a>
</p>

<h4 align="center">📊 Code-Qualität</h4>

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

## Die Geschichte — Warum EurekAI?

**EurekAI** entstand während des [Mistral AI Worldwide Hackathon](https://luma.com/mistralhack-online) ([offizielle Website](https://worldwide-hackathon.mistral.ai/)) (März 2026). Ich brauchte ein Thema — und die Idee kam aus etwas sehr Konkretem: Ich bereite regelmäßig Klassenarbeiten mit meiner Tochter vor und dachte mir, dass es möglich sein müsste, das mithilfe von KI spielerischer und interaktiver zu gestalten.

Das Ziel: **jede beliebige Eingabe** nehmen — ein Foto des Unterrichtsstoffs, einen kopierten und eingefügten Text, eine Sprachaufnahme, eine Websuche — und sie in **Lernzettel, Karteikarten, Quizze, Podcasts, Lückentexte, Illustrationen und mehr** verwandeln. Das Ganze wird von den Modellen von Mistral AI angetrieben, einem französischen Unternehmen, was EurekAI zu einer Lösung macht, die von Natur aus bestens für Schülerinnen und Schüler geeignet ist, die auf Französisch unterrichtet werden.

Der [erste Prototyp](https://github.com/jls42/worldwide-hackathon.mistral.ai) wurde während des Hackathons in 48 Stunden als auf Mistral-Diensten aufbauender Proof of Concept entwickelt — bereits funktionsfähig, aber noch eingeschränkt. Seitdem ist aus EurekAI ein echtes Projekt geworden: Lückentexte, Navigation durch die Übungen, Web-Scraping, konfigurierbare elterliche Moderation, gründliches Code-Review und vieles mehr. Der gesamte Code wird von KI generiert — hauptsächlich mit [Claude Code](https://code.claude.com/), mit einigen Beiträgen über [Codex](https://openai.com/codex/) und [Gemini CLI](https://geminicli.com/).

---

## Überblick

<p align="center">
  <img src="docs/screenshots/eurekai-tour.gif" alt="Geführte Tour durch EurekAI: Quellen, Lernzettel, Quiz, Karteikarten, Illustrationen" width="820" />
</p>

| | |
|---|---|
| ![Dashboard](docs/screenshots/dashboard.webp)<br>**Dashboard** — aktuelle Generierungen, geschätzte Kosten pro Karte und Projektsumme, Schaltfläche „Auto — Magie!“ | ![Quellen](docs/screenshots/sources.webp)<br>**Quellen** — Import von Foto/PDF/Text/Sprache/Web, Ein-Klick-Generierung, Erkennung von Lernvorgaben |

Jede importierte Quelle zeigt ihren [OCR-Konfidenzwert, ihre Moderation und ihre geschätzten Kosten](docs/screenshots/sources-list.webp) an.

### Die Komponenten in Aktion

| | |
|---|---|
| ![Lernzettel](docs/screenshots/notes.gif)<br>**Lernzettel** — Kernpunkte, Vokabular, Zitate mit Quellenangabe, Audiowiedergabe pro Abschnitt | ![Quiz](docs/screenshots/quiz.gif)<br>**Multiple-Choice-Quiz** — nur eine richtige Antwort pro Frage, sofortiges Feedback mit Erklärung, schrittweise Navigation |
| ![Karteikarten](docs/screenshots/flashcards.gif)<br>**Karteikarten** — Karte zum Umdrehen und anschließende Selbsteinschätzung „wusste ich / wusste ich nicht“ | ![Lückentexte](docs/screenshots/fillblank.gif)<br>**Lückentexte** — Hinweis auf Abruf, tolerante Überprüfung |
| ![Diktat](docs/screenshots/dictation.gif)<br>**Diktat** — per Audio diktiertes Wort, strenge Korrektur Buchstabe für Buchstabe | ![Sprach-Quiz](docs/screenshots/vocal-quiz.gif)<br>**Sprach-Quiz** — vorgelesene Frage, Antwort über das Mikrofon |
| ![Podcast](docs/screenshots/podcast.gif)<br>**Podcast** — Mini-Podcast mit 2 Stimmen, einsehbares Dialogskript | ![Illustrationen](docs/screenshots/illustrations.gif)<br>**Illustrationen** — von einem Agenten generierte Lernbilder |
| ![KI-Tutor](docs/screenshots/chat.gif)<br>**KI-Tutor** — auf den Kursdokumenten basierender Chat, erklärte Antworten, kann Quizze und Karteikarten generieren | |

### Erste Schritte

| | |
|---|---|
| ![Profilauswahl](docs/screenshots/login.gif)<br>**Profilauswahl** — jedes Kind hat seinen eigenen Bereich, seinen Avatar und seine Sprache | ![Profilerstellung](docs/screenshots/profile-create.gif)<br>**Profilerstellung** — Alter, Avatar, Eltern-PIN für unter 15-Jährige |
| ![Kurserstellung](docs/screenshots/course.gif)<br>**Kurserstellung** — ein Projekt pro Unterrichtseinheit, bereit zur Aufnahme von Quellen | ![Einstellungen](docs/screenshots/settings.gif)<br>**Einstellungen** — API-Status, Auswahl der KI-Modelle mit angezeigten Preisen |

---

## Funktionen

| | Funktion | Beschreibung |
|---|---|---|
| 📷 | **Dateiimport** | Importieren Sie Ihre Unterrichtsmaterialien — Foto, PDF (über Mistral OCR mit gemitteltem Konfidenzwert, Stufen `high`/`medium`/`low`) oder Textdatei (TXT, MD). Upload-Sitzungen mit Wiederholungsversuch pro Datei und individuellem Fortschritt |
| 📝 | **Texteingabe** | Geben Sie beliebigen Text direkt ein oder fügen Sie ihn ein |
| 🎤 | **Spracheingabe** | Nehmen Sie sich selbst auf — Voxtral STT transkribiert Ihre Stimme |
| 🌐 | **Web / URL** | Fügen Sie eine URL ein (direktes Scraping über Readability + Lightpanda) oder geben Sie eine Suchanfrage ein (Mistral-Agent web_search) |
| 📄 | **Lernzettel** | Strukturierte Notizen mit Kernpunkten, Vokabular, Zitaten, Anekdoten |
| 🃏 | **Karteikarten** | Interaktive Frage-Antwort-Karten, Audiowiedergabe im Dialogformat |
| ❓ | **Multiple-Choice-Quiz** | Fragen mit 4 Antwortmöglichkeiten, davon nur eine richtige Antwort, mit adaptiver Fehlerwiederholung (konfigurierbare Anzahl) |
| ✏️ | **Lückentexte** | Ausfüllübungen mit Hinweisen und toleranter Überprüfung |
| 🔤 | **Diktat** | Per Audio diktierte Wörter (Voxtral TTS) aus einer importierten Liste, Tastatureingabe, strenge Korrektur Buchstabe für Buchstabe mit erklärter Rechtschreibregel |
| 🎙️ | **Podcast** | Audio-Mini-Podcast mit 2 Stimmen — Standardstimmen von Mistral oder personalisierte Stimmen (Eltern!) |
| 🖼️ | **Illustrationen** | Von einem Mistral-Agenten generierte Lernbilder |
| 🗣️ | **Sprach-Quiz** | Vorgelesene Fragen (eigene Stimme möglich), mündliche Antwort, KI-Überprüfung |
| 💬 | **KI-Tutor** | Kontextbezogener Chat mit Ihren Kursdokumenten, mit Tool-Aufrufen |
| 🧠 | **Automatischer Router** | Ein auf `mistral-small-latest` basierender Router analysiert den Inhalt und schlägt eine Kombination von Generatoren aus den 8 verfügbaren Typen vor |
| 🔁 | **Kontinuität zwischen den Kursen** | Importe, automatische Generierungen, Mikrofonaufnahmen, Chat, Websuche und Vorlesefunktion laufen für ihren jeweiligen Kurs weiter, wenn man einen anderen öffnet; eine Benachrichtigung nennt den Kurs, wenn ein Vorgang im Hintergrund abgeschlossen wird |
| 🔒 | **Kindersicherung** | Pro Profil konfigurierbare Moderation (anpassbare Kategorien), Eltern-PIN, Chat-Einschränkungen |
| 🌍 | **Mehrsprachig** | Benutzeroberfläche in 9 Sprachen verfügbar; KI-Generierung über Prompts in 15 Sprachen steuerbar |
| 🔊 | **Vorlesefunktion** | Hören Sie sich Lernzettel und Karteikarten (Frage/Antwort-Dialog) über Mistral Voxtral TTS an |
| 💶 | **Verfolgung der API-Kosten** | Transparente Schätzung der Kosten in € für jede Generierung und Quelle (Tokens / Zeichen / Seiten / Audiosekunden). Badge pro Karte + Projektsumme, sichtbar im Dashboard |
| 🎨 | **Design pro Profil** | Jedes Profil wählt sein Design `dark` oder `light` — wird mit dem Profil gespeichert und bei jedem Profilwechsel wieder angewendet |

---

## Architekturübersicht

<p align="center">
  <img src="public/assets/architecture-overview.webp" alt="Architekturübersicht" width="800" />
</p>

---

## Übersicht der Modellnutzung

<p align="center">
  <img src="public/assets/model-map.webp" alt="Zuordnung von KI-Modellen zu Aufgaben" width="800" />
</p>

---

## Nutzerpfad

<p align="center">
  <img src="public/assets/user-journey.webp" alt="Lernreise der Schülerinnen und Schüler" width="800" />
</p>

---

## Detaillierte Funktionsübersicht

### Multimodale Eingabe

EurekAI akzeptiert 4 Arten von Quellen, die je nach Profil moderiert werden (Moderation ist für Kinder- und Jugendprofile standardmäßig aktiviert):

- **Dateiimport** — JPG-, PNG- oder PDF-Dateien, verarbeitet mit Mistral OCR — **OCR 4.1** (`mistral-ocr-4-1`) als Standard, **OCR 3** (`mistral-ocr-2512`) optional in den Einstellungen (günstiger, ~½ der Kosten; liest Handschrift besser) — für gedruckten Text, Tabellen und Handschrift; oder direkt importierte Textdateien (TXT, MD). Multi-Datei-Uploads nutzen ein System von **Upload-Sitzungen**: individueller Fortschritt pro Datei, Wiederholungsversuch für fehlgeschlagene Dateien ohne erneutes Hochladen der übrigen, Schließen der Sitzung nach Abschluss. Die OCR liefert einen gemittelten **Konfidenzwert** (`average`, begrenzt auf `[0,1]`, berechnet aus den von Mistral zurückgegebenen `averagePageConfidenceScore`), der in der Benutzeroberfläche als Stufen-Badge `high` / `medium` / `low` (Schwellenwerte ~0,9 / ~0,7) angezeigt wird — warnt bei schlechter Scanqualität, ohne zu blockieren. Die für die OCR an Mistral gesendete Kopie des Dokuments wird unmittelbar nach Abschluss der Verarbeitung gelöscht, auch im Fehlerfall.
- **Freitext** — Geben Sie beliebigen Inhalt ein oder fügen Sie ihn ein. Wird vor der Speicherung moderiert, wenn die Moderation aktiv ist.
- **Spracheingabe** — Nehmen Sie Audio im Browser auf. Transkribiert durch **Voxtral Mini Transcribe 2** (`voxtral-mini-2602`) als Standard; **Voxtral Mini Transcribe 3**, **Voxtral Small Transcribe 3** und **Voxtral Small Transcribe 3.1** (Mistral-Vorabversionen) optional in den Einstellungen. Die Sprache der Benutzeroberfläche wird an das Modell übergeben (`language`), um die Erkennung zu optimieren.
- **Web / URL** — Fügen Sie eine oder mehrere URLs ein, um den Inhalt direkt zu scrapen (Readability + Lightpanda für JS-Seiten), oder geben Sie Schlüsselwörter für eine Websuche über den Mistral-Agenten ein. Das einzelne Eingabefeld akzeptiert beides — URLs und Schlüsselwörter werden automatisch getrennt, jedes Ergebnis erstellt eine eigenständige Quelle.

### Generierung von KI-Inhalten

Acht Arten von generiertem Lernmaterial:

| Generator | Modell | Ausgabe |
|---|---|---|
| **Lernzettel** | `mistral-large-2512` | Titel, Zusammenfassung, Kernpunkte, Vokabular, Zitate, Anekdote |
| **Karteikarten** | `mistral-large-2512` | Frage-Antwort-Karten mit Quellenverweisen (konfigurierbare Anzahl) |
| **Multiple-Choice-Quiz** | `mistral-large-2512` | Fragen mit 4 Antwortmöglichkeiten, davon nur eine richtige Antwort, Erklärungen, adaptive Wiederholung (konfigurierbare Anzahl) |
| **Lückentexte** | `mistral-large-2512` | Sätze zum Vervollständigen mit Hinweisen, tolerante Überprüfung (Levenshtein) |
| **Diktat** | `mistral-large-2512` + Voxtral TTS | Per Audio diktierte Schlüsselwörter (1 MP3/Wort) → Tastatureingabe → strenge Korrektur (ein vergessener Akzent zählt als Fehler) mit erklärter Regel |
| **Podcast** | `mistral-large-2512` + Voxtral TTS | Skript für 2 Stimmen → MP3-Audio |
| **Illustration** | Agent `mistral-large-2512` | Lernbild über das Tool `image_generation` |
| **Sprach-Quiz** | `mistral-large-2512` + Voxtral TTS + STT | TTS-Fragen → STT-Antwort → KI-Überprüfung |

### KI-Tutor per Chat

Ein Konversationstutor mit vollem Zugriff auf die Kursdokumente:

- Verwendet `mistral-large-2512`
- **Tool-Aufrufe**: kann während des Gesprächs Lernzettel, Karteikarten, Quizze oder Lückentexte generieren
- Verlauf von 50 Nachrichten pro Kurs
- Moderation, sofern für das Profil aktiviert: Die Nachricht wird überprüft, und gemeldete Quellen, Quellen mit fehlgeschlagener Überprüfung sowie noch nicht überprüfte Quellen werden aus dem Kontext und den Tools ausgeschlossen (die Überprüfung fehlgeschlagener oder noch nicht überprüfter Quellen wird zunächst erneut gestartet, maximal 5 s)

### Automatischer Router

Der Router verwendet `mistral-small-latest`, um den Inhalt der Quellen zu analysieren und die passendsten Generatoren aus den 8 verfügbaren vorzuschlagen. Die Benutzeroberfläche zeigt den Fortschritt in Echtzeit an: zunächst eine Analysephase, danach die einzelnen Generierungen mit der Möglichkeit zum Abbruch.

Der Auto-Modus läuft auf dem Server: Er läuft weiter, wenn die Seite neu geladen wird, wenn man einen anderen Kurs öffnet oder das Profil wechselt, und pro Kurs läuft jeweils nur ein Auto-Vorgang gleichzeitig (ein zweiter Tab schließt sich dem laufenden an). Der Server startet maximal 3 Generierungen gleichzeitig pro Mistral-Schlüssel. Jede abgeschlossene Generierung erhält eine eigene Meldung, anschließend wird einmalig eine Abschlussbilanz angezeigt; endet sie, während ein anderer Kurs angezeigt wird, nennt die Meldung den zugehörigen Kurs. Eine einzeln abgebrochene Generierung zählt in der Bilanz nicht als Fehler. „Alles abbrechen“ stoppt den gesamten Stapel des Kurses mit einer einzigen Meldung. Startet der Server während eines Auto-Vorgangs neu, wird dieser als unterbrochen markiert, mit einer Schaltfläche „Fortsetzen“, die nur die noch nicht abgeschlossenen Generierungen neu startet, ohne die Analyse erneut durchzuführen.

Maximal 3 vom Tab aus gestartete lange Generierungen laufen gleichzeitig (einzeln gestartete Generierungen, Wiederholungszettel): die nachfolgenden warten, bis sie an der Reihe sind, und ein Kurs lässt sich öffnen, ohne das Ende der laufenden Generierungen abzuwarten.

### Adaptives Lernen

- **Quiz-Statistiken**: Verfolgung der Versuche und der Genauigkeit pro Frage
- **Quiz-Wiederholung**: generiert 5–10 neue Fragen, die auf schwache Konzepte abzielen, basierend auf den Quellen des ursprünglichen Quiz (die Moderationsprüfung bezieht sich auf dieselben Quellen)
- **Erkennung von Lernvorgaben**: erkennt Lernanweisungen („Ich kann meinen Stoff, wenn ich weiß …“) und priorisiert sie in den kompatiblen Textgeneratoren (Lernzettel, Karteikarten, Quiz, Lückentexte). Bei aktiver Moderation wartet die Erkennung die Überprüfung der Quellen ab und liest nur die als sicher eingestuften; die Lernvorgabe behält die Liste ihrer ursprünglichen Quellen bei: Wird eine davon gemeldet, wird die Vorgabe weder angezeigt noch angewendet, und wird eine davon gelöscht, wird die Vorgabe entfernt. Ihre Kosten werden mitgezählt

### Sicherheit & Kindersicherung

- **4 Altersgruppen**: Kind (≤10 Jahre), Jugendlicher (11-15), Student (16-25), Erwachsener (26+)
- **Inhaltsmoderation**: `mistral-moderation-2603` (Mistral Moderation 2) mit 11 verfügbaren Kategorien, davon 6 standardmäßig blockiert für neue Kinder-/Jugendlichen-Profile (`sexual`, `hate_and_discrimination`, `violence_and_threats`, `criminal`, `selfharm`, `jailbreaking`; `criminal` nach einer Messung über 50 Lektionen, einschließlich Geschichte, ohne ein einziges False Positive hinzugefügt). Kategorien sind pro Profil in den Einstellungen anpassbar; Moderation 2 hat die frühere Kategorie „gefährliche Inhalte“ in `dangerous` + `criminal` aufgeteilt (bestehende Profile werden automatisch migriert, und die blockierten Kategorien gelten auch für bereits importierte Quellen). Standardmäßige Sicherheit (Fail-Closed): Wenn die Modellantwort die Überprüfung einer blockierten Kategorie nicht zulässt, wird der Inhalt abgelehnt („Moderation nicht verfügbar“); bei aktiver Moderation schließen sowohl die Generierung als auch der Chat gemeldete Quellen, Quellen mit fehlgeschlagener Prüfung sowie gerade in Prüfung befindliche Quellen aus. Eine noch nie geprüfte Quelle (importiert, als die Moderation deaktiviert war, oder ein altes, einem Profil zugeordnetes Projekt) wird vor der Nutzung geprüft. Eine durch einen Neustart unterbrochene Moderation wird beim Start fortgesetzt, sofern der Serverschlüssel dies zulässt; andernfalls wird sie, ebenso wie eine fehlgeschlagene Moderation, beim Öffnen des Projekts oder bei der nächsten Generierung wiederaufgenommen. Eine Schaltfläche „Erneut prüfen“ startet die Überprüfung auf Abruf neu. Solange eine Quelle bei aktiver Moderation nicht als sicher eingestuft ist, bleibt ihr Inhalt für das Kind verborgen (Vorschau, Text, Originaldokument); ein Elternteil kann ihn mit seiner PIN für eine einmalige Ansicht einblenden. Die mündliche Antwort im Sprachquiz wird moderiert, bevor sie überprüft wird. Datierte ID angeheftet in `helpers/moderation-model.ts`: Der veraltete Alias `-latest` wird von der API nicht mehr aufgelistet.
- **Eltern-PIN**: SHA-256-Hash, erforderlich für Profile unter 15 Jahren; maximal 10 falsche Codes pro Viertelstunde und IP-Adresse (429 `rate_limited`). Für ein Produktiv-Deployment sollte ein langsamer Hash mit Salt (Argon2id, bcrypt) vorgesehen werden.
- **Serverdaten**: `/output` veröffentlicht nur Projektmedien (Audio, Bilder, importierte Dateien); `profiles.json`, `config.json`, `projects.json` und `project.json` werden niemals ausgeliefert
- **Chat-Einschränkungen**: KI-Chat standardmäßig für unter 16-Jährige deaktiviert, durch die Eltern aktivierbar

### Multi-Profil-System

- Mehrere Profile mit Name, Alter, Avatar, Spracheinstellungen
- **Stimmen pro Profil** (`Profile.mistralVoices?: { host?, guest? }` — jede Rolle ist optional) — jedes Kind kann sein eigenes Stimmenpaar für Podcast/Sprachquiz haben
- **Theme pro Profil** (`Profile.theme: 'dark' | 'light'`) — automatischer Wechsel beim Profilwechsel, backendseitig persistiert
- Projekte sind über `profileId` mit Profilen verknüpft; ein altes Projekt ohne Profil wird dem ersten Profil zugeordnet, das es öffnet, und anschließend entsprechend diesem Profil moderiert
- Kaskadierendes Löschen: Das Löschen eines Profils löscht alle seine Projekte

### API-Kostenverfolgung

Jeder abrechenbare Mistral-Aufruf (Chat, OCR, STT, TTS, Agents), einschließlich Anweisungserkennung und mündlicher Antworten im Sprachquiz, wird instrumentiert, um dem Nutzer eine **transparente** €-Schätzung bereitzustellen. Die kostenlose Moderation wird nicht gezählt. Die Tool-Gebühren der Agents sind enthalten: 0,03 $ pro Websuche und 0,10 $ pro generiertem Bild (Mistral-Tarife), zuzüglich der von diesen Tools erzeugten Tokens, die in der Schätzung zum Eingabetarif des Agent-Modells berechnet werden.

- **Single Source of Truth**: `helpers/pricing.ts` — `MODEL_PRICING` pro Modellpräfix (z. B. `mistral-large` → Input 0,5 €/M Tokens, Output 1,5 €/M Tokens), `PRICING_SOURCES` mit Mistral-Doku-URLs für regelmäßiges Re-Scraping
- **Unterstützte Einheiten**: `tokens`, `characters` (TTS), `pages` (OCR), `audio-seconds` (STT) — Umrechnung gesteuert durch `helpers/cost-calc.ts`
- **Instrumentierungskette**: `helpers/tracked-client.ts` (umschließt den Mistral-Client) → `helpers/usage-context.ts` (AsyncLocalStorage) → `helpers/cost-calc.ts` → `helpers/cost-persist.ts` → `helpers/cost-middleware.ts` (Injektion in die HTTP-Antwort)
- **UI**: Kosten-Badge pro Generierung (`src/partials/cost-badge-gen.html`), pro Quelle (`cost-badge-src.html`), kumulierter Gesamtbetrag im Dashboard (`Project.totalCost`)
- **Endpunkte**: Die Antworten `/generate/*` und `/sources/*` reichern das zurückgegebene Objekt (`Generation` / `Source`) mit `estimatedCost`, `usage` und `costBreakdown` an. `POST /generate/route` fügt ein Feld `costDelta: number` allein für die Routing-Kosten hinzu; `POST /detect-consigne` (`{consigne, costDelta}`) und die Überprüfung einer mündlichen Antwort geben ebenfalls ihr `costDelta` zurück. `GET /projects/:pid` liefert das Projekt angereichert mit `totalCost` (berechnete Summe aus `costLog[]`) + dem vollständigen Verlauf

### TTS (Mistral Voxtral) & benutzerdefinierte Stimmen

- **Mistral Voxtral TTS**: **Voxtral TTS** (`voxtral-mini-tts-2603`) als Standard, **Voxtral TTS 3** (`voxtral-mini-tts-3-0`) und **Voxtral TTS 3.1** (`voxtral-mini-tts-3-1`), Mistral-Previews mit nativen Stimmen in weiteren Sprachen, optional in den Einstellungen; 100 % Mistral-Sprachsynthese, kein zusätzlicher Schlüssel erforderlich. Es werden nur Stimmen angeboten, die das gewählte Modell akzeptiert: Voxtral TTS lehnt die mit Voxtral 3 hinzugefügten Stimmen ab
- **Benutzerdefinierte Stimmen**: Eltern können über die Mistral Voices API eigene Stimmen erstellen (anhand einer Audio-Stimmprobe) und sie den Rollen Host/Gast zuweisen — Podcasts und Sprachquiz werden dann mit der Stimme eines Elternteils vorgelesen, was das Erlebnis für das Kind noch immersiver macht
- Zwei konfigurierbare Stimmrollen: **Host** (Haupterzähler) und **Gast** (zweite Stimme im Podcast)
- Vollständiger Katalog der Mistral-Stimmen in den Einstellungen verfügbar, nach Sprache filterbar
- Eine Wiedergabe (Lernblatt, Podcast, Diktatwort) pausiert, wenn man die Ansicht verlässt, und wird dort fortgesetzt, wo sie angehalten wurde
- Das Audio für das Vorlesen der Lernkarten wird beim ersten Anhören erstellt und anschließend in deren Generierung gespeichert: Es wird bei einer Rückkehr weder neu erstellt noch erneut berechnet
- Quellenmarkierungen (`[Source N]`) werden nicht laut vorgelesen

### Internationalisierung

- Oberfläche in 9 Sprachen verfügbar: fr, en, es, pt, it, nl, de, hi, ar
- KI-Prompts unterstützen 15 Sprachen (fr, en, es, de, it, pt, nl, ja, zh, ko, ar, hi, pl, ro, sv)
- Sprache pro Profil konfigurierbar

---

## Tech-Stack

| Schicht | Technologie | Rolle |
|---|---|---|
| **Runtime** | Node.js + TypeScript 6.x | Server und Typsicherheit |
| **Backend** | Express 5.x | REST-API |
| **Entwicklungsserver** | Vite 8.x (Rolldown) + tsx | HMR, Handlebars-Partials, Proxy |
| **Frontend** | HTML + TailwindCSS 4.x + Alpine.js 3.x | Reaktive Oberfläche, TypeScript kompiliert durch Vite |
| **Templating** | vite-plugin-handlebars | HTML-Komposition mittels Partials |
| **KI** | Mistral AI SDK | Chat, OCR, STT, TTS, Agents, Moderation |
| **TTS** | Mistral Voxtral TTS | `voxtral-mini-tts-2603` (Voxtral TTS 3 und 3.1 optional), integrierte Sprachsynthese |
| **Icons** | Lucide 1.x | SVG-Icon-Bibliothek |
| **Web-Scraping** | Readability + linkedom | Extraktion des Hauptinhalts von Webseiten (Firefox-Reader-View-Technologie) |
| **Headless-Browser** | Lightpanda | Ultraleichter Headless-Browser (Zig + V8) für JS/SPA-Seiten — Scraping-Fallback |
| **Markdown** | Marked | Markdown-Rendering im Chat |
| **Datei-Upload** | Multer 2.x | Verarbeitung von Multipart-Formularen |
| **Audio** | ffmpeg-static | Zusammenfügen von Audiosegmenten |
| **Tests** | Vitest | Unit-Tests — Abdeckung gemessen durch SonarCloud |
| **Persistenz** | JSON-Dateien | Speicherung ohne Abhängigkeiten |

---

## Modellreferenz

| Modell | Verwendung | Begründung |
|---|---|---|
| `mistral-large-2512` (Large 3, angehefteter Standard) | Lernblatt, Lernkarten, Podcast, Quiz, Lückentexte, Chat, Sprachquiz-Prüfung, Image Agent, Web Search Agent, Anweisungserkennung | Bestes Multilingual-Verhalten + Befolgung von Anweisungen; angeheftet, da der Alias `mistral-large-latest` seit November 2026 Large 4 ausliefert, was für unsere Generierungen zu langsam ist (Abschaltung von Large 3 für den 30.04.2027 angekündigt) |
| `mistral-5-0-flash` / `mistral-5-0-nano` (Mistral 5 Flash und Nano, Option, Preview) | Alle Generierungen und der Chat, wählbar in den Einstellungen | Günstiger ($0,21 / $0,60 und $0,105 / $0,30 pro M Tokens); Thinking immer aktiv, als Output abgerechnet; Mistral-Preview ohne Möglichkeit, der Datenerhebung zu widersprechen |
| `mistral-ocr-4-1` (OCR 4.1, Standard) | Dokumenten-OCR | Gedruckter Text, Tabellen, Handschrift ($4 / 1000 Seiten) |
| `mistral-ocr-2512` (OCR 3, Option) | Dokumenten-OCR | In den Einstellungen wählbar, günstiger ($2 / 1000 Seiten), liest Handschrift besser |
| `voxtral-mini-2602` (Voxtral Mini Transcribe 2, Standard) | Spracherkennung (STT) | Spracheingabe und mündliche Antworten im Sprachquiz ($0,003 / Min.) |
| `voxtral-mini-transcribe-3-0` / `voxtral-small-transcribe-3-0` (Transcribe 3, Option, Preview) | Spracherkennung (STT) | In den Einstellungen wählbar ($0,0035 / Min. und $0,004 / Min.) |
| `voxtral-small-transcribe-3-1` (Small Transcribe 3.1, Option, Preview) | Spracherkennung (STT) | In den Einstellungen wählbar ($0,004 / Min.) |
| `voxtral-mini-tts-2603` (Voxtral TTS, Standard) | Sprachsynthese (TTS) | Podcasts, Sprachquiz, Diktat, Vorlesen ($16 / M Zeichen) |
| `voxtral-mini-tts-3-0` / `voxtral-mini-tts-3-1` (Voxtral TTS 3 und 3.1, Option, Preview) | Sprachsynthese (TTS) | In den Einstellungen wählbar, native Stimmen in weiteren Sprachen ($13 / M Zeichen) |
| `mistral-moderation-2603` | Inhaltsmoderation | 6 blockierte Kategorien für Kinder/Jugendliche (einschließlich `jailbreaking`) |
| `mistral-small-latest` | Automatischer Router | Schnelle Inhaltsanalyse für Routing-Entscheidungen |

Auf Smartphones zeigen die Einstellungen unter jedem Auswahlfeld die vollständige Bezeichnung des gewählten Modells an (Preis, „Empfohlen“ oder „Preview“), die im geschlossenen Menü abgeschnitten war.

---

## Schnellstart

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

> **Hinweis**: Mistral Voxtral TTS ist der einzige TTS-Provider — über `MISTRAL_API_KEY` hinaus ist kein zusätzlicher Schlüssel erforderlich.

> **Vom Nutzer eingegebener API-Schlüssel**: `MISTRAL_API_KEY` ist jetzt **optional**. Fehlt er, startet die App trotzdem und fordert jeden Nutzer auf, **seinen eigenen Mistral-Schlüssel** in der Oberfläche einzugeben. Der Schlüssel wird **im Browser gespeichert** (verschlüsselt über Web Crypto + IndexedDB in einem sicheren Kontext) und pro Anfrage mitgesendet — **niemals auf dem Server persistiert**. Vorrang: Profilschlüssel > globaler Browserschlüssel > `MISTRAL_API_KEY` (env). Das Setzen von `EUREKAI_REQUIRE_USER_KEY=true` zwingt jeden Nutzer zur Angabe seines eigenen Schlüssels (der Env-Schlüssel dient nur noch zum Vorladen).

> **Lokales HTTPS (Tablet/LAN)**: `localhost` ist bereits ein sicherer Kontext. Für einen LAN-Zugriff (Tablet) erstelle ein lokales Zertifikat und aktiviere HTTPS: Der Browser kann den gespeicherten Schlüssel dann verschlüsseln, und der Schlüssel ist während der Übertragung verschlüsselt:
> ```bash
> ./scripts/gen-cert.sh 192.168.1.42   # mkcert si dispo, sinon openssl self-signed
> export HTTPS_KEY=certs/key.pem HTTPS_CERT=certs/cert.pem
> npm run dev                          # Express + Vite en HTTPS
> ```

### Umgebungsvariablen

| Variable | Erforderlich | Standard | Rolle |
|---|---|---|---|
| `MISTRAL_API_KEY` | optional | — | Mistral-API-Schlüssel (Chat, OCR, STT, TTS Voxtral, Agents, Moderation). Falls nicht vorhanden, gibt der Nutzer seinen Schlüssel in der App ein (im Browser gespeichert, niemals auf dem Server) |
| `EUREKAI_REQUIRE_USER_KEY` | optional | `false` | `true` → deaktiviert den Fallback auf `MISTRAL_API_KEY` für KI-Anfragen (jeder Nutzer MUSS seinen eigenen Schlüssel angeben). Nützlich bei einer öffentlich erreichbaren Instanz |
| `HTTPS_KEY` / `HTTPS_CERT` | optional | — | Pfade zu TLS-Schlüssel/-Zertifikat (vgl. `scripts/gen-cert.sh`) → Express und Vite laufen über HTTPS (sicherer Kontext für LAN/Tablet) |
| `PORT` | optional | `3000` | HTTP-Port des Express-Backends |
| `NODE_ENV` | optional | `development` | Wenn `production` → Express liefert das Frontend aus `dist/` aus (sonst `public/`) |
| `SONAR_TOKEN` | optional CI | — | Wird ausschließlich vom GitHub-Actions-Workflow für SonarCloud verwendet |

### Tests, Codequalität und Beiträge

```bash
npm test                # vitest (déclenche pretest : typecheck + lint:complexity + lint:ci + lint:deadcode)
npm run test:coverage   # couverture vitest
npm run lint            # ESLint + typescript-eslint + sonarjs
npm run lint:fix        # auto-fix
npm run format          # prettier
npm run security        # Opengrep (SAST local) — bloque sur finding ERROR
```

**Git-Hooks (Husky)**: `pre-commit` führt nacheinander `scripts/pre-commit-fast.sh` (Konflikte, große Dateien, Shellcheck), `lint-staged` und dann `npm test` aus; `pre-push` führt zunächst eine blockierende Prüfung `npm audit` aus (blockiert, sobald eine Abhängigkeit — auch eine transitive — eine Sicherheitslücke der Stufe `critical` aufweist, vgl. `scripts/audit-verdict.mjs`) und danach `npm run security`. Jeder Hook blockiert den Commit/Push, sobald einer seiner Schritte fehlschlägt.

**Externe Tools (optional zum Starten der Anwendung, unverzichtbar für `pretest` und `npm run security`)**:

```bash
# Lizard (Python) pour lint:complexity (CCN > 8 sur l'allowlist)
pipx install lizard          # ou : pipx run lizard

# Opengrep (binaire standalone ~40 Mo) pour npm run security
./scripts/install-opengrep.sh   # installe dans ~/.local/bin/
```

Ohne diese Tools schlägt `npm test` bei `pretest` fehl (lizard fehlt) und `npm run security` schlägt fehl (opengrep fehlt). Die Husky-Hooks blockieren dann den Commit/Push.

---

## Container-Deployment

Das Image wird in der **GitHub Container Registry** veröffentlicht:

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

> **`:U`**: Rootless-Podman-Flag, das die Berechtigungen des Volumes automatisch anpasst.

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

> **Für KI-Agents, die zum Code beitragen**: Konsultieren Sie [`CLAUDE.md`](CLAUDE.md) (übergreifende Regeln, Index) sowie die detaillierten Regeln unter [`.claude/rules/`](.claude/rules/), die je nach gelesenen oder geänderten Dateien bei Bedarf geladen werden, für den detaillierten Architekturkontext, verbindliche Regeln (Fehlercodes, Cost-Tracking und Prompts ohne Metawörter, d. h. ohne Dokumentbeschreibungen wie den Dokumenttyp, da das Modell diese Wörter sonst in seinen Ausgaben wiederholen würde) und bekannte Fallstricke (Lizard CCN, Opengrep, Codacy/Semgrep-Migration).

---

## API-Referenz

### Konfiguration
| Methode | Endpunkt | Beschreibung |
|---|---|---|
| `GET` | `/api/config` | Aktuelle Konfiguration |
| `PUT` | `/api/config` | Konfiguration ändern (Modelle, Stimmen, TTS-Modell) |
| `GET` | `/api/config/status` | API-Status: `mistral` (Mistral-Schlüssel gesetzt), `ttsAvailable` (Alias von `mistral`, Mistral Voxtral ist der einzige TTS-Provider) |
| `POST` | `/api/config/reset` | Auf Standardkonfiguration zurücksetzen |
| `GET` | `/api/config/voices` | Mistral-TTS-Stimmen auflisten (optional `?lang=fr`) |
| `GET` | `/api/moderation-categories` | Verfügbare Moderationskategorien + Standardwerte nach Alter |
| `POST` | `/api/providers/mistral/validate` | Einen vom Nutzer eingegebenen Mistral-Schlüssel validieren — immer 200 `{status}` (`ok`/`invalid`/`quota`/`network`/`missing`), kein Env-Fallback |

### Profile
| Methode | Endpunkt | Beschreibung |
|---|---|---|
| `GET` | `/api/profiles` | Alle Profile auflisten |
| `POST` | `/api/profiles` | Profil erstellen |
| `PUT` | `/api/profiles/:id` | Profil bearbeiten (PIN erforderlich für < 15 Jahre; 10 falsche PINs / 15 Min. → 429 `rate_limited`) |
| `DELETE` | `/api/profiles/:id` | Profil löschen + Kaskade auf Projekte `{pin?}` → `{ok, deletedProjects}` |

### Projekte
| Methode | Endpunkt | Beschreibung |
|---|---|---|
| `GET` | `/api/projects` | Projekte auflisten (`?profileId=` optional) |
| `POST` | `/api/projects` | Projekt erstellen `{name, profileId}` |
| `GET` | `/api/projects/:pid` | Projektdetails; `?profileId=` ordnet ein Projekt ohne Profil dem Profil zu, das es öffnet |
| `PUT` | `/api/projects/:pid` | Umbenennen `{name}` |
| `DELETE` | `/api/projects/:pid` | Projekt löschen |
| `GET` | `/api/projects/:pid/events` | Echtzeit-SSE-Stream (`event: generation`) der Generierungsübergänge (`completed`/`failed`/`cancelled`) + Keep-Alive-Heartbeat |

### Quellen
| Methode | Endpoint | Beschreibung |
|---|---|---|
| `POST` | `/api/projects/:pid/sources/upload` | Multipart-Dateiimport (OCR für JPG/PNG/PDF, direktes Auslesen für TXT/MD) |
| `POST` | `/api/projects/:pid/sources/text` | Freitext `{text}` |
| `POST` | `/api/projects/:pid/sources/voice` | Spracheingabe STT (Multipart-Audio) |
| `POST` | `/api/projects/:pid/sources/websearch` | URL-Scraping oder Websuche `{query}` – gibt ein Array von Quellen zurück; 422 `url_blocked`, wenn alle Adressen abgelehnt werden (internes Netzwerk), 502 `all_sources_failed`, wenn keine Quelle erstellt werden konnte |
| `POST` | `/api/projects/:pid/sources/moderate` | Ausstehende oder fehlerhafte Moderationen fortsetzen `{sourceIds?}` (höchstens 10 pro Aufruf, Wartezeit ≤ 10 s) → `{sources: [{id, moderation}]}` |
| `DELETE` | `/api/projects/:pid/sources/:sid` | Eine Quelle, ihre importierte Datei und die davon abhängige Lernvorgabe löschen → `{ok, consigne}` |
| `POST` | `/api/projects/:pid/moderate` | Moderieren `{text}` |
| `POST` | `/api/projects/:pid/detect-consigne` | Lernvorgaben erkennen (nur verifizierte Quellen) → `{consigne, costDelta}` |

### Generierung
| Methode | Endpoint | Beschreibung |
|---|---|---|
| `POST` | `/api/projects/:pid/generate/summary` | Lernblatt |
| `POST` | `/api/projects/:pid/generate/flashcards` | Flashcards |
| `POST` | `/api/projects/:pid/generate/quiz` | Multiple-Choice-Quiz (4 Antworten, nur eine richtige Antwort) |
| `POST` | `/api/projects/:pid/generate/fill-blank` | Lückentexte |
| `POST` | `/api/projects/:pid/generate/dictation` | Diktat (Wörter + Beispielsätze + Regeln, 1 TTS-Audio pro Wort; wird auch vom Auto-Router vorgeschlagen) |
| `POST` | `/api/projects/:pid/generate/podcast` | Podcast |
| `POST` | `/api/projects/:pid/generate/image` | Illustration |
| `POST` | `/api/projects/:pid/generate/quiz-vocal` | Sprachquiz |
| `POST` | `/api/projects/:pid/generate/quiz-review` | Adaptive Wiederholung `{generationId, weakQuestions}` |
| `POST` | `/api/projects/:pid/generate/remediation-summary` | Gezieltes Wiederholungsblatt zu den falsch beantworteten Fragen eines Quiz `{generationId, weakQuestions}` – wird parallel zu `quiz-review` über die Nachlern-Schaltfläche in der Quiz-Ansicht aufgerufen |
| `POST` | `/api/projects/:pid/generate/route` | Routing-Analyse (Plan der zu startenden Generatoren) – gibt `{plan, costDelta}` zurück (nur Kosten des Routings) |
| `POST` | `/api/projects/:pid/generate/auto/start` | Serverseitigen Auto-Batch starten `{runId, …}`: sofortige Antwort 202, anschließend Analyse und Schritte im Hintergrund, maximal 3 Schritte gleichzeitig pro Mistral-Schlüssel; der Batch läuft weiter, wenn die Seite neu geladen wird. 409 `auto_busy`, wenn für diesen Kurs bereits ein Batch läuft |
| `POST` | `/api/projects/:pid/generate/auto/resume` | Einen durch einen Server-Neustart unterbrochenen Auto-Batch fortsetzen `{runId}`: die unterbrochenen Schritte starten mit dem Schlüssel dieser Anfrage erneut, ohne die Analyse zu wiederholen (Antwort 202) |
| `GET` | `/api/projects/:pid/auto-runs/:runId` | Status eines Auto-Batchs: Analyse, Schritte und Ergebnis jedes einzelnen Schritts |
| `POST` | `/api/projects/:pid/auto-runs/:runId/cancel` | Einen gesamten Auto-Batch abbrechen (ein einzelner Schritt wird wie eine Generierung abgebrochen) |

Alle Generierungsrouten akzeptieren `{sourceIds?, lang?, ageGroup?, count?, useConsigne?}`; ein unbekanntes `ageGroup` oder ein `lang`, das kein gültiger Sprachcode ist (erwartet: `fr`, `pt-BR`…) → 400 `invalid_input`, noch vor jedem KI-Aufruf. `quiz-review` und `remediation-summary` erfordern zusätzlich `{generationId, weakQuestions}` und beziehen sich auf die Quellen des ursprünglichen Quiz.

### CRUD Generierungen
| Methode | Endpoint | Beschreibung |
|---|---|---|
| `POST` | `/api/projects/:pid/generations/:gid/quiz-attempt` | Quiz-Antworten einreichen `{answers}` |
| `POST` | `/api/projects/:pid/generations/:gid/fill-blank-attempt` | Lückentext-Antworten einreichen `{answers}` |
| `POST` | `/api/projects/:pid/generations/:gid/dictation-attempt` | Diktat-Antworten einreichen `{answers}` (strikte serverseitige Bewertung) |
| `POST` | `/api/projects/:pid/generations/:gid/vocal-answer` | Eine mündliche Antwort überprüfen (Audio + questionIndex); die mündliche Antwort wird vor der Überprüfung moderiert (Ablehnung: 400 `quiz.answerBlocked`), Kosten werden in `costDelta` zurückgegeben |
| `POST` | `/api/projects/:pid/generations/:gid/read-aloud` | TTS-Vorlesefunktion (Lernblätter/Flashcards) |
| `POST` | `/api/projects/:pid/generations/:gid/cancel` | Eine laufende Generierung abbrechen (einziger Weg zum Abbruch eines Pending-Vorgangs) |
| `PUT` | `/api/projects/:pid/generations/:gid` | Umbenennen `{title}` |
| `DELETE` | `/api/projects/:pid/generations/:gid` | Generierung und zugehörige Medien (Audio, Bild) löschen |

### Chat
| Methode | Endpoint | Beschreibung |
|---|---|---|
| `GET` | `/api/projects/:pid/chat` | Chat-Verlauf abrufen |
| `POST` | `/api/projects/:pid/chat` | Eine Nachricht senden `{message, lang, ageGroup, useConsigne?}` |
| `DELETE` | `/api/projects/:pid/chat` | Chat-Verlauf löschen |

---

## Architekturentscheidungen

| Entscheidung | Begründung |
|---|---|
| **Alpine.js statt React/Vue** | Minimaler Footprint, leichtgewichtige Reaktivität mit durch Vite kompiliertem TypeScript. Perfekt für einen Hackathon, bei dem Geschwindigkeit zählt. |
| **Persistenz in JSON-Dateien** | Keine Abhängigkeiten, sofortiger Start. Keine Datenbank zu konfigurieren – einfach starten und loslegen. |
| **Vite + Handlebars** | Das Beste aus beiden Welten: schnelles HMR für die Entwicklung, HTML-Partials für die Code-Organisation, Tailwind JIT. |
| **Zentralisierte Prompts** | Alle KI-Prompts in `prompts.ts` – einfach zu iterieren, zu testen und pro Sprache/Altersgruppe anzupassen. |
| **Multi-Generierungssystem** | Jede Generierung ist ein eigenständiges Objekt mit eigener ID – ermöglicht mehrere Lernblätter, Quiz usw. pro Kurs. |
| **Altersgerechte Prompts** | 4 Altersgruppen mit unterschiedlichem Wortschatz, unterschiedlicher Komplexität und Tonalität – derselbe Inhalt vermittelt Wissen je nach Lernendem unterschiedlich. |
| **Agenten-basierte Funktionen** | Bildgenerierung und Websuche nutzen temporäre Mistral Agents – sauberer Lebenszyklus mit automatischer Bereinigung. |
| **Intelligentes URL-Scraping** | Ein einziges Eingabefeld akzeptiert gemischte URLs und Schlüsselwörter – URLs werden über Readability (statische Seiten) mit Lightpanda-Fallback (JS-/SPA-Seiten) gescraped, Schlüsselwörter lösen einen Mistral Agent web_search aus. Jedes Ergebnis erstellt eine eigenständige Quelle. |
| **TTS zu 100 % Mistral** | Mistral Voxtral TTS (kein zusätzlicher Schlüssel über `MISTRAL_API_KEY` hinaus) – Sprachsynthese integriert in die Kostenkette und die Stimmauflösung pro Sprache. |

---

## Credits & Danksagungen

- **[Mistral AI](https://mistral.ai)** – KI-Modelle (Large, OCR, Voxtral STT, Voxtral TTS, Moderation, Small) + Worldwide Hackathon
- **[Alpine.js](https://alpinejs.dev)** – Leichtgewichtiges reaktives Framework
- **[TailwindCSS](https://tailwindcss.com)** – Utility-CSS-Framework
- **[Vite](https://vitejs.dev)** – Frontend-Build-Tool
- **[Lucide](https://lucide.dev)** – Icon-Bibliothek
- **[Marked](https://marked.js.org)** – Markdown-Parser
- **[Readability](https://github.com/mozilla/readability)** – Extraktion von Webinhalten (Firefox-Reader-View-Technologie)
- **[Lightpanda](https://lightpanda.io)** – Ultraleichter Headless-Browser für das Scraping von JS-/SPA-Seiten
- **[Luciole](https://luciole-vision.com)** – Schriftart für sehbehinderte Leser, © Laurent Bourcellier & Jonathan Perez, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (Profiloption „Lesekomfort“)

Initiiert während des Mistral AI Worldwide Hackathon (März 2026), vollständig mittels KI entwickelt mit [Claude Code](https://code.claude.com/), [Codex](https://openai.com/codex/) und [Gemini CLI](https://geminicli.com/).

---

## Autor

**Julien LS** – [contact@jls42.org](mailto:contact@jls42.org)

## Lizenz

[AGPL-3.0](LICENSE) – Copyright (C) 2026 Julien LS

**Artikel von fr nach de mit gemini-4-hydrogen-high übersetzt.**
