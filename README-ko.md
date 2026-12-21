<p align="center">
  <img src="public/assets/logo.webp" alt="EurekAI 로고" width="120" />
</p>

<h1 align="center">EurekAI</h1>

<p align="center">
  <strong>어떤 콘텐츠든 인터랙티브 학습 경험으로 변환하세요 — <a href="https://mistral.ai">Mistral AI</a> 기반.</strong>
</p>

<p align="center">
  <a href="README-en.md">🇬🇧 English</a> · <a href="README-es.md">🇪🇸 Español</a> · <a href="README-pt.md">🇧🇷 Português</a> · <a href="README-de.md">🇩🇪 Deutsch</a> · <a href="README-it.md">🇮🇹 Italiano</a> · <a href="README-nl.md">🇳🇱 Nederlands</a> · <a href="README-ar.md">🇸🇦 العربية</a><br>
  <a href="README-hi.md">🇮🇳 हिन्दी</a> · <a href="README-zh.md">🇨🇳 中文</a> · <a href="README-ja.md">🇯🇵 日本語</a> · <a href="README-ko.md">🇰🇷 한국어</a> · <a href="README-pl.md">🇵🇱 Polski</a> · <a href="README-ro.md">🇷🇴 Română</a> · <a href="README-sv.md">🇸🇪 Svenska</a>
</p>

<p align="center">
  <a href="https://www.youtube.com/watch?v=_b1TQz2leoI"><img src="https://img.shields.io/badge/▶️_Voir_la_démo-YouTube-red?style=for-the-badge&logo=youtube" alt="YouTube 데모"></a>
</p>

<h4 align="center">📊 코드 품질</h4>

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
  <a href="https://app.codacy.com/gh/jls42/EurekAI/dashboard?utm_source=gh&utm_medium=referral&utm_content=&utm_campaign=Badge_grade"><img src="https://app.codacy.com/project/badge/Grade/e4e3a71712194157a90c2335f84ba7e4" alt="Codacy 배지"></a>
  <a href="https://www.codefactor.io/repository/github/jls42/eurekai"><img src="https://www.codefactor.io/repository/github/jls42/eurekai/badge" alt="CodeFactor"></a>
</p>

---

## 배경 — 왜 EurekAI인가요?

**EurekAI**는 [Mistral AI Worldwide Hackathon](https://luma.com/mistralhack-online)([공식 사이트](https://worldwide-hackathon.mistral.ai/))(2026년 3월) 기간에 탄생했습니다. 주제가 필요했는데, 아주 현실적인 경험에서 아이디어가 떠올랐습니다. 딸아이와 함께 시험 대비를 자주 하면서 AI를 활용하면 이 과정을 더 재미있고 인터랙티브하게 만들 수 있지 않을까 생각한 것입니다.

목표는 수업 사진, 복사해 붙여넣은 텍스트, 음성 녹음, 웹 검색 등 **어떤 입력이든** **요약 노트, 플래시카드, 퀴즈, 팟캐스트, 빈칸 채우기, 일러스트 등**으로 변환하는 것입니다. 이 모든 과정은 프랑스 기업인 Mistral AI의 모델로 구동되므로, EurekAI는 프랑스어권 교육을 받는 학생들에게도 자연스럽게 잘 맞는 솔루션입니다.

[초기 프로토타입](https://github.com/jls42/worldwide-hackathon.mistral.ai)은 해커톤 기간 동안 48시간 만에 Mistral 서비스를 기반으로 구축한 개념 증명(PoC)으로, 이미 동작은 했지만 기능은 제한적이었습니다. 이후 EurekAI는 빈칸 채우기, 연습 문제 탐색, 웹 스크래핑, 설정 가능한 보호자 콘텐츠 관리, 심층 코드 리뷰 등 다양한 기능을 갖춘 본격적인 프로젝트로 발전했습니다. 전체 코드는 주로 [Claude Code](https://code.claude.com/)를 통해 AI로 생성되었으며, [Codex](https://openai.com/codex/)와 [Gemini CLI](https://geminicli.com/)를 통한 일부 기여도 포함되어 있습니다.

---

## 둘러보기

<p align="center">
  <img src="docs/screenshots/eurekai-tour.gif" alt="EurekAI 둘러보기: 소스, 요약 노트, 퀴즈, 플래시카드, 일러스트" width="820" />
</p>

| | |
|---|---|
| ![대시보드](docs/screenshots/dashboard.webp)<br>**대시보드** — 최근 생성 항목, 카드별 예상 비용 및 프로젝트 총합, « 자동 — 마법! » 버튼 | ![소스](docs/screenshots/sources.webp)<br>**소스** — 사진/PDF/텍스트/음성/웹 가져오기, 원클릭 생성, 학습 지침 감지 |

가져온 각 소스에는 [OCR 신뢰도 점수, 모더레이션 상태 및 예상 비용](docs/screenshots/sources-list.webp)이 표시됩니다.

### 실제 동작 화면

| | |
|---|---|
| ![요약 노트](docs/screenshots/notes.gif)<br>**요약 노트** — 핵심 포인트, 어휘, 출처가 표기된 인용구, 섹션별 오디오 읽기 | ![퀴즈](docs/screenshots/quiz.gif)<br>**객관식 퀴즈** — 문항당 하나의 정답, 해설을 포함한 즉각적인 피드백, 단계별 탐색 |
| ![플래시카드](docs/screenshots/flashcards.gif)<br>**플래시카드** — 카드를 뒤집은 뒤 « 알고 있었음 / 몰랐음 » 자기 평가 | ![빈칸 채우기](docs/screenshots/fillblank.gif)<br>**빈칸 채우기** — 요청 시 힌트 제공, 오타를 허용하는 유연한 검증 |
| ![받아쓰기](docs/screenshots/dictation.gif)<br>**받아쓰기** — 오디오로 들려주는 단어, 한 글자 단위 엄격한 채점 | ![음성 퀴즈](docs/screenshots/vocal-quiz.gif)<br>**음성 퀴즈** — 소리로 읽어주는 질문, 마이크로 답변 |
| ![팟캐스트](docs/screenshots/podcast.gif)<br>**팟캐스트** — 2인 성우 미니 팟캐스트, 대화형 스크립트 열람 가능 | ![일러스트](docs/screenshots/illustrations.gif)<br>**일러스트** — 에이전트가 생성한 교육용 이미지 |
| ![AI 튜터](docs/screenshots/chat.gif)<br>**AI 튜터** — 수업 문서에 기반한 채팅, 설명이 포함된 답변, 퀴즈 및 플래시카드 생성 가능 | |

### 시작하기

| | |
|---|---|
| ![프로필 선택](docs/screenshots/login.gif)<br>**프로필 선택** — 각 아이마다 전용 공간, 아바타 및 언어 제공 | ![프로필 생성](docs/screenshots/profile-create.gif)<br>**프로필 생성** — 나이, 아바타, 15세 미만을 위한 보호자 PIN |
| ![강좌 생성](docs/screenshots/course.gif)<br>**강좌 생성** — 단원별 프로젝트 생성, 소스를 바로 추가 가능 | ![설정](docs/screenshots/settings.gif)<br>**설정** — API 상태, 요금이 표시된 AI 모델 선택 |

---

## 주요 기능

| | 기능 | 설명 |
|---|---|---|
| 📷 | **파일 가져오기** | 사진, PDF(평균 신뢰도 점수 및 `high`/`medium`/`low` 등급을 제공하는 Mistral OCR 활용) 또는 텍스트 파일(TXT, MD)로 수업을 가져옵니다. 파일별 재시도 및 개별 진행률을 지원하는 업로드 세션을 제공합니다 |
| 📝 | **텍스트 입력** | 원하는 텍스트를 직접 입력하거나 붙여넣습니다 |
| 🎤 | **음성 입력** | 음성을 녹음하면 Voxtral STT가 목소리를 텍스트로 받아씁니다 |
| 🌐 | **웹 / URL** | URL을 붙여넣거나(Readability + Lightpanda로 직접 스크래핑) 검색어를 입력합니다(Mistral web_search 에이전트) |
| 📄 | **요약 노트** | 핵심 포인트, 어휘, 인용구, 일화로 구성된 체계적인 노트를 생성합니다 |
| 🃏 | **플래시카드** | 대화형 문답 카드 및 대화 형식 오디오 읽기를 지원합니다 |
| ❓ | **객관식 퀴즈** | 정답이 하나인 4지선다 문항과 오답 적응형 복습(개수 설정 가능)을 제공합니다 |
| ✏️ | **빈칸 채우기** | 힌트와 유연한 검증을 지원하는 빈칸 채우기 연습 문제를 제공합니다 |
| 🔤 | **받아쓰기** | 가져온 단어 목록에서 오디오(Voxtral TTS)로 단어를 들려주고, 키보드로 입력하면 맞춤법 규칙 설명과 함께 한 글자 단위로 엄격하게 채점합니다 |
| 🎙️ | **팟캐스트** | 기본 Mistral 음성 또는 사용자 지정 음성(부모님 목소리 등!)으로 2인 진행 미니 오디오 팟캐스트를 생성합니다 |
| 🖼️ | **일러스트** | Mistral 에이전트가 교육용 이미지를 생성합니다 |
| 🗣️ | **음성 퀴즈** | 소리로 읽어주는 질문(사용자 지정 음성 가능), 구두 답변 및 AI 검증을 제공합니다 |
| 💬 | **AI 튜터** | 도구 호출 기능을 갖춘 수업 문서 기반의 맥락 인식 채팅 튜터입니다 |
| 🧠 | **자동 라우터** | `mistral-small-latest` 기반 라우터가 콘텐츠를 분석해 사용 가능한 8가지 유형 중 적합한 생성기 조합을 제안합니다 |
| 🔁 | **강좌 간 연속성** | 다른 강좌를 열어도 가져오기, 자동 생성, 마이크 녹음, 채팅, 웹 검색 및 소리 내어 읽기가 기존 강좌에서 계속 진행되며, 다른 화면에 있을 때 작업이 완료되면 강좌 이름이 포함된 알림을 표시합니다 |
| 🔒 | **보호자 관리** | 프로필별 설정 가능한 모더레이션(카테고리 맞춤 설정), 보호자 PIN, 채팅 제한 기능을 제공합니다 |
| 🌍 | **다국어 지원** | 인터페이스는 9개 언어로 제공되며, 프롬프트를 통해 15개 언어로 AI 생성을 제어할 수 있습니다 |
| 🔊 | **소리 내어 읽기** | Mistral Voxtral TTS를 통해 요약 노트와 플래시카드(질문/답변 대화)를 오디오로 듣습니다 |
| 💶 | **API 비용 추적** | 각 생성물과 소스의 € 비용을 투명하게 추정합니다(토큰 / 문자 / 페이지 / 오디오 초 단위). 대시보드에서 카드별 배지와 프로젝트별 합계를 확인할 수 있습니다 |
| 🎨 | **프로필별 테마** | 각 프로필마다 `dark` 또는 `light` 테마를 선택할 수 있으며, 프로필과 함께 저장되어 프로필을 전환할 때마다 다시 적용됩니다 |

---

## 아키텍처 개요

<p align="center">
  <img src="public/assets/architecture-overview.webp" alt="아키텍처 개요" width="800" />
</p>

---

## 모델 활용 맵

<p align="center">
  <img src="public/assets/model-map.webp" alt="작업별 AI 모델 매핑" width="800" />
</p>

---

## 사용자 여정

<p align="center">
  <img src="public/assets/user-journey.webp" alt="학생 학습 여정" width="800" />
</p>

---

## 심층 살펴보기 — 기능

### 멀티모달 입력

EurekAI는 프로필에 따라 모더레이션이 적용되는 4가지 유형의 소스를 지원합니다(아동 및 청소년 프로필에서는 기본적으로 모더레이션 활성화):

- **파일 가져오기** — JPG, PNG 또는 PDF 파일은 Mistral OCR로 처리됩니다. 인쇄된 텍스트, 표, 손글씨를 인식하기 위해 기본적으로 **OCR 4.1**(`mistral-ocr-4-1`)을 사용하며, 설정에서 **OCR 3**(`mistral-ocr-2512`)을 선택할 수 있습니다(더 저렴하며 약 ½ 비용, 손글씨 인식 성능이 더 우수함). 또한 텍스트 파일(TXT, MD)은 직접 가져옵니다. 다중 파일 업로드는 **업로드 세션** 시스템을 사용합니다. 파일별 개별 진행률 표시, 나머지 파일을 다시 제출하지 않고 실패한 파일만 재시도, 완료 시 세션 닫기를 지원합니다. OCR은 평균 **신뢰도 점수**(`average`, `[0,1]` 범위로 클램핑, Mistral이 반환한 `averagePageConfidenceScore` 값으로 계산)를 산출하며, UI에 `high` / `medium` / `low` 등급 배지(임곗값 약 0.9 / 약 0.7)로 표시하여 스캔 품질이 낮을 경우 차단하지 않고 경고만 표시합니다. OCR을 위해 Mistral로 전송된 문서 사본은 처리가 끝나면 실패 여부와 관계없이 즉시 삭제됩니다.
- **자유 텍스트** — 원하는 콘텐츠를 직접 입력하거나 붙여넣습니다. 모더레이션이 활성화되어 있으면 저장 전에 검사를 거칩니다.
- **음성 입력** — 브라우저에서 오디오를 녹음합니다. 기본적으로 **Voxtral Mini Transcribe 2**(`voxtral-mini-2602`)로 전사하며, 설정에서 **Voxtral Mini Transcribe 3**, **Voxtral Small Transcribe 3**, **Voxtral Small Transcribe 3.1**(Mistral 프리뷰)을 선택할 수 있습니다. 인식 정확도를 최적화하기 위해 인터페이스 언어(`language`)가 모델에 전달됩니다.
- **웹 / URL** — 하나 이상의 URL을 붙여넣어 콘텐츠를 직접 스크래핑하거나(JS 페이지의 경우 Readability + Lightpanda 사용), 키워드를 입력해 Mistral 에이전트를 통해 웹 검색을 수행합니다. 하나의 입력 필드가 두 가지를 모두 처리하며, URL과 키워드는 자동으로 분리되어 각 결과가 독립적인 소스로 생성됩니다.

### AI 콘텐츠 생성

생성되는 8가지 학습 자료 유형:

| 생성기 | 모델 | 출력 |
|---|---|---|
| **요약 노트** | `mistral-large-2512` | 제목, 요약, 핵심 포인트, 어휘, 인용구, 일화 |
| **플래시카드** | `mistral-large-2512` | 소스 참조가 포함된 문답 카드 (개수 설정 가능) |
| **객관식 퀴즈** | `mistral-large-2512` | 정답이 하나인 4지선다 문항, 해설, 적응형 복습 (개수 설정 가능) |
| **빈칸 채우기** | `mistral-large-2512` | 힌트가 포함된 빈칸 완성 문장, 유연한 검증(Levenshtein) |
| **받아쓰기** | `mistral-large-2512` + Voxtral TTS | 오디오로 들려주는 핵심 단어(단어당 MP3 1개) → 키보드 입력 → 규칙 설명과 함께 엄격한 채점(악센트 기호 누락도 오답으로 처리) |
| **팟캐스트** | `mistral-large-2512` + Voxtral TTS | 2인 대화 스크립트 → MP3 오디오 |
| **일러스트** | `mistral-large-2512` 에이전트 | `image_generation` 도구를 통한 교육용 이미지 |
| **음성 퀴즈** | `mistral-large-2512` + Voxtral TTS + STT | TTS 질문 → STT 답변 → AI 검증 |

### AI 채팅 튜터

수업 문서 전체에 접근할 수 있는 대화형 튜터:

- `mistral-large-2512` 사용
- **도구 호출**: 대화 중에 요약 노트, 플래시카드, 퀴즈 또는 빈칸 채우기를 생성할 수 있음
- 강좌당 50개 메시지 기록 유지
- 프로필에 모더레이션이 활성화된 경우: 메시지를 검사하며, 신고된 소스, 검사에 실패한 소스, 아직 검사되지 않은 소스는 컨텍스트와 도구에서 제외됩니다(실패했거나 아직 검사되지 않은 소스의 검사는 먼저 다시 실행되며 최대 5초 대기).

### 자동 라우터

라우터는 `mistral-small-latest`을 사용해 소스 콘텐츠를 분석하고 사용 가능한 8가지 생성기 중 가장 적합한 항목을 제안합니다. 인터페이스는 먼저 분석 단계를 보여주고, 이어서 취소 가능한 개별 생성 진행 상황을 실시간으로 표시합니다.

자동 생성(Auto)은 서버에서 실행되므로 페이지를 새로고침하거나 다른 강좌를 열거나 프로필을 변경해도 계속 진행되며, 강좌당 한 번에 하나의 자동 생성만 실행됩니다(두 번째 탭은 진행 중인 작업에 연결됨). 서버는 Mistral 키당 최대 3개의 생성을 동시에 실행합니다. 완료된 각 생성마다 메시지가 표시되며, 최종 결과 요약은 한 번만 표시됩니다. 다른 강좌가 화면에 표시된 상태에서 완료되면 메시지에 해당 강좌 이름이 표시됩니다. 개별적으로 취소된 생성은 결과 요약에서 실패로 계산되지 않습니다. « 모두 취소 »를 누르면 단일 메시지와 함께 해당 강좌의 전체 일괄 작업이 중지됩니다. 자동 생성 도중 서버가 재시작되면 중단됨으로 표시되며, « 재개 » 버튼을 통해 분석을 다시 수행하지 않고 완료되지 않았던 생성 작업만 다시 시작할 수 있습니다.

탭에서 시작된 긴 생성 작업(개별 생성, 복습 노트)은 한 번에 최대 3개까지 동시에 실행되며, 이후 작업은 순서를 기다리고, 진행 중인 생성 작업이 끝나기를 기다리지 않고도 강좌를 열 수 있습니다.

### 적응형 학습

- **퀴즈 통계**: 문항별 시도 횟수 및 정확도 추적
- **퀴즈 복습**: 기존 퀴즈의 소스를 바탕으로 취약한 개념을 집중 공략하는 5~10개의 새 문항 생성(모더레이션 가드는 동일한 소스에 적용됨)
- **학습 지침 감지**: 학습 목표 지침("...을(를) 알면 이 수업을 이해한 것이다")을 감지하여 호환되는 텍스트 생성기(요약 노트, 플래시카드, 퀴즈, 빈칸 채우기)에서 우선적으로 반영합니다. 모더레이션이 활성화되어 있으면 감지는 소스 검증이 끝날 때까지 대기하며 안전하다고 판단된 소스만 읽습니다. 지침은 원본 소스 목록을 유지하여, 그중 하나라도 신고되면 지침이 표시되거나 적용되지 않으며, 하나라도 삭제되면 지침이 지워집니다. 해당 작업의 비용도 합산됩니다.

### 보안 및 자녀 보호

- **4개 연령대**: 어린이(≤10세), 청소년(11-15세), 학생(16-25세), 성인(26세 이상)
- **콘텐츠 검열**: `mistral-moderation-2603` (Mistral Moderation 2)는 11개 카테고리를 제공하며, 신규 어린이/청소년 프로필의 경우 기본으로 6개 카테고리가 차단됩니다(`sexual`, `hate_and_discrimination`, `violence_and_threats`, `criminal`, `selfharm`, `jailbreaking`; 역사를 포함한 50개 수업에서 오탐 없이 측정된 후 `criminal`가 추가됨). 설정에서 프로필별로 카테고리를 사용자 지정할 수 있으며, Moderation 2에서는 기존 '위험한 콘텐츠' 카테고리가 `dangerous` + `criminal`로 분할되었습니다(기존 프로필은 자동으로 마이그레이션되며, 차단된 카테고리는 이미 가져온 소스에도 적용됩니다). 기본 안전 장치: 모델 응답으로 차단된 카테고리를 확인할 수 없는 경우 콘텐츠가 거부됩니다('검열을 사용할 수 없음'). 검열이 활성화된 상태에서는 생성과 채팅 모두에서 신고된 소스, 확인에 실패한 소스, 확인 중인 소스를 제외합니다. 한 번도 확인되지 않은 소스(검열이 비활성화되었을 때 가져왔거나 프로필에 연결된 이전 프로젝트)는 사용 전에 확인됩니다. 재시작으로 중단된 검열은 서버 키가 허용하는 경우 시작 시 재개되며, 그렇지 않은 경우 오류가 발생한 검열과 마찬가지로 프로젝트를 열거나 다음 생성 시 재개됩니다. '다시 확인' 버튼을 누르면 요청 시 검열을 다시 실행합니다. 검열이 활성화된 동안 소스가 안전하다고 판정되기 전까지는 어린이에게 콘텐츠(미리보기, 텍스트, 원본 문서)가 가려지며, 부모는 PIN을 입력해 1회 조회용으로만 표시할 수 있습니다. 음성 퀴즈의 구두 답변은 채점 전에 검열됩니다. `helpers/moderation-model.ts`에 날짜가 지정된 ID가 고정되어 있습니다: 지원 중단된 `-latest` 별칭은 더 이상 API 목록에 표시되지 않습니다.
- **보호자 PIN**: SHA-256 해시 사용, 15세 미만 프로필에 필수. IP 주소당 15분 내 최대 10회 오입력 제한(429 `rate_limited`). 프로덕션 배포 시에는 솔트를 포함한 느린 해시(Argon2id, bcrypt) 적용이 필요합니다.
- **서버 데이터**: `/output`는 프로젝트 미디어(오디오, 이미지, 가져온 파일)만 공개하며, `profiles.json`, `config.json`, `projects.json` 및 `project.json`는 절대 제공되지 않습니다.
- **채팅 제한**: 16세 미만에게는 AI 채팅이 기본 비활성화되어 있으며 보호자가 활성화할 수 있습니다.

### 멀티 프로필 시스템

- 이름, 나이, 아바타, 언어 설정을 포함한 다중 프로필
- **프로필별 음성** (`Profile.mistralVoices?: { host?, guest? }` — 각 역할은 선택 사항) — 어린이마다 고유의 팟캐스트/음성 퀴즈 음성 쌍을 설정할 수 있습니다.
- **프로필별 테마** (`Profile.theme: 'dark' | 'light'`) — 프로필 전환 시 자동 변경되며 백엔드에 저장됩니다.
- 프로젝트는 `profileId`를 통해 프로필과 연결되며, 프로필이 없는 기존 프로젝트는 해당 프로젝트를 처음 여는 프로필에 연결된 후 해당 프로필 기준으로 검열됩니다.
- 연쇄 삭제: 프로필을 삭제하면 해당 프로필의 모든 프로젝트가 함께 삭제됩니다.

### API 비용 추적

지시문 감지 및 음성 퀴즈의 구두 답변을 포함해 과금 대상이 되는 모든 Mistral 호출(채팅, OCR, STT, TTS, 에이전트)을 계측하여 사용자에게 **투명한** € 예상 비용을 제공합니다. 무료인 검열 기능은 집계되지 않습니다. 에이전트 도구 비용도 포함됩니다: 웹 검색당 $0.03, 이미지 생성당 $0.10(Mistral 요금 기준)과 해당 도구가 생성한 토큰이 포함되며, 이 토큰은 에이전트 모델의 입력 요금으로 계산됩니다.

- **단일 진실 공급원**: `helpers/pricing.ts` — 모델 접두사별 `MODEL_PRICING`(예: `mistral-large` → 입력 0.5 €/백만 토큰, 출력 1.5 €/백만 토큰), 주기적 재스크래핑을 위한 Mistral 문서 URL이 포함된 `PRICING_SOURCES`
- **지원 단위**: `tokens`, `characters` (TTS), `pages` (OCR), `audio-seconds` (STT) — `helpers/cost-calc.ts` 기반으로 변환
- **계측 파이프라인**: `helpers/tracked-client.ts` (Mistral 클라이언트 래핑) → `helpers/usage-context.ts` (AsyncLocalStorage) → `helpers/cost-calc.ts` → `helpers/cost-persist.ts` → `helpers/cost-middleware.ts` (HTTP 응답에 주입)
- **UI**: 생성별 비용 배지(`src/partials/cost-badge-gen.html`), 소스별 비용 배지(`cost-badge-src.html`), 대시보드 누적 합계(`Project.totalCost`)
- **엔드포인트**: `/generate/*` 및 `/sources/*` 응답은 반환되는 객체(`Generation` / `Source`)에 `estimatedCost`, `usage`, `costBreakdown`를 추가합니다. `POST /generate/route`는 라우팅 단독 비용을 위한 `costDelta: number` 필드를 추가하며, `POST /detect-consigne` (`{consigne, costDelta}`) 및 구두 답변 검증도 각각의 `costDelta`를 반환합니다. `GET /projects/:pid`는 `totalCost`(`costLog[]`에서 합산된 값) 및 전체 기록이 보강된 프로젝트를 반환합니다.

### TTS (Mistral Voxtral) 및 맞춤 음성

- **Mistral Voxtral TTS**: 기본 **Voxtral TTS** (`voxtral-mini-tts-2603`)와 함께 더 많은 언어의 네이티브 음성을 제공하는 Mistral 프리뷰 모델 **Voxtral TTS 3** (`voxtral-mini-tts-3-0`) 및 **Voxtral TTS 3.1** (`voxtral-mini-tts-3-1`)을 설정에서 선택할 수 있습니다. 100% Mistral 음성 합성을 사용하므로 추가 키가 필요하지 않습니다. 선택한 모델에서 지원하는 음성만 표시되며, Voxtral TTS는 Voxtral 3에서 추가된 음성을 거부합니다.
- **맞춤 음성**: 부모가 오디오 샘플을 기반으로 Mistral Voices API를 통해 직접 음성을 생성하고 진행자/게스트 역할에 지정할 수 있습니다. 그러면 팟캐스트와 음성 퀴즈가 부모의 목소리로 재생되어 아이에게 훨씬 더 몰입감 있는 경험을 제공합니다.
- 설정 가능한 두 가지 음성 역할: **진행자**(메인 내레이터) 및 **게스트**(팟캐스트 두 번째 음성)
- 설정에서 언어별로 필터링 가능한 전체 Mistral 음성 카탈로그 제공
- 재생(학습 카드, 팟캐스트, 받아쓰기 단어)은 해당 화면을 벗어나면 일시정지되며, 멈췄던 지점부터 다시 재생됩니다.
- 플래시카드 소리 내어 읽기 오디오는 처음 들을 때 생성되어 해당 생성 결과 내에 보관되므로, 다시 돌아올 때마다 새로 생성되거나 재과금되지 않습니다.
- 소스 마커(`[Source N]`)는 소리 내어 읽지 않습니다.

### 국제화

- 9개 언어로 인터페이스 제공: fr, en, es, pt, it, nl, de, hi, ar
- AI 프롬프트는 15개 언어 지원(fr, en, es, de, it, pt, nl, ja, zh, ko, ar, hi, pl, ro, sv)
- 프로필별 언어 설정 가능

---

## 기술 스택

| 계층 | 기술 | 역할 |
|---|---|---|
| **런타임** | Node.js + TypeScript 6.x | 서버 및 타입 안전성 |
| **백엔드** | Express 5.x | REST API |
| **개발 서버** | Vite 8.x (Rolldown) + tsx | HMR, Handlebars 파셜, 프록시 |
| **프론트엔드** | HTML + TailwindCSS 4.x + Alpine.js 3.x | 반응형 UI, Vite로 컴파일되는 TypeScript |
| **템플리팅** | vite-plugin-handlebars | 파셜 기반 HTML 구성 |
| **AI** | Mistral AI SDK | 채팅, OCR, STT, TTS, 에이전트, 검열 |
| **TTS** | Mistral Voxtral TTS | `voxtral-mini-tts-2603` (선택 사항으로 Voxtral TTS 3 및 3.1), 내장 음성 합성 |
| **아이콘** | Lucide 1.x | SVG 아이콘 라이브러리 |
| **웹 스크래핑** | Readability + linkedom | 웹 페이지 본문 추출(Firefox Reader View 기술) |
| **헤드리스 브라우저** | Lightpanda | JS/SPA 페이지용 초경량 헤드리스 브라우저(Zig + V8) — 스크래핑 폴백 |
| **마크다운** | Marked | 채팅 내 마크다운 렌더링 |
| **파일 업로드** | Multer 2.x | 멀티파트 폼 처리 |
| **오디오** | ffmpeg-static | 오디오 세그먼트 병합 |
| **테스트** | Vitest | 단위 테스트 — SonarCloud로 커버리지 측정 |
| **영속성** | JSON 파일 | 별도 의존성 없는 저장소 |

---

## 모델 레퍼런스

| 모델 | 용도 | 선정 이유 |
|---|---|---|
| `mistral-large-2512` (Large 3, 기본 고정) | 요약 노트, 플래시카드, 팟캐스트, 퀴즈, 빈칸 채우기, 채팅, 음성 퀴즈 검증, 이미지 에이전트, 웹 검색 에이전트, 지시문 감지 | 다국어 지원 및 지시 이행 성능 최우수. `mistral-large-latest` 별칭이 2026년 11월부터 생성 속도가 너무 느린 Large 4를 제공하므로 고정함(Large 3는 30/04/2027 종료 예정) |
| `mistral-5-0-flash` / `mistral-5-0-nano` (Mistral 5 Flash 및 Nano, 선택 사항, 프리뷰) | 설정에서 선택 시 모든 생성 및 채팅 | 더 저렴한 비용(100만 토큰당 $0.21 / $0.60 및 $0.105 / $0.30). 추론이 항상 활성화되어 출력 토큰으로 과금됨. Mistral 프리뷰 모델로 데이터 수집 거부 불가 |
| `mistral-ocr-4-1` (OCR 4.1, 기본) | 문서 OCR | 인쇄 텍스트, 표, 손글씨 인식(1000페이지당 $4) |
| `mistral-ocr-2512` (OCR 3, 선택 사항) | 문서 OCR | 설정에서 선택 가능, 더 저렴하며(1000페이지당 $2) 손글씨 인식률이 더 우수함 |
| `voxtral-mini-2602` (Voxtral Mini Transcribe 2, 기본) | 음성 인식 (STT) | 음성 입력 및 음성 퀴즈의 구두 답변(분당 $0.003) |
| `voxtral-mini-transcribe-3-0` / `voxtral-small-transcribe-3-0` (Transcribe 3, 선택 사항, 프리뷰) | 음성 인식 (STT) | 설정에서 선택 가능(분당 $0.0035 및 $0.004) |
| `voxtral-small-transcribe-3-1` (Small Transcribe 3.1, 선택 사항, 프리뷰) | 음성 인식 (STT) | 설정에서 선택 가능(분당 $0.004) |
| `voxtral-mini-tts-2603` (Voxtral TTS, 기본) | 음성 합성 (TTS) | 팟캐스트, 음성 퀴즈, 받아쓰기, 소리 내어 읽기(백만 자당 $16) |
| `voxtral-mini-tts-3-0` / `voxtral-mini-tts-3-1` (Voxtral TTS 3 및 3.1, 선택 사항, 프리뷰) | 음성 합성 (TTS) | 설정에서 선택 가능, 더 많은 언어의 네이티브 음성(백만 자당 $13) |
| `mistral-moderation-2603` | 콘텐츠 검열 | 어린이/청소년 프로필에서 6개 카테고리 차단(`jailbreaking` 포함) |
| `mistral-small-latest` | 자동 라우터 | 라우팅 결정을 위한 빠른 콘텐츠 분석 |

모바일에서는 닫힌 드롭다운 메뉴에서 잘려 보이던 부분을 보완하기 위해 설정의 각 선택기 아래에 선택한 모델의 전체 라벨(가격, '추천' 또는 '프리뷰')이 표시됩니다.

---

## 빠른 시작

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

> **참고**: Mistral Voxtral TTS가 유일한 TTS 제공자이므로 `MISTRAL_API_KEY` 외에 추가 키가 필요하지 않습니다.

> **사용자 입력 API 키**: `MISTRAL_API_KEY`는 이제 **선택 사항**입니다. 키가 없어도 앱은 정상 실행되며, 각 사용자에게 인터페이스에서 **자신만의 Mistral 키**를 입력하도록 안내합니다. 키는 **브라우저에 저장**되며(보안 컨텍스트에서 Web Crypto + IndexedDB로 암호화) 요청 시마다 전송될 뿐 **서버에는 절대 저장되지 않습니다**. 우선순위: 프로필 키 > 브라우저 전역 키 > `MISTRAL_API_KEY` (환경 변수). `EUREKAI_REQUIRE_USER_KEY=true`를 설정하면 모든 사용자가 자신의 키를 제공해야 합니다(환경 변수의 키는 사전 로드용으로만 사용됨).

> **로컬 HTTPS(태블릿/LAN)**: `localhost`는 이미 보안 컨텍스트입니다. LAN(태블릿) 액세스를 위해서는 로컬 인증서를 생성하고 HTTPS를 활성화하세요. 그러면 브라우저가 저장할 키를 암호화할 수 있으며 전송 중에도 키가 암호화됩니다:
> ```bash
> ./scripts/gen-cert.sh 192.168.1.42   # mkcert si dispo, sinon openssl self-signed
> export HTTPS_KEY=certs/key.pem HTTPS_CERT=certs/cert.pem
> npm run dev                          # Express + Vite en HTTPS
> ```

### 환경 변수

| 변수 | 필수 여부 | 기본값 | 역할 |
|---|---|---|---|
| `MISTRAL_API_KEY` | 선택 | — | Mistral API 키(채팅, OCR, STT, Voxtral TTS, 에이전트, 검열). 없을 경우 사용자가 앱에서 직접 키 입력(브라우저에 저장, 서버 저장 안 함) |
| `EUREKAI_REQUIRE_USER_KEY` | 선택 | `false` | `true` → AI 요청 시 `MISTRAL_API_KEY` 폴백 비활성화(각 사용자가 반드시 자신의 키를 제공해야 함). 외부 노출 인스턴스에서 유용 |
| `HTTPS_KEY` / `HTTPS_CERT` | 선택 | — | TLS 키/인증서 경로(`scripts/gen-cert.sh` 참고) → Express와 Vite가 HTTPS로 서비스(LAN/태블릿 보안 컨텍스트) |
| `PORT` | 선택 | `3000` | Express 백엔드 HTTP 포트 |
| `NODE_ENV` | 선택 | `development` | `production`인 경우 Express가 `dist/`에서 프론트엔드 제공(그 외에는 `public/`) |
| `SONAR_TOKEN` | 선택 (CI) | — | SonarCloud GitHub Actions 워크플로에서만 사용됨 |

### 테스트, 코드 품질 및 기여

```bash
npm test                # vitest (déclenche pretest : typecheck + lint:complexity + lint:ci + lint:deadcode)
npm run test:coverage   # couverture vitest
npm run lint            # ESLint + typescript-eslint + sonarjs
npm run lint:fix        # auto-fix
npm run format          # prettier
npm run security        # Opengrep (SAST local) — bloque sur finding ERROR
```

**Git 훅(Husky)**: `pre-commit`은 `scripts/pre-commit-fast.sh` (충돌, 대용량 파일, shellcheck), `lint-staged`, 그리고 `npm test` 순서로 실행합니다. `pre-push`는 먼저 차단 검사인 `npm audit` (전이적 의존성을 포함해 `critical` 수준 이상의 취약점이 있는 패키지가 하나라도 있으면 차단, `scripts/audit-verdict.mjs` 참고)를 실행한 뒤 `npm run security`를 실행합니다. 각 훅은 단계 중 하나라도 실패하면 즉시 커밋/푸시를 차단합니다.

**외부 도구(애플리케이션 실행에는 선택 사항이지만 `pretest` 및 `npm run security`에는 필수)**:

```bash
# Lizard (Python) pour lint:complexity (CCN > 8 sur l'allowlist)
pipx install lizard          # ou : pipx run lizard

# Opengrep (binaire standalone ~40 Mo) pour npm run security
./scripts/install-opengrep.sh   # installe dans ~/.local/bin/
```

이 도구들이 없으면 `npm test`가 `pretest` 단계(lizard 누락)에서 실패하고 `npm run security`도 실패(opengrep 누락)합니다. 이 경우 Husky 훅이 커밋/푸시를 차단합니다.

---

## 컨테이너 배포

이미지는 **GitHub Container Registry**에 게시됩니다:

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

> **`:U`**: 볼륨 권한을 자동으로 조정하는 Podman rootless 플래그입니다.

```bash
# Build local
podman build -t eurekai -f Containerfile .

# Publier sur ghcr.io (mainteneurs)
./scripts/publish-ghcr.sh
```

---

## 프로젝트 구조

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

> **코드에 기여하는 AI 에이전트용 안내**: 상세한 아키텍처 컨텍스트, 필수 규칙(오류 코드, 비용 추적, 그리고 모델이 출력에 복사할 수 있으므로 문서 유형과 같은 메타 단어를 포함하지 않는 프롬프트 규칙), 알려진 주의 사항(Lizard CCN, Opengrep, Codacy/Semgrep 마이그레이션)을 확인하려면 [`CLAUDE.md`](CLAUDE.md)(공통 규칙, 색인) 및 읽거나 수정하는 파일에 따라 필요 시 로드되는 [`.claude/rules/`](.claude/rules/)의 세부 규칙을 참조하세요.

---

## API 레퍼런스

### 설정
| 메서드 | 엔드포인트 | 설명 |
|---|---|---|
| `GET` | `/api/config` | 현재 설정 |
| `PUT` | `/api/config` | 설정 변경(모델, 음성, TTS 모델) |
| `GET` | `/api/config/status` | API 상태: `mistral` (Mistral 키 설정됨), `ttsAvailable` (`mistral`의 별칭, Mistral Voxtral이 유일한 TTS 제공자) |
| `POST` | `/api/config/reset` | 기본 설정으로 초기화 |
| `GET` | `/api/config/voices` | Mistral TTS 음성 목록 조회(선택 사항 `?lang=fr`) |
| `GET` | `/api/moderation-categories` | 사용 가능한 검열 카테고리 + 연령대별 기본값 |
| `POST` | `/api/providers/mistral/validate` | 사용자가 입력한 Mistral 키 검증 — 항상 200 `{status}` (`ok`/`invalid`/`quota`/`network`/`missing`), env 폴백 없음 |

### 프로필
| 메서드 | 엔드포인트 | 설명 |
|---|---|---|
| `GET` | `/api/profiles` | 모든 프로필 목록 조회 |
| `POST` | `/api/profiles` | 프로필 생성 |
| `PUT` | `/api/profiles/:id` | 프로필 수정(15세 미만 PIN 필수, 15분 내 PIN 10회 오입력 시 → 429 `rate_limited`) |
| `DELETE` | `/api/profiles/:id` | 프로필 삭제 + 연쇄 프로젝트 삭제 `{pin?}` → `{ok, deletedProjects}` |

### 프로젝트
| 메서드 | 엔드포인트 | 설명 |
|---|---|---|
| `GET` | `/api/projects` | 프로젝트 목록 조회(선택 사항 `?profileId=`) |
| `POST` | `/api/projects` | 프로젝트 생성 `{name, profileId}` |
| `GET` | `/api/projects/:pid` | 프로젝트 상세 정보; `?profileId=`는 프로필이 없는 프로젝트를 여는 프로필에 연결 |
| `PUT` | `/api/projects/:pid` | 이름 변경 `{name}` |
| `DELETE` | `/api/projects/:pid` | 프로젝트 삭제 |
| `GET` | `/api/projects/:pid/events` | 생성 상태 전환(`completed`/`failed`/`cancelled`) 실시간 SSE 스트림(`event: generation`) + keep-alive 하트비트 |

### 소스
| 메서드 | 엔드포인트 | 설명 |
|---|---|---|
| `POST` | `/api/projects/:pid/sources/upload` | 멀티파트 파일 가져오기(JPG/PNG/PDF는 OCR, TXT/MD는 직접 읽기) |
| `POST` | `/api/projects/:pid/sources/text` | 자유 텍스트 `{text}` |
| `POST` | `/api/projects/:pid/sources/voice` | STT 음성(멀티파트 오디오) |
| `POST` | `/api/projects/:pid/sources/websearch` | URL 스크래핑 또는 웹 검색 `{query}` — 소스 배열 반환; 모든 주소가 거부되면(내부 네트워크) 422 `url_blocked`, 생성된 소스가 없으면 502 `all_sources_failed` |
| `POST` | `/api/projects/:pid/sources/moderate` | 대기 중이거나 오류 상태인 모더레이션 재개 `{sourceIds?}` (호출당 최대 10개, 대기 ≤ 10초) → `{sources: [{id, moderation}]}` |
| `DELETE` | `/api/projects/:pid/sources/:sid` | 소스와 가져온 파일 및 이에 의존하는 지침 삭제 → `{ok, consigne}` |
| `POST` | `/api/projects/:pid/moderate` | 모더레이션 `{text}` |
| `POST` | `/api/projects/:pid/detect-consigne` | 복습 지침 감지(검증된 소스만 대상) → `{consigne, costDelta}` |

### 생성
| 메서드 | 엔드포인트 | 설명 |
|---|---|---|
| `POST` | `/api/projects/:pid/generate/summary` | 복습 요약 시트 |
| `POST` | `/api/projects/:pid/generate/flashcards` | 플래시카드 |
| `POST` | `/api/projects/:pid/generate/quiz` | 객관식 퀴즈(4지선다, 정답 1개) |
| `POST` | `/api/projects/:pid/generate/fill-blank` | 빈칸 채우기 |
| `POST` | `/api/projects/:pid/generate/dictation` | 받아쓰기(단어 + 예문 + 규칙, 단어당 TTS 오디오 1개; 자동 라우터에서도 제안됨) |
| `POST` | `/api/projects/:pid/generate/podcast` | 팟캐스트 |
| `POST` | `/api/projects/:pid/generate/image` | 일러스트레이션 |
| `POST` | `/api/projects/:pid/generate/quiz-vocal` | 음성 퀴즈 |
| `POST` | `/api/projects/:pid/generate/quiz-review` | 맞춤형 복습 `{generationId, weakQuestions}` |
| `POST` | `/api/projects/:pid/generate/remediation-summary` | 퀴즈에서 틀린 문제에 집중한 리마인더 시트 `{generationId, weakQuestions}` — 퀴즈 화면의 보충 학습 버튼에서 `quiz-review`과(와) 병렬로 호출됨 |
| `POST` | `/api/projects/:pid/generate/route` | 라우팅 분석(실행할 생성기 계획) — `{plan, costDelta}` 반환(라우팅 단독 비용) |
| `POST` | `/api/projects/:pid/generate/auto/start` | 서버 측 Auto 배치 실행 `{runId, …}` : 즉시 202 응답 후 백그라운드에서 분석 및 단계 실행, Mistral 키당 최대 3단계 동시 실행; 페이지를 새로고침해도 배치는 계속 진행됨. 이 강좌에서 이미 배치가 실행 중인 경우 409 `auto_busy` |
| `POST` | `/api/projects/:pid/generate/auto/resume` | 서버 재시작으로 중단된 Auto 배치 재개 `{runId}` : 분석을 다시 실행하지 않고 이 요청의 키로 중단된 단계부터 다시 시작(202 응답) |
| `GET` | `/api/projects/:pid/auto-runs/:runId` | Auto 배치 상태: 분석, 단계 및 각 단계의 결과 |
| `POST` | `/api/projects/:pid/auto-runs/:runId/cancel` | 전체 Auto 배치 취소(개별 단계는 일반 생성과 동일하게 취소) |

모든 생성 라우트는 `{sourceIds?, lang?, ageGroup?, count?, useConsigne?}`을(를) 허용합니다. 알 수 없는 `ageGroup`이거나 유효한 언어 코드가 아닌 `lang`(예상 값: `fr`, `pt-BR`…)인 경우 AI 호출 전에 400 `invalid_input`을(를) 반환합니다. `quiz-review` 및 `remediation-summary`에는 추가로 `{generationId, weakQuestions}`이(가) 필요하며 원본 퀴즈의 소스를 대상으로 합니다.

### 생성 CRUD
| 메서드 | 엔드포인트 | 설명 |
|---|---|---|
| `POST` | `/api/projects/:pid/generations/:gid/quiz-attempt` | 퀴즈 답변 제출 `{answers}` |
| `POST` | `/api/projects/:pid/generations/:gid/fill-blank-attempt` | 빈칸 채우기 답변 제출 `{answers}` |
| `POST` | `/api/projects/:pid/generations/:gid/dictation-attempt` | 받아쓰기 답변 제출 `{answers}` (엄격한 서버 채점) |
| `POST` | `/api/projects/:pid/generations/:gid/vocal-answer` | 구술 답변 확인(오디오 + questionIndex); 구술 답변은 확인 전에 모더레이션되며(거부 시: 400 `quiz.answerBlocked`), 비용은 `costDelta`(으)로 반환됨 |
| `POST` | `/api/projects/:pid/generations/:gid/read-aloud` | TTS 음성 읽기(요약 시트/플래시카드) |
| `POST` | `/api/projects/:pid/generations/:gid/cancel` | 진행 중인 생성 취소(pending 상태를 취소하는 유일한 경로) |
| `PUT` | `/api/projects/:pid/generations/:gid` | 이름 변경 `{title}` |
| `DELETE` | `/api/projects/:pid/generations/:gid` | 생성 항목 및 관련 미디어(오디오, 이미지) 삭제 |

### 채팅
| 메서드 | 엔드포인트 | 설명 |
|---|---|---|
| `GET` | `/api/projects/:pid/chat` | 채팅 기록 조회 |
| `POST` | `/api/projects/:pid/chat` | 메시지 전송 `{message, lang, ageGroup, useConsigne?}` |
| `DELETE` | `/api/projects/:pid/chat` | 채팅 기록 삭제 |

---

## 아키텍처 결정

| 결정 | 근거 |
|---|---|
| **React/Vue 대신 Alpine.js** | 최소한의 풋프린트, Vite로 컴파일되는 TypeScript 기반의 가벼운 반응성. 속도가 중요한 해커톤에 완벽합니다. |
| **JSON 파일 기반 영속성** | 의존성 제로, 즉시 시작 가능. 데이터베이스 설정 없이 바로 실행할 수 있습니다. |
| **Vite + Handlebars** | 두 기술의 장점 결합: 개발용 빠른 HMR, 코드 구성을 위한 HTML 파셜(partials), Tailwind JIT. |
| **중앙 집중식 프롬프트** | 모든 AI 프롬프트를 `prompts.ts`에 집중 배치 — 언어/연령대별로 쉽게 반복 개선, 테스트 및 조정 가능합니다. |
| **다중 생성 시스템** | 각 생성 항목은 고유 ID를 가진 독립 객체입니다 — 강좌당 여러 개의 요약 시트, 퀴즈 등을 생성할 수 있습니다. |
| **연령별 맞춤 프롬프트** | 어휘, 복잡도, 어조가 다른 4개 연령대 — 동일한 콘텐츠도 학습자에 따라 다르게 가르칩니다. |
| **Agent 기반 기능** | 이미지 생성과 웹 검색은 임시 Mistral Agent를 사용합니다 — 자동 정리 기능을 갖춘 깔끔한 수명 주기를 제공합니다. |
| **지능형 URL 스크래핑** | 단일 입력 필드에서 URL과 키워드를 함께 입력 가능 — URL은 Readability(정적 페이지)로 스크래핑하고 Lightpanda(JS/SPA 페이지)로 폴백하며, 키워드는 Mistral web_search Agent를 트리거합니다. 각 결과는 독립적인 소스로 생성됩니다. |
| **100% Mistral TTS** | Mistral Voxtral TTS(`MISTRAL_API_KEY` 외 추가 키 불필요) — 비용 산정 체계 및 언어별 음성 선택에 통합된 음성 합성 기능입니다. |

---

## 크레딧 및 감사의 말

- **[Mistral AI](https://mistral.ai)** — AI 모델(Large, OCR, Voxtral STT, Voxtral TTS, Moderation, Small) + Worldwide Hackathon
- **[Alpine.js](https://alpinejs.dev)** — 경량 반응형 프레임워크
- **[TailwindCSS](https://tailwindcss.com)** — 유틸리티 우선 CSS 프레임워크
- **[Vite](https://vitejs.dev)** — 프론트엔드 빌드 도구
- **[Lucide](https://lucide.dev)** — 아이콘 라이브러리
- **[Marked](https://marked.js.org)** — Markdown 파서
- **[Readability](https://github.com/mozilla/readability)** — 웹 콘텐츠 추출(Firefox Reader View 기술)
- **[Lightpanda](https://lightpanda.io)** — JS/SPA 페이지 스크래핑용 초경량 헤드리스 브라우저
- **[Luciole](https://luciole-vision.com)** — 저시력 독자를 위해 설계된 글꼴, © Laurent Bourcellier & Jonathan Perez, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (프로필의 ‘읽기 편의성’ 옵션)

Mistral AI Worldwide Hackathon(2026년 3월) 기간 중 시작되었으며, [Claude Code](https://code.claude.com/), [Codex](https://openai.com/codex/) 및 [Gemini CLI](https://geminicli.com/)를 통해 AI로 전적으로 개발되었습니다.

---

## 작성자

**Julien LS** — [contact@jls42.org](mailto:contact@jls42.org)

## 라이선스

[AGPL-3.0](LICENSE) — Copyright (C) 2026 Julien LS

**gemini-4-hydrogen-high를 사용하여 프랑스어에서 한국어로 번역된 글.**
