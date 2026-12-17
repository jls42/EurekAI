<p align="center">
  <img src="public/assets/logo.webp" alt="Logo EurekAI" width="120" />
</p>

<h1 align="center">EurekAI</h1>

<p align="center">
  <strong>Zamień dowolną treść w interaktywną naukę — dzięki <a href="https://mistral.ai">Mistral AI</a>.</strong>
</p>

<p align="center">
  <a href="README-en.md">🇬🇧 Angielski</a> · <a href="README-es.md">🇪🇸 Hiszpański</a> · <a href="README-pt.md">🇧🇷 Portugalski</a> · <a href="README-de.md">🇩🇪 Niemiecki</a> · <a href="README-it.md">🇮🇹 Włoski</a> · <a href="README-nl.md">🇳🇱 Niderlandzki</a> · <a href="README-ar.md">🇸🇦 Arabski</a><br>
  <a href="README-hi.md">🇮🇳 Hindi</a> · <a href="README-zh.md">🇨🇳 Chiński</a> · <a href="README-ja.md">🇯🇵 Japoński</a> · <a href="README-ko.md">🇰🇷 Koreański</a> · <a href="README-pl.md">🇵🇱 Polski</a> · <a href="README-ro.md">🇷🇴 Rumuński</a> · <a href="README-sv.md">🇸🇪 Szwedzki</a>
</p>

<p align="center">
  <a href="https://www.youtube.com/watch?v=_b1TQz2leoI"><img src="https://img.shields.io/badge/▶️_Voir_la_démo-YouTube-red?style=for-the-badge&logo=youtube" alt="Prezentacja na YouTube"></a>
</p>

<h4 align="center">📊 Jakość kodu</h4>

<p align="center">
  <a href="https://sonarcloud.io/summary/new_code?id=jls42_EurekAI"><img src="https://sonarcloud.io/api/project_badges/measure?project=jls42_EurekAI&metric=alert_status" alt="Brama jakości"></a>
  <a href="https://sonarcloud.io/summary/new_code?id=jls42_EurekAI"><img src="https://sonarcloud.io/api/project_badges/measure?project=jls42_EurekAI&metric=security_rating" alt="Ocena bezpieczeństwa"></a>
  <a href="https://sonarcloud.io/summary/new_code?id=jls42_EurekAI"><img src="https://sonarcloud.io/api/project_badges/measure?project=jls42_EurekAI&metric=reliability_rating" alt="Ocena niezawodności"></a>
  <a href="https://sonarcloud.io/summary/new_code?id=jls42_EurekAI"><img src="https://sonarcloud.io/api/project_badges/measure?project=jls42_EurekAI&metric=sqale_rating" alt="Ocena łatwości utrzymania"></a>
</p>
<p align="center">
  <a href="https://sonarcloud.io/summary/new_code?id=jls42_EurekAI"><img src="https://sonarcloud.io/api/project_badges/measure?project=jls42_EurekAI&metric=coverage" alt="Pokrycie testami"></a>
  <a href="https://sonarcloud.io/summary/new_code?id=jls42_EurekAI"><img src="https://sonarcloud.io/api/project_badges/measure?project=jls42_EurekAI&metric=vulnerabilities" alt="Podatności"></a>
  <a href="https://sonarcloud.io/summary/new_code?id=jls42_EurekAI"><img src="https://sonarcloud.io/api/project_badges/measure?project=jls42_EurekAI&metric=code_smells" alt="Oznaki problemów w kodzie"></a>
  <a href="https://sonarcloud.io/summary/new_code?id=jls42_EurekAI"><img src="https://sonarcloud.io/api/project_badges/measure?project=jls42_EurekAI&metric=ncloc" alt="Liczba linii kodu"></a>
</p>
<p align="center">
  <a href="https://app.codacy.com/gh/jls42/EurekAI/dashboard?utm_source=gh&utm_medium=referral&utm_content=&utm_campaign=Badge_grade"><img src="https://app.codacy.com/project/badge/Grade/e4e3a71712194157a90c2335f84ba7e4" alt="Odznaka Codacy"></a>
  <a href="https://www.codefactor.io/repository/github/jls42/eurekai"><img src="https://www.codefactor.io/repository/github/jls42/eurekai/badge" alt="CodeFactor"></a>
</p>

---

## Historia — Dlaczego EurekAI?

**EurekAI** powstało podczas [Mistral AI Worldwide Hackathon](https://luma.com/mistralhack-online) ([oficjalna strona](https://worldwide-hackathon.mistral.ai/)) (marzec 2026). Potrzebowałem tematu — a pomysł zrodził się z czegoś bardzo konkretnego: regularnie przygotowuję się z córką do sprawdzianów i pomyślałem, że dzięki AI można by uczynić to bardziej angażującym i interaktywnym.

Cel: wziąć **dowolny materiał wejściowy** — zdjęcie lekcji, wklejony tekst, nagranie głosowe, wyniki wyszukiwania w sieci — i przekształcić go w **notatki do powtórek, fiszki, quizy, podcasty, teksty z lukami, ilustracje i wiele więcej**. Wszystko to dzięki modelom francuskiej firmy Mistral AI, co sprawia, że EurekAI jest rozwiązaniem naturalnie dopasowanym do uczniów francuskojęzycznych.

[Pierwszy prototyp](https://github.com/jls42/worldwide-hackathon.mistral.ai) powstał w 48h podczas hackathonu jako demonstracja koncepcji oparta na usługach Mistral — już wtedy działał, ale miał ograniczone możliwości. Od tego czasu EurekAI stało się pełnoprawnym projektem: teksty z lukami, nawigacja po ćwiczeniach, scraping stron internetowych, konfigurowalna moderacja rodzicielska, szczegółowy przegląd kodu i wiele więcej. Cały kod jest generowany przez AI — głównie [Claude Code](https://code.claude.com/), z pewnym udziałem [Codex](https://openai.com/codex/) i [Gemini CLI](https://geminicli.com/).

---

## Podgląd

<p align="center">
  <img src="docs/screenshots/eurekai-tour.gif" alt="Przewodnik po EurekAI: źródła, notatka, quiz, fiszki, ilustracje" width="820" />
</p>

| | |
|---|---|
| ![Panel główny](docs/screenshots/dashboard.webp)<br>**Panel główny** — ostatnio wygenerowane materiały, szacowany koszt każdej karty i całego projektu, przycisk „Auto — Magia!” | ![Źródła](docs/screenshots/sources.webp)<br>**Źródła** — import zdjęć/PDF/tekstu/głosu/stron internetowych, generowanie jednym kliknięciem, wykrywanie poleceń |

Każde zaimportowane źródło wyświetla [wynik pewności OCR, status moderacji i szacowany koszt](docs/screenshots/sources-list.webp).

### Komponenty w działaniu

| | |
|---|---|
| ![Notatka do powtórek](docs/screenshots/notes.gif)<br>**Notatka do powtórek** — kluczowe informacje, słownictwo, cytaty ze źródłami, odczyt audio każdej sekcji | ![Quiz](docs/screenshots/quiz.gif)<br>**Quiz z wyborem odpowiedzi** — jedna poprawna odpowiedź na pytanie, natychmiastowa informacja zwrotna z wyjaśnieniem, nawigacja krok po kroku |
| ![Fiszki](docs/screenshots/flashcards.gif)<br>**Fiszki** — odwracana karta, a następnie samoocena „wiedziałem / nie wiedziałem” | ![Teksty z lukami](docs/screenshots/fillblank.gif)<br>**Teksty z lukami** — podpowiedź na żądanie, sprawdzanie z tolerancją błędów |
| ![Dyktando](docs/screenshots/dictation.gif)<br>**Dyktando** — słowo odczytywane na głos, ścisłe sprawdzanie litera po literze | ![Quiz głosowy](docs/screenshots/vocal-quiz.gif)<br>**Quiz głosowy** — pytanie odczytywane na głos, odpowiedź przez mikrofon |
| ![Podcast](docs/screenshots/podcast.gif)<br>**Podcast** — mini podcast na 2 głosy, scenariusz dialogu do wglądu | ![Ilustracje](docs/screenshots/illustrations.gif)<br>**Ilustracje** — obrazy edukacyjne generowane przez agenta |
| ![Korepetytor AI](docs/screenshots/chat.gif)<br>**Korepetytor AI** — czat oparty na materiałach lekcyjnych, odpowiedzi z wyjaśnieniami, możliwość generowania quizów i fiszek | |

### Pierwsze kroki

| | |
|---|---|
| ![Wybór profilu](docs/screenshots/login.gif)<br>**Wybór profilu** — każde dziecko ma własną przestrzeń, awatar i język | ![Tworzenie profilu](docs/screenshots/profile-create.gif)<br>**Tworzenie profilu** — wiek, awatar, rodzicielski PIN dla osób poniżej 15 lat |
| ![Tworzenie kursu](docs/screenshots/course.gif)<br>**Tworzenie kursu** — osobny projekt dla każdej lekcji, gotowy do dodawania źródeł | ![Ustawienia](docs/screenshots/settings.gif)<br>**Ustawienia** — status API, wybór modeli AI z wyświetlanymi cenami |

---

## Funkcje

| | Funkcja | Opis |
|---|---|---|
| 📷 | **Import plików** | Importuj materiały lekcyjne — zdjęcia, PDF (przez Mistral OCR z uśrednionym wynikiem pewności, poziomy `high`/`medium`/`low`) lub pliki tekstowe (TXT, MD). Sesje przesyłania z możliwością ponowienia dla każdego pliku i osobnym wskaźnikiem postępu |
| 📝 | **Wprowadzanie tekstu** | Wpisz lub wklej dowolny tekst bezpośrednio |
| 🎤 | **Wprowadzanie głosowe** | Nagraj swój głos — Voxtral STT przekształci go w tekst |
| 🌐 | **Sieć / URL** | Wklej URL (bezpośredni scraping przez Readability + Lightpanda) lub wpisz zapytanie (agent Mistral web_search) |
| 📄 | **Notatki do powtórek** | Uporządkowane notatki z kluczowymi informacjami, słownictwem, cytatami i ciekawostkami |
| 🃏 | **Fiszki** | Interaktywne karty z pytaniami i odpowiedziami, odczyt audio w formie dialogu |
| ❓ | **Quiz z wyborem odpowiedzi** | Pytania z 4 odpowiedziami, w tym jedną poprawną, z adaptacyjną powtórką błędów (liczba konfigurowalna) |
| ✏️ | **Teksty z lukami** | Ćwiczenia do uzupełnienia z podpowiedziami i sprawdzaniem z tolerancją błędów |
| 🔤 | **Dyktando** | Słowa odczytywane na głos (Voxtral TTS) z zaimportowanej listy, wpisywanie z klawiatury, ścisłe sprawdzanie litera po literze z wyjaśnieniem reguły ortograficznej |
| 🎙️ | **Podcast** | Mini podcast audio na 2 głosy — domyślne głosy Mistral lub własne głosy (rodziców!) |
| 🖼️ | **Ilustracje** | Obrazy edukacyjne generowane przez agenta Mistral |
| 🗣️ | **Quiz głosowy** | Pytania odczytywane na głos (możliwy własny głos), odpowiedź ustna, weryfikacja przez AI |
| 💬 | **Korepetytor AI** | Czat uwzględniający kontekst materiałów lekcyjnych, z wywoływaniem narzędzi |
| 🧠 | **Automatyczny router** | Router oparty na `mistral-small-latest` analizuje treść i proponuje zestaw generatorów spośród 8 dostępnych typów |
| 🔁 | **Ciągłość między kursami** | Import, automatyczne generowanie, nagrywanie przez mikrofon, czat, wyszukiwanie w sieci i odczyt na głos są kontynuowane w swoim kursie po otwarciu innego; powiadomienie podaje nazwę kursu, gdy zadanie kończy się w innym miejscu |
| 🔒 | **Kontrola rodzicielska** | Moderacja konfigurowalna dla każdego profilu (konfigurowalne kategorie), rodzicielski PIN, ograniczenia czatu |
| 🌍 | **Wielojęzyczność** | Interfejs dostępny w 9 językach; generowanie przez AI w 15 językach, sterowane za pomocą promptów |
| 🔊 | **Odczyt na głos** | Słuchaj notatek i fiszek (dialog pytanie/odpowiedź) dzięki Mistral Voxtral TTS |
| 💶 | **Śledzenie kosztów API** | Przejrzyste szacowanie kosztu € każdego wygenerowanego materiału i źródła (tokeny / znaki / strony / sekundy audio). Wskaźnik na każdej karcie + suma dla projektu, widoczne w panelu głównym |
| 🎨 | **Motyw dla każdego profilu** | Każdy profil wybiera motyw `dark` lub `light` — zapamiętywany w profilu i ponownie stosowany przy każdej zmianie profilu |

---

## Przegląd architektury

<p align="center">
  <img src="public/assets/architecture-overview.webp" alt="Przegląd architektury" width="800" />
</p>

---

## Mapa wykorzystania modeli

<p align="center">
  <img src="public/assets/model-map.webp" alt="Przyporządkowanie modeli AI do zadań" width="800" />
</p>

---

## Ścieżka użytkownika

<p align="center">
  <img src="public/assets/user-journey.webp" alt="Ścieżka nauki ucznia" width="800" />
</p>

---

## Szczegółowe omówienie — Funkcje

### Wejście multimodalne

EurekAI przyjmuje 4 typy źródeł, moderowanych zgodnie z profilem (moderacja jest domyślnie włączona dla profili dzieci i nastolatków):

- **Import plików** — Pliki JPG, PNG lub PDF przetwarzane przez Mistral OCR — domyślnie **OCR 4.1** (`mistral-ocr-4-1`), opcjonalnie **OCR 3** (`mistral-ocr-2512`) w Ustawieniach (tańszy, ~½ kosztu; lepiej odczytuje pismo odręczne) — dla tekstu drukowanego, tabel i pisma odręcznego; albo pliki tekstowe (TXT, MD) importowane bezpośrednio. Przesyłanie wielu plików korzysta z systemu **sesji przesyłania**: osobny postęp dla każdego pliku, ponowienie przesyłania pliku zakończonego błędem bez ponownego wysyłania pozostałych, zamknięcie sesji po jej zakończeniu. OCR udostępnia uśredniony **wynik pewności** (`average`, ograniczony do `[0,1]`, obliczany na podstawie `averagePageConfidenceScore` zwracanych przez Mistral), wyświetlany w interfejsie jako wskaźnik poziomu `high` / `medium` / `low` (progi ~0.9 / ~0.7) — ostrzega bez blokowania, jeśli skan jest słabej jakości. Kopia dokumentu wysłana do Mistral na potrzeby OCR jest usuwana natychmiast po zakończeniu przetwarzania, również w przypadku błędu.
- **Dowolny tekst** — Wpisz lub wklej dowolną treść. Jeśli moderacja jest aktywna, treść jest sprawdzana przed zapisaniem.
- **Wprowadzanie głosowe** — Nagrywaj dźwięk w przeglądarce. Domyślna transkrypcja przez **Voxtral Mini Transcribe 2** (`voxtral-mini-2602`); **Voxtral Mini Transcribe 3** i **Voxtral Small Transcribe 3** (wersja zapoznawcza Mistral) dostępne opcjonalnie w Ustawieniach. Język interfejsu jest przekazywany do modelu (`language`), aby zoptymalizować rozpoznawanie.
- **Sieć / URL** — Wklej jeden lub więcej adresów URL, aby bezpośrednio pobrać treść stron (Readability + Lightpanda dla stron JS), lub wpisz słowa kluczowe, aby wyszukać informacje w sieci za pomocą agenta Mistral. Jedno pole obsługuje oba rodzaje danych — adresy URL i słowa kluczowe są rozdzielane automatycznie, a każdy wynik tworzy niezależne źródło.

### Generowanie treści przez AI

Osiem typów generowanych materiałów edukacyjnych:

| Generator | Model | Wynik |
|---|---|---|
| **Notatka do powtórek** | `mistral-large-2512` | Tytuł, podsumowanie, kluczowe informacje, słownictwo, cytaty, ciekawostka |
| **Fiszki** | `mistral-large-2512` | Karty z pytaniami i odpowiedziami oraz odwołaniami do źródeł (liczba konfigurowalna) |
| **Quiz z wyborem odpowiedzi** | `mistral-large-2512` | Pytania z 4 odpowiedziami, w tym jedną poprawną, wyjaśnienia, adaptacyjna powtórka (liczba konfigurowalna) |
| **Teksty z lukami** | `mistral-large-2512` | Zdania do uzupełnienia z podpowiedziami, sprawdzanie z tolerancją błędów (Levenshtein) |
| **Dyktando** | `mistral-large-2512` + Voxtral TTS | Słowa kluczowe odczytywane na głos (1 MP3/słowo) → wpisywanie z klawiatury → ścisłe sprawdzanie (pominięty akcent liczy się jako błąd) z wyjaśnieniem reguły |
| **Podcast** | `mistral-large-2512` + Voxtral TTS | Scenariusz na 2 głosy → audio MP3 |
| **Ilustracja** | Agent `mistral-large-2512` | Obraz edukacyjny za pomocą narzędzia `image_generation` |
| **Quiz głosowy** | `mistral-large-2512` + Voxtral TTS + STT | Pytania TTS → odpowiedź STT → weryfikacja przez AI |

### Korepetytor AI na czacie

Korepetytor konwersacyjny z pełnym dostępem do materiałów lekcyjnych:

- Korzysta z `mistral-large-2512`
- **Wywoływanie narzędzi**: może generować notatki, fiszki, quizy lub teksty z lukami podczas rozmowy
- Historia 50 wiadomości na kurs
- Moderacja, jeśli jest włączona dla profilu: wiadomość jest sprawdzana, a źródła oznaczone, te, których weryfikacja zakończyła się błędem, oraz te, które nie zostały jeszcze sprawdzone, są wykluczane z kontekstu i narzędzi (weryfikacja źródeł niesprawdzonych lub zakończona błędem jest najpierw ponawiana, maksymalnie przez 5 s)

### Automatyczny router

Router korzysta z `mistral-small-latest`, aby przeanalizować treść źródeł i zaproponować najbardziej odpowiednie generatory spośród 8 dostępnych. Interfejs wyświetla postęp w czasie rzeczywistym: najpierw fazę analizy, a następnie poszczególne zadania generowania z możliwością anulowania.

Auto działa na serwerze: kontynuuje pracę po przeładowaniu strony, otwarciu innego kursu lub zmianie profilu, a w każdym kursie może działać tylko jedno Auto naraz (druga karta dołącza do już uruchomionego zadania). Serwer uruchamia maksymalnie 3 zadania generowania jednocześnie na klucz Mistral. Każde ukończone zadanie generowania otrzymuje własny komunikat, po czym końcowe podsumowanie wyświetla się tylko raz; jeśli zadanie zakończy się podczas wyświetlania innego kursu, komunikat podaje nazwę jego kursu. Pojedyncze anulowane zadanie generowania nie jest traktowane w podsumowaniu jako niepowodzenie. „Anuluj wszystko” zatrzymuje cały zestaw zadań kursu i wyświetla jeden komunikat. Jeśli serwer uruchomi się ponownie podczas działania Auto, zadanie zostanie oznaczone jako przerwane, z przyciskiem „Wznów”, który uruchamia ponownie tylko nieukończone zadania generowania, bez powtarzania analizy.

Jednocześnie działają maksymalnie 3 długie zadania generowania uruchomione z karty (zadania uruchamiane pojedynczo, notatki przypominające): kolejne czekają na swoją kolej, a kurs otwiera się bez oczekiwania na zakończenie trwających zadań generowania.

### Nauka adaptacyjna

- **Statystyki quizów**: śledzenie prób i poprawności odpowiedzi dla każdego pytania
- **Powtórka quizu**: generuje 5-10 nowych pytań dotyczących słabiej opanowanych zagadnień, na podstawie źródeł pierwotnego quizu (kontrola moderacji obejmuje te same źródła)
- **Wykrywanie poleceń**: wykrywa wskazówki do powtórek („Znam materiał, jeśli potrafię...”) i nadaje im priorytet w zgodnych generatorach tekstowych (notatki, fiszki, quizy, teksty z lukami). Przy aktywnej moderacji wykrywanie czeka na weryfikację źródeł i odczytuje tylko te uznane za bezpieczne; polecenie zachowuje listę swoich źródeł: jeśli jedno z nich zostanie oznaczone, polecenie nie jest wyświetlane ani stosowane, a jeśli jedno z nich zostanie usunięte, polecenie zostaje skasowane. Jego koszt jest uwzględniany
### Bezpieczeństwo i kontrola rodzicielska

- **4 grupy wiekowe**: dziecko (≤10 lat), nastolatek (11-15), student (16-25), dorosły (26+)
- **Moderacja treści**: `mistral-moderation-2603` (Mistral Moderation 2) z 11 dostępnymi kategoriami, 6 domyślnie blokowanych dla nowych profili dzieci/nastolatków (`sexual`, `hate_and_discrimination`, `violence_and_threats`, `criminal`, `selfharm`, `jailbreaking`; `criminal` dodano po sprawdzeniu 50 lekcji, w tym historii, bez żadnego wyniku fałszywie dodatniego). Kategorie można dostosować dla każdego profilu w ustawieniach; Moderation 2 podzielił dawną kategorię „niebezpieczne treści” na `dangerous` + `criminal` (istniejące profile są migrowane automatycznie, a blokowane kategorie dotyczą również wcześniej zaimportowanych źródeł). Domyślne zabezpieczenie: jeśli odpowiedź modelu nie pozwala sprawdzić blokowanej kategorii, treść jest odrzucana („Moderacja niedostępna”); przy aktywnej moderacji zarówno generowanie, jak i czat pomijają źródła oznaczone, te, których sprawdzenie się nie powiodło, oraz te będące w trakcie sprawdzania. Źródło, którego nigdy nie sprawdzono (zaimportowane przy wyłączonej moderacji lub stary projekt przypisany do profilu), jest sprawdzane przed użyciem. Moderacja przerwana przez restart jest wznawiana przy uruchomieniu, jeśli pozwala na to klucz serwera; w przeciwnym razie, podobnie jak moderacja zakończona błędem, jest wznawiana przy otwarciu projektu lub kolejnym generowaniu. Przycisk „Sprawdź ponownie” uruchamia sprawdzanie na żądanie. Przy aktywnej moderacji, dopóki źródło nie zostanie uznane za bezpieczne, jego zawartość jest ukryta przed dzieckiem (podgląd, tekst, oryginalny dokument); rodzic może ją wyświetlić za pomocą swojego PIN-u na czas jednego przeglądania. Ustna odpowiedź w quizie głosowym jest moderowana przed sprawdzeniem jej poprawności. Identyfikator z datą jest przypięty w `helpers/moderation-model.ts`: przestarzały alias `-latest` nie jest już udostępniany na liście przez API.
- **Rodzicielski PIN**: hash SHA-256, wymagany dla profili osób poniżej 15 lat; maksymalnie 10 błędnych kodów na kwadrans i adres IP (429 `rate_limited`). W przypadku wdrożenia produkcyjnego należy zastosować wolny hash z solą (Argon2id, bcrypt).
- **Dane serwera**: `/output` udostępnia wyłącznie multimedia projektów (audio, obrazy, zaimportowane pliki); `profiles.json`, `config.json`, `projects.json` oraz `project.json` nigdy nie są udostępniane
- **Ograniczenia czatu**: czat AI domyślnie wyłączony dla osób poniżej 16 lat, z możliwością włączenia przez rodziców

### System wielu profili

- Wiele profili z imieniem, wiekiem, awatarem i preferencjami językowymi
- **Głosy dla każdego profilu** (`Profile.mistralVoices?: { host?, guest? }` — każda rola jest opcjonalna) — każde dziecko może mieć własną parę głosów do podcastów/quizów głosowych
- **Motyw dla każdego profilu** (`Profile.theme: 'dark' | 'light'`) — automatyczne przełączanie przy zmianie profilu, zapisywane po stronie backendu
- Projekty powiązane z profilami przez `profileId`; stary projekt bez profilu zostaje przypisany do pierwszego profilu, który go otworzy, a następnie jest moderowany zgodnie z tym profilem
- Usuwanie kaskadowe: usunięcie profilu usuwa wszystkie jego projekty

### Śledzenie kosztów API

Każde płatne wywołanie Mistral (czat, OCR, STT, TTS, agenci), w tym wykrywanie polecenia i ustne odpowiedzi w quizie głosowym, jest objęte pomiarem, aby zapewnić użytkownikowi **przejrzyste** oszacowanie kosztów w €. Bezpłatna moderacja nie jest uwzględniana. Opłaty za narzędzia agentów są wliczone: 0,03 $ za wyszukiwanie w sieci i 0,10 $ za wygenerowany obraz (stawki Mistral), a także tokeny wytworzone przez te narzędzia, które są uwzględniane w oszacowaniu według stawki wejściowej modelu agenta.

- **Źródło prawdy**: `helpers/pricing.ts` — `MODEL_PRICING` według prefiksu modelu (np. `mistral-large` → input 0.5 €/M tokens, output 1.5 €/M tokens), `PRICING_SOURCES` z adresami URL dokumentacji Mistral do okresowego ponownego scrapingu
- **Obsługiwane jednostki**: `tokens`, `characters` (TTS), `pages` (OCR), `audio-seconds` (STT) — konwersja sterowana przez `helpers/cost-calc.ts`
- **Łańcuch pomiarowy**: `helpers/tracked-client.ts` (opakowuje klienta Mistral) → `helpers/usage-context.ts` (AsyncLocalStorage) → `helpers/cost-calc.ts` → `helpers/cost-persist.ts` → `helpers/cost-middleware.ts` (dodawanie do odpowiedzi HTTP)
- **UI**: znacznik kosztu dla każdego generowania (`src/partials/cost-badge-gen.html`), dla każdego źródła (`cost-badge-src.html`), łączna suma w panelu (`Project.totalCost`)
- **Endpointy**: odpowiedzi `/generate/*` i `/sources/*` wzbogacają zwracany obiekt (`Generation` / `Source`) o `estimatedCost`, `usage` i `costBreakdown`. `POST /generate/route` dodaje pole `costDelta: number` z kosztem samego routingu; `POST /detect-consigne` (`{consigne, costDelta}`) oraz sprawdzanie ustnej odpowiedzi również zwracają swoje `costDelta`. `GET /projects/:pid` zwraca projekt wzbogacony o `totalCost` (sumę obliczoną na podstawie `costLog[]`) + pełną historię

### TTS (Mistral Voxtral) i własne głosy

- **Mistral Voxtral TTS**: domyślnie **Voxtral TTS** (`voxtral-mini-tts-2603`), opcjonalnie **Voxtral TTS 3** (`voxtral-mini-tts-3-0`, wersja zapoznawcza Mistral, natywne głosy w większej liczbie języków) w Ustawieniach; synteza mowy w 100% Mistral, bez dodatkowego klucza. Oferowane są wyłącznie głosy akceptowane przez wybrany model: Voxtral TTS odrzuca głosy dodane w Voxtral 3
- **Własne głosy**: rodzice mogą tworzyć własne głosy przez API Mistral Voices (na podstawie próbki audio) i przypisywać je do ról prowadzącego/gościa — podcasty i quizy głosowe są wtedy odczytywane głosem rodzica, co jeszcze bardziej angażuje dziecko
- Dwie konfigurowalne role głosowe: **prowadzący** (główny narrator) i **gość** (drugi głos podcastu)
- Pełny katalog głosów Mistral dostępny w ustawieniach, z możliwością filtrowania według języka
- Odtwarzanie (notatki, podcastu, słowa z dyktanda) jest wstrzymywane po opuszczeniu jego widoku i wznawiane od miejsca zatrzymania
- Nagranie odczytu fiszek jest tworzone przy pierwszym odsłuchu, a następnie zachowywane w ramach ich wygenerowanej wersji: nie jest tworzone ponownie ani ponownie rozliczane przy każdym powrocie
- Znaczniki źródeł (`[Source N]`) nie są odczytywane na głos

### Internacjonalizacja

- Interfejs dostępny w 9 językach: fr, en, es, pt, it, nl, de, hi, ar
- Prompty AI obsługują 15 języków (fr, en, es, de, it, pt, nl, ja, zh, ko, ar, hi, pl, ro, sv)
- Język konfigurowalny dla każdego profilu

---

## Stos technologiczny

| Warstwa | Technologia | Rola |
|---|---|---|
| **Runtime** | Node.js + TypeScript 6.x | Serwer i bezpieczeństwo typów |
| **Backend** | Express 5.x | API REST |
| **Serwer deweloperski** | Vite 8.x (Rolldown) + tsx | HMR, partials Handlebars, proxy |
| **Frontend** | HTML + TailwindCSS 4.x + Alpine.js 3.x | Reaktywny interfejs, TypeScript kompilowany przez Vite |
| **Templating** | vite-plugin-handlebars | Składanie HTML z partials |
| **AI** | Mistral AI SDK | Czat, OCR, STT, TTS, agenci, moderacja |
| **TTS** | Mistral Voxtral TTS | `voxtral-mini-tts-2603` (opcjonalnie Voxtral TTS 3), zintegrowana synteza mowy |
| **Ikony** | Lucide 1.x | Biblioteka ikon SVG |
| **Scraping stron internetowych** | Readability + linkedom | Wydobywanie głównej treści stron internetowych (technologia Firefox Reader View) |
| **Headless browser** | Lightpanda | Ultralekka przeglądarka headless (Zig + V8) do stron JS/SPA — awaryjny scraping |
| **Markdown** | Marked | Renderowanie Markdown w czacie |
| **Przesyłanie plików** | Multer 2.x | Obsługa formularzy multipart |
| **Audio** | ffmpeg-static | Łączenie segmentów audio |
| **Testy** | Vitest | Testy jednostkowe — pokrycie mierzone przez SonarCloud |
| **Trwałość danych** | Pliki JSON | Przechowywanie bez zależności |

---

## Zestawienie modeli

| Model | Zastosowanie | Uzasadnienie |
|---|---|---|
| `mistral-large-2512` (Large 3, domyślny przypięty) | Notatka, fiszki, podcast, quiz, teksty z lukami, czat, sprawdzanie quizu głosowego, Agent Image, Agent Web Search, wykrywanie polecenia | Lepsza wielojęzyczność i wykonywanie instrukcji; przypięty, ponieważ alias `mistral-large-latest` od listopada 2026 udostępnia Large 4, zbyt wolny dla naszych generowań (wycofanie Large 3 zapowiedziano na 30/04/2027) |
| `mistral-5-0-flash` / `mistral-5-0-nano` (Mistral 5 Flash i Nano, opcjonalne, wersja zapoznawcza) | Wszystkie generowania i czat, do wyboru w Ustawieniach | Tańsze ($0.21 / $0.60 i $0.105 / $0.30 za M tokens); rozumowanie zawsze aktywne, rozliczane jako wyjście; wersja zapoznawcza Mistral, bez możliwości rezygnacji ze zbierania danych |
| `mistral-ocr-4-1` (OCR 4.1, domyślny) | OCR dokumentów | Tekst drukowany, tabele, pismo odręczne ($4 / 1000 stron) |
| `mistral-ocr-2512` (OCR 3, opcjonalny) | OCR dokumentów | Do wyboru w Ustawieniach, tańszy ($2 / 1000 stron), lepiej odczytuje pismo odręczne |
| `voxtral-mini-2602` (Voxtral Mini Transcribe 2, domyślny) | Rozpoznawanie mowy (STT) | Wprowadzanie głosowe i ustne odpowiedzi w quizie głosowym ($0.003 / min) |
| `voxtral-mini-transcribe-3-0` / `voxtral-small-transcribe-3-0` (Transcribe 3, opcjonalne, wersja zapoznawcza) | Rozpoznawanie mowy (STT) | Do wyboru w Ustawieniach ($0.0035 / min i $0.004 / min) |
| `voxtral-mini-tts-2603` (Voxtral TTS, domyślny) | Synteza mowy (TTS) | Podcasty, quiz głosowy, dyktando, czytanie na głos ($16 / M znaków) |
| `voxtral-mini-tts-3-0` (Voxtral TTS 3, opcjonalny, wersja zapoznawcza) | Synteza mowy (TTS) | Do wyboru w Ustawieniach, natywne głosy w większej liczbie języków ($13 / M znaków) |
| `mistral-moderation-2603` | Moderacja treści | 6 kategorii blokowanych dla dzieci/nastolatków (w tym `jailbreaking`) |
| `mistral-small-latest` | Automatyczny router | Szybka analiza treści na potrzeby decyzji o routingu |

Na telefonie Ustawienia wyświetlają pod każdą listą wyboru pełną etykietę wybranego modelu (cenę, „Zalecany” lub „Wersja zapoznawcza”), którą zamknięte menu ucinało.

---

## Szybki start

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

> **Uwaga**: Mistral Voxtral TTS jest jedynym dostawcą TTS — poza `MISTRAL_API_KEY` nie jest wymagany żaden dodatkowy klucz.

> **Klucz API wprowadzany przez użytkownika**: `MISTRAL_API_KEY` jest teraz **opcjonalny**. Jeśli go nie ma, aplikacja i tak się uruchamia i prosi każdego użytkownika o podanie **własnego klucza Mistral** w interfejsie. Klucz jest **przechowywany w przeglądarce** (szyfrowany przez Web Crypto + IndexedDB w bezpiecznym kontekście) i wysyłany z każdym żądaniem — **nigdy nie jest zapisywany na serwerze**. Kolejność pierwszeństwa: klucz profilu > globalny klucz przeglądarki > `MISTRAL_API_KEY` (env). Ustawienie `EUREKAI_REQUIRE_USER_KEY=true` wymusza podanie klucza przez każdego użytkownika (klucz ze zmiennej środowiskowej służy wtedy tylko do wstępnego ładowania).

> **Lokalny HTTPS (tablet/LAN)**: `localhost` jest już bezpiecznym kontekstem. Aby uzyskać dostęp przez LAN (tablet), wygeneruj lokalny certyfikat i włącz HTTPS: przeglądarka będzie mogła zaszyfrować przechowywany klucz, a klucz będzie szyfrowany podczas przesyłania:
> ```bash
> ./scripts/gen-cert.sh 192.168.1.42   # mkcert si dispo, sinon openssl self-signed
> export HTTPS_KEY=certs/key.pem HTTPS_CERT=certs/cert.pem
> npm run dev                          # Express + Vite en HTTPS
> ```

### Zmienne środowiskowe

| Zmienna | Wymagana | Wartość domyślna | Rola |
|---|---|---|---|
| `MISTRAL_API_KEY` | opcjonalna | — | Klucz API Mistral (czat, OCR, STT, TTS Voxtral, agenci, moderacja). Jeśli go nie ma, użytkownik wprowadza swój klucz w aplikacji (przechowywany w przeglądarce, nigdy na serwerze) |
| `EUREKAI_REQUIRE_USER_KEY` | opcjonalna | `false` | `true` → wyłącza fallback do `MISTRAL_API_KEY` dla żądań AI (każdy użytkownik MUSI podać własny klucz). Przydatne w publicznie dostępnej instancji |
| `HTTPS_KEY` / `HTTPS_CERT` | opcjonalne | — | Ścieżki do klucza/certyfikatu TLS (zob. `scripts/gen-cert.sh`) → Express i Vite udostępniają aplikację przez HTTPS (bezpieczny kontekst w LAN/na tablecie) |
| `PORT` | opcjonalna | `3000` | Port HTTP backendu Express |
| `NODE_ENV` | opcjonalna | `development` | Jeśli `production` → Express udostępnia frontend z `dist/` (w przeciwnym razie `public/`) |
| `SONAR_TOKEN` | opcjonalna w CI | — | Używana wyłącznie przez workflow GitHub Actions SonarCloud |

### Testy, jakość kodu i współtworzenie

```bash
npm test                # vitest (déclenche pretest : typecheck + lint:complexity + lint:ci + lint:deadcode)
npm run test:coverage   # couverture vitest
npm run lint            # ESLint + typescript-eslint + sonarjs
npm run lint:fix        # auto-fix
npm run format          # prettier
npm run security        # Opengrep (SAST local) — bloque sur finding ERROR
```

**Hooki Git (Husky)**: `pre-commit` uruchamia kolejno `scripts/pre-commit-fast.sh` (konflikty, duże pliki, shellcheck), `lint-staged`, a następnie `npm test`; `pre-push` najpierw wykonuje blokującą kontrolę `npm audit` (blokuje, gdy dowolna zależność, nawet przechodnia, ma podatność na poziomie `critical`, zob. `scripts/audit-verdict.mjs`), a następnie `npm run security`. Każdy hook blokuje commit/push, gdy choć jeden z jego etapów się nie powiedzie.

**Narzędzia zewnętrzne (opcjonalne do uruchomienia aplikacji, niezbędne dla `pretest` i `npm run security`)**:

```bash
# Lizard (Python) pour lint:complexity (CCN > 8 sur l'allowlist)
pipx install lizard          # ou : pipx run lizard

# Opengrep (binaire standalone ~40 Mo) pour npm run security
./scripts/install-opengrep.sh   # installe dans ~/.local/bin/
```

Bez tych narzędzi `npm test` kończy się błędem na etapie `pretest` (brak lizard), a `npm run security` kończy się błędem (brak opengrep). Hooki husky blokują wtedy commit/push.

---

## Wdrożenie z użyciem kontenera

Obraz jest publikowany w **GitHub Container Registry**:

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

> **`:U`**: flaga Podman rootless, która automatycznie dostosowuje uprawnienia wolumenu.

```bash
# Build local
podman build -t eurekai -f Containerfile .

# Publier sur ghcr.io (mainteneurs)
./scripts/publish-ghcr.sh
```

---

## Struktura projektu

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

> **Dla agentów AI współtworzących kod**: zapoznaj się z [`CLAUDE.md`](CLAUDE.md) (reguły ogólne, indeks) oraz szczegółowymi regułami w [`.claude/rules/`](.claude/rules/), ładowanymi na żądanie zależnie od odczytywanych lub modyfikowanych plików, aby poznać szczegółowy kontekst architektury, obowiązkowe reguły (kody błędów, cost tracking i prompty bez słów meta, czyli bez określeń dokumentu, takich jak jego typ, ponieważ model kopiowałby te słowa do swoich odpowiedzi) oraz znane pułapki (Lizard CCN, Opengrep, migracja Codacy/Semgrep).

---

## Dokumentacja API

### Konfiguracja
| Metoda | Endpoint | Opis |
|---|---|---|
| `GET` | `/api/config` | Bieżąca konfiguracja |
| `PUT` | `/api/config` | Modyfikowanie konfiguracji (modele, głosy, model TTS) |
| `GET` | `/api/config/status` | Status API: `mistral` (klucz Mistral ustawiony), `ttsAvailable` (alias `mistral`, Mistral Voxtral jest jedynym dostawcą TTS) |
| `POST` | `/api/config/reset` | Przywracanie domyślnej konfiguracji |
| `GET` | `/api/config/voices` | Lista głosów Mistral TTS (opcjonalnie `?lang=fr`) |
| `GET` | `/api/moderation-categories` | Dostępne kategorie moderacji + ustawienia domyślne według wieku |
| `POST` | `/api/providers/mistral/validate` | Weryfikacja klucza Mistral wprowadzonego przez użytkownika — zawsze 200 `{status}` (`ok`/`invalid`/`quota`/`network`/`missing`), bez fallbacku do env |

### Profile
| Metoda | Endpoint | Opis |
|---|---|---|
| `GET` | `/api/profiles` | Lista wszystkich profili |
| `POST` | `/api/profiles` | Tworzenie profilu |
| `PUT` | `/api/profiles/:id` | Modyfikowanie profilu (PIN wymagany dla osób < 15 lat; 10 błędnych PIN-ów / 15 min → 429 `rate_limited`) |
| `DELETE` | `/api/profiles/:id` | Usuwanie profilu + kaskadowe usuwanie projektów `{pin?}` → `{ok, deletedProjects}` |

### Projekty
| Metoda | Endpoint | Opis |
|---|---|---|
| `GET` | `/api/projects` | Lista projektów (`?profileId=` opcjonalnie) |
| `POST` | `/api/projects` | Tworzenie projektu `{name, profileId}` |
| `GET` | `/api/projects/:pid` | Szczegóły projektu; `?profileId=` przypisuje projekt bez profilu do profilu, który go otwiera |
| `PUT` | `/api/projects/:pid` | Zmiana nazwy `{name}` |
| `DELETE` | `/api/projects/:pid` | Usuwanie projektu |
| `GET` | `/api/projects/:pid/events` | Strumień SSE w czasie rzeczywistym (`event: generation`) ze zmianami stanów generowania (`completed`/`failed`/`cancelled`) + heartbeat keep-alive |
### Źródła
| Metoda | Endpoint | Opis |
|---|---|---|
| `POST` | `/api/projects/:pid/sources/upload` | Import plików multipart (OCR dla JPG/PNG/PDF, bezpośredni odczyt dla TXT/MD) |
| `POST` | `/api/projects/:pid/sources/text` | Dowolny tekst `{text}` |
| `POST` | `/api/projects/:pid/sources/voice` | Mowa STT (audio multipart) |
| `POST` | `/api/projects/:pid/sources/websearch` | Scraping URL lub wyszukiwanie w sieci `{query}` — zwraca tablicę źródeł; 422 `url_blocked`, jeśli wszystkie adresy zostaną odrzucone (sieć wewnętrzna), 502 `all_sources_failed`, jeśli nie udało się utworzyć żadnego źródła |
| `POST` | `/api/projects/:pid/sources/moderate` | Wznowienie moderacji oczekujących lub zakończonych błędem `{sourceIds?}` (maksymalnie 10 na wywołanie, czas oczekiwania ≤ 10 s) → `{sources: [{id, moderation}]}` |
| `DELETE` | `/api/projects/:pid/sources/:sid` | Usunięcie źródła, jego zaimportowanego pliku i zależnej od niego instrukcji → `{ok, consigne}` |
| `POST` | `/api/projects/:pid/moderate` | Moderacja `{text}` |
| `POST` | `/api/projects/:pid/detect-consigne` | Wykrywanie instrukcji dotyczących powtórek (tylko zweryfikowane źródła) → `{consigne, costDelta}` |

### Generowanie
| Metoda | Endpoint | Opis |
|---|---|---|
| `POST` | `/api/projects/:pid/generate/summary` | Karta powtórkowa |
| `POST` | `/api/projects/:pid/generate/flashcards` | Fiszki |
| `POST` | `/api/projects/:pid/generate/quiz` | Quiz wielokrotnego wyboru (4 opcje, tylko jedna poprawna odpowiedź) |
| `POST` | `/api/projects/:pid/generate/fill-blank` | Teksty z lukami |
| `POST` | `/api/projects/:pid/generate/dictation` | Dyktando (słowa + przykładowe zdania + reguły, 1 nagranie TTS na słowo; proponowane także przez auto-router) |
| `POST` | `/api/projects/:pid/generate/podcast` | Podcast |
| `POST` | `/api/projects/:pid/generate/image` | Ilustracja |
| `POST` | `/api/projects/:pid/generate/quiz-vocal` | Quiz głosowy |
| `POST` | `/api/projects/:pid/generate/quiz-review` | Powtórka adaptacyjna `{generationId, weakQuestions}` |
| `POST` | `/api/projects/:pid/generate/remediation-summary` | Karta przypominająca skupiona na pytaniach z quizu, na które udzielono błędnych odpowiedzi `{generationId, weakQuestions}` — wywoływana równolegle z `quiz-review` przez przycisk uzupełniania braków w widoku quizu |
| `POST` | `/api/projects/:pid/generate/route` | Analiza routingu (plan generatorów do uruchomienia) — zwraca `{plan, costDelta}` (koszt samego routingu) |
| `POST` | `/api/projects/:pid/generate/auto/start` | Uruchomienie partii Auto po stronie serwera `{runId, …}`: natychmiastowa odpowiedź 202, następnie analiza i etapy w tle, maksymalnie 3 etapy jednocześnie na klucz Mistral; partia jest kontynuowana po przeładowaniu strony. 409 `auto_busy`, jeśli dla tego kursu trwa już przetwarzanie partii |
| `POST` | `/api/projects/:pid/generate/auto/resume` | Wznowienie partii Auto przerwanej przez ponowne uruchomienie serwera `{runId}`: przerwane etapy uruchamiają się ponownie z kluczem z tego żądania, bez ponawiania analizy (odpowiedź 202) |
| `GET` | `/api/projects/:pid/auto-runs/:runId` | Stan partii Auto: analiza, etapy i wynik każdego z nich |
| `POST` | `/api/projects/:pid/auto-runs/:runId/cancel` | Anulowanie całej partii Auto (pojedynczy etap anuluje się tak samo jak generowanie) |

Wszystkie trasy generowania akceptują `{sourceIds?, lang?, ageGroup?, count?, useConsigne?}`; nieznany `ageGroup` lub `lang`, który nie jest prawidłowym kodem języka (oczekiwane: `fr`, `pt-BR`…) → 400 `invalid_input`, przed jakimkolwiek wywołaniem AI. `quiz-review` i `remediation-summary` wymagają dodatkowo `{generationId, weakQuestions}` i dotyczą źródeł pierwotnego quizu.

### CRUD wygenerowanych materiałów
| Metoda | Endpoint | Opis |
|---|---|---|
| `POST` | `/api/projects/:pid/generations/:gid/quiz-attempt` | Przesłanie odpowiedzi na quiz `{answers}` |
| `POST` | `/api/projects/:pid/generations/:gid/fill-blank-attempt` | Przesłanie odpowiedzi do tekstów z lukami `{answers}` |
| `POST` | `/api/projects/:pid/generations/:gid/dictation-attempt` | Przesłanie odpowiedzi do dyktanda `{answers}` (ścisła ocena po stronie serwera) |
| `POST` | `/api/projects/:pid/generations/:gid/vocal-answer` | Sprawdzenie odpowiedzi ustnej (audio + questionIndex); odpowiedź ustna podlega moderacji przed sprawdzeniem (odrzucenie: 400 `quiz.answerBlocked`), koszt zwracany w `costDelta` |
| `POST` | `/api/projects/:pid/generations/:gid/read-aloud` | Odczyt TTS na głos (karty/fiszki) |
| `POST` | `/api/projects/:pid/generations/:gid/cancel` | Anulowanie trwającego generowania (jedyna ścieżka anulowania stanu pending) |
| `PUT` | `/api/projects/:pid/generations/:gid` | Zmiana nazwy `{title}` |
| `DELETE` | `/api/projects/:pid/generations/:gid` | Usunięcie wygenerowanego materiału i jego mediów (audio, obraz) |

### Czat
| Metoda | Endpoint | Opis |
|---|---|---|
| `GET` | `/api/projects/:pid/chat` | Pobranie historii czatu |
| `POST` | `/api/projects/:pid/chat` | Wysłanie wiadomości `{message, lang, ageGroup, useConsigne?}` |
| `DELETE` | `/api/projects/:pid/chat` | Wyczyszczenie historii czatu |

---

## Decyzje architektoniczne

| Decyzja | Uzasadnienie |
|---|---|
| **Alpine.js zamiast React/Vue** | Minimalne zużycie zasobów, lekka reaktywność z TypeScript kompilowanym przez Vite. Idealne na hackathon, gdzie liczy się szybkość. |
| **Trwałe przechowywanie w plikach JSON** | Zero zależności, natychmiastowe uruchomienie. Bez konfigurowania bazy danych — wystarczy uruchomić i można działać. |
| **Vite + Handlebars** | Zalety obu rozwiązań: szybki HMR podczas tworzenia aplikacji, partials HTML do organizacji kodu, Tailwind JIT. |
| **Scentralizowane prompty** | Wszystkie prompty AI w `prompts.ts` — łatwe do iteracyjnego ulepszania, testowania i dostosowywania do języka/grupy wiekowej. |
| **System wielu generowań** | Każdy wygenerowany materiał jest niezależnym obiektem z własnym ID — umożliwia tworzenie wielu kart, quizów itp. na kurs. |
| **Prompty dostosowane do wieku** | 4 grupy wiekowe z różnym słownictwem, poziomem złożoności i tonem — ta sama treść uczy w różny sposób w zależności od uczącej się osoby. |
| **Funkcje oparte na Agents** | Generowanie obrazów i wyszukiwanie w sieci korzystają z tymczasowych Mistral Agents — uporządkowany cykl życia z automatycznym sprzątaniem. |
| **Inteligentny scraping URL** | Jedno pole przyjmuje jednocześnie adresy URL i słowa kluczowe — treść z adresów URL jest pobierana przez Readability (strony statyczne) z rozwiązaniem zapasowym Lightpanda (strony JS/SPA), a słowa kluczowe uruchamiają Mistral Agent web_search. Każdy wynik tworzy niezależne źródło. |
| **TTS 100% Mistral** | Mistral Voxtral TTS (bez dodatkowego klucza poza `MISTRAL_API_KEY`) — synteza mowy zintegrowana z rozliczaniem kosztów i doborem głosu według języka. |

---

## Autorzy i podziękowania

- **[Mistral AI](https://mistral.ai)** — Modele AI (Large, OCR, Voxtral STT, Voxtral TTS, Moderation, Small) + Worldwide Hackathon
- **[Alpine.js](https://alpinejs.dev)** — Lekki reaktywny framework
- **[TailwindCSS](https://tailwindcss.com)** — Framework CSS oparty na klasach użytkowych
- **[Vite](https://vitejs.dev)** — Narzędzie do budowania frontendu
- **[Lucide](https://lucide.dev)** — Biblioteka ikon
- **[Marked](https://marked.js.org)** — Parser Markdown
- **[Readability](https://github.com/mozilla/readability)** — Wyodrębnianie treści ze stron internetowych (technologia Firefox Reader View)
- **[Lightpanda](https://lightpanda.io)** — Ultralekka przeglądarka headless do scrapingu stron JS/SPA
- **[Luciole](https://luciole-vision.com)** — Krój pisma zaprojektowany dla osób słabowidzących, © Laurent Bourcellier & Jonathan Perez, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (opcja „Komfort czytania” w profilach)

Projekt rozpoczęty podczas Mistral AI Worldwide Hackathon (marzec 2026), opracowany w całości przez AI za pomocą [Claude Code](https://code.claude.com/), [Codex](https://openai.com/codex/) i [Gemini CLI](https://geminicli.com/).

---

## Autor

**Julien LS** — [contact@jls42.org](mailto:contact@jls42.org)

## Licencja

[AGPL-3.0](LICENSE) — Copyright (C) 2026 Julien LS

**Artykuł przetłumaczony z francuskiego na polski za pomocą gpt-6.1-sol.**
