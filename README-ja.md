<p align="center">
  <img src="public/assets/logo.webp" alt="EurekAI ロゴ" width="120" />
</p>

<h1 align="center">EurekAI</h1>

<p align="center">
  <strong>あらゆるコンテンツをインタラクティブな学習体験に変換 — <a href="https://mistral.ai">Mistral AI</a> を活用。</strong>
</p>

<p align="center">
  <a href="README-en.md">🇬🇧 English</a> · <a href="README-es.md">🇪🇸 Español</a> · <a href="README-pt.md">🇧🇷 Português</a> · <a href="README-de.md">🇩🇪 Deutsch</a> · <a href="README-it.md">🇮🇹 Italiano</a> · <a href="README-nl.md">🇳🇱 Nederlands</a> · <a href="README-ar.md">🇸🇦 العربية</a><br>
  <a href="README-hi.md">🇮🇳 हिन्दी</a> · <a href="README-zh.md">🇨🇳 中文</a> · <a href="README-ja.md">🇯🇵 日本語</a> · <a href="README-ko.md">🇰🇷 한국어</a> · <a href="README-pl.md">🇵🇱 Polski</a> · <a href="README-ro.md">🇷🇴 Română</a> · <a href="README-sv.md">🇸🇪 Svenska</a>
</p>

<p align="center">
  <a href="https://www.youtube.com/watch?v=_b1TQz2leoI"><img src="https://img.shields.io/badge/▶️_Voir_la_démo-YouTube-red?style=for-the-badge&logo=youtube" alt="YouTube デモ"></a>
</p>

<h4 align="center">📊 コード品質</h4>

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

## 開発の背景 — なぜ EurekAI なのか？

**EurekAI** は [Mistral AI Worldwide Hackathon](https://luma.com/mistralhack-online)（[公式サイト](https://worldwide-hackathon.mistral.ai/)）（2026年3月）で誕生しました。テーマを探す中で思いついたのは、とても身近な体験でした。普段から娘と一緒にテスト勉強をしており、AI を使えばもっと楽しくインタラクティブに学習できるはずだと考えたのです。

目指したのは、**あらゆる入力**（授業の写真、コピー＆ペーストしたテキスト、音声録音、Web 検索）を取り込み、**復習ノート、フラッシュカード、クイズ、ポッドキャスト、穴埋め問題、イラストなど**に変換することです。これらすべてをフランスの企業である Mistral AI のモデルで動かすことで、EurekAI はフランス語で学ぶ生徒にも自然とフィットするソリューションになっています。

[最初のプロトタイプ](https://github.com/jls42/worldwide-hackathon.mistral.ai)はハッカソン中の48時間で、Mistral のサービス上に構築された概念実証として作成されました。この時点ですでに動作していましたが、機能は限定的でした。その後 EurekAI は本格的なプロジェクトへと発展し、穴埋め問題、演習間のナビゲーション、Web スクレイピング、設定可能な保護者向けモデレーション、徹底的なコードレビューなどが加わりました。コードはすべて AI によって生成されており、主に [Claude Code](https://code.claude.com/) を使用し、一部で [Codex](https://openai.com/codex/) と [Gemini CLI](https://geminicli.com/) の支援を受けています。

---

## 概要

<p align="center">
  <img src="docs/screenshots/eurekai-tour.gif" alt="EurekAI ガイドツアー：ソース、復習ノート、クイズ、フラッシュカード、イラスト" width="820" />
</p>

| | |
|---|---|
| ![ダッシュボード](docs/screenshots/dashboard.webp)<br>**ダッシュボード** — 最近の生成履歴、カードごとの推定コストとプロジェクト合計、「Auto — Magie !」ボタン | ![ソース](docs/screenshots/sources.webp)<br>**ソース** — 写真/PDF/テキスト/音声/Web のインポート、ワンクリック生成、学習指示の検出 |

インポートされた各ソースには、[OCR 信頼度スコア、モデレーション状態、推定コスト](docs/screenshots/sources-list.webp)が表示されます。

### 動作中のコンポーネント

| | |
|---|---|
| ![復習ノート](docs/screenshots/notes.gif)<br>**復習ノート** — 重要ポイント、語彙、出典付き引用、セクションごとの音声読み上げ | ![クイズ](docs/screenshots/quiz.gif)<br>**選択式クイズ** — 各問につき正解は1つ、解説付きの即時フィードバック、ステップごとのナビゲーション |
| ![フラッシュカード](docs/screenshots/flashcards.gif)<br>**フラッシュカード** — カードをめくって「知っていた / 知らなかった」を自己評価 | ![穴埋め問題](docs/screenshots/fillblank.gif)<br>**穴埋め問題** — リクエストに応じたヒント表示、柔軟な正誤判定 |
| ![ディクテーション](docs/screenshots/dictation.gif)<br>**ディクテーション** — 音声で読み上げられた単語を1文字単位で厳密に添削 | ![音声クイズ](docs/screenshots/vocal-quiz.gif)<br>**音声クイズ** — 問題の音声読み上げ、マイクでの口頭回答 |
| ![ポッドキャスト](docs/screenshots/podcast.gif)<br>**ポッドキャスト** — 2人の音声によるミニポッドキャスト、閲覧可能な対話スクリプト | ![イラスト](docs/screenshots/illustrations.gif)<br>**イラスト** — Agent によって生成される教育用画像 |
| ![AIチューター](docs/screenshots/chat.gif)<br>**AIチューター** — コース資料に基づいたチャット、解説付き回答、クイズやフラッシュカードの生成も可能 | |

### はじめに

| | |
|---|---|
| ![プロフィール選択](docs/screenshots/login.gif)<br>**プロフィール選択** — 子どもごとに専用のスペース、アバター、言語を設定 | ![プロフィール作成](docs/screenshots/profile-create.gif)<br>**プロフィール作成** — 年齢、アバター、15歳未満向けの保護者用 PIN |
| ![コース作成](docs/screenshots/course.gif)<br>**コース作成** — 1つの単元につき1つのプロジェクトを作成し、ソースを追加可能 | ![設定](docs/screenshots/settings.gif)<br>**設定** — API ステータス、料金表示付きの AI モデル選択 |

---

## 機能一覧

| | 機能 | 説明 |
|---|---|---|
| 📷 | **ファイルインポート** | 授業資料をインポート — 写真、PDF（平均信頼度スコアと `high`/`medium`/`low` ティア付きの Mistral OCR 経由）、またはテキストファイル（TXT、MD）。ファイル単位の再試行と個別進捗表示を備えたアップロードセッションに対応 |
| 📝 | **テキスト入力** | 任意のテキストを直接入力または貼り付け |
| 🎤 | **音声入力** | 音声を録音 — Voxtral STT が声を文字起こし |
| 🌐 | **Web / URL** | URL を貼り付けて直接スクレイピング（Readability + Lightpanda）、またはキーワードを入力して Mistral web_search Agent で検索 |
| 📄 | **復習ノート** | 重要ポイント、語彙、引用、豆知識を備えた構造化ノート |
| 🃏 | **フラッシュカード** | インタラクティブな Q&A カード、対話形式の音声読み上げ |
| ❓ | **選択式クイズ** | 正解が1つの4択問題、誤答に対するアダプティブ復習（問題数設定可能） |
| ✏️ | **穴埋め問題** | ヒントと柔軟な正誤判定を備えた穴埋め演習 |
| 🔤 | **ディクテーション** | インポートしたリストから単語を音声読み上げ（Voxtral TTS）、キーボード入力、スペル規則の解説付き1文字単位の厳密添削 |
| 🎙️ | **ポッドキャスト** | 2人の声による音声ミニポッドキャスト — デフォルトの Mistral 音声またはカスタム音声（保護者など！） |
| 🖼️ | **イラスト** | Mistral Agent が生成する教育用画像 |
| 🗣️ | **音声クイズ** | 問題の音声読み上げ（カスタム音声対応）、口頭回答、AI による正誤判定 |
| 💬 | **AIチューター** | ツール呼び出しに対応した、コース資料に基づくコンテキストチャット |
| 🧠 | **自動ルーター** | `mistral-small-latest` ベースのルーターがコンテンツを分析し、利用可能な8種類のジェネレーターから最適な組み合わせを提案 |
| 🔁 | **コース間の継続処理** | インポート、自動生成、マイク録音、チャット、Web 検索、音声読み上げは別のコースを開いても元のコースで継続実行され、完了時にはコース名を通知 |
| 🔒 | **ペアレンタルコントロール** | プロフィールごとに設定可能なモデレーション（カテゴリカスタマイズ可）、保護者用 PIN、チャット制限 |
| 🌍 | **多言語対応** | 9言語の UI に対応。プロンプト経由で15言語での AI 生成を制御可能 |
| 🔊 | **音声読み上げ** | Mistral Voxtral TTS を使用して復習ノートやフラッシュカード（質問/回答の対話）を音声で再生 |
| 💶 | **API コスト追跡** | 各生成およびソースの推定 € コストを透明に表示（トークン / 文字数 / ページ数 / 音声秒数）。カードごとのバッジとプロジェクト合計をダッシュボードに表示 |
| 🎨 | **プロフィール別テーマ** | 各プロフィールで `dark` または `light` テーマを選択可能 — プロフィールごとに保存され、切り替え時に自動適用 |

---

## アーキテクチャ概要

<p align="center">
  <img src="public/assets/architecture-overview.webp" alt="アーキテクチャ概要" width="800" />
</p>

---

## モデル使用マップ

<p align="center">
  <img src="public/assets/model-map.webp" alt="AIモデルとタスクのマッピング" width="800" />
</p>

---

## ユーザージャーニー

<p align="center">
  <img src="public/assets/user-journey.webp" alt="学習者のユーザージャーニー" width="800" />
</p>

---

## 詳細解説 — 機能について

### マルチモーダル入力

EurekAI は4種類のソースに対応しており、プロフィールに応じてモデレーションが行われます（子ども・ティーン向けプロフィールではデフォルトで有効）：

- **ファイルインポート** — Mistral OCR で処理される JPG、PNG、PDF ファイル（デフォルトは **OCR 4.1**（`mistral-ocr-4-1`）、設定で **OCR 3**（`mistral-ocr-2512`）を選択可能 — より低コスト（約1/2）で手書き文字の認識に優れます）により、印刷テキスト、表、手書き文字を認識します。またはテキストファイル（TXT、MD）を直接インポートします。複数ファイルのアップロードでは**アップロードセッション**システムを採用し、ファイルごとの進捗表示、他のファイルを再送信せずに失敗したファイルのみを再試行、完了後のセッション終了が可能です。OCR は Mistral が返す `averagePageConfidenceScore` から算出され `[0,1]` にクランプされた平均**信頼度スコア**（`average`）を提供し、UI 上に `high` / `medium` / `low` のティアバッジ（しきい値 ~0.9 / ~0.7）として表示して、スキャン品質が低い場合に処理をブロックせず警告を出します。OCR のために Mistral に送信されたドキュメントのコピーは、処理完了後（失敗時を含む）に即座に削除されます。
- **フリーテキスト** — 任意のコンテンツを入力または貼り付けます。モデレーションが有効な場合は保存前に検査されます。
- **音声入力** — ブラウザで音声を録音します。デフォルトでは **Voxtral Mini Transcribe 2**（`voxtral-mini-2602`）で文字起こしされ、設定で **Voxtral Mini Transcribe 3**、**Voxtral Small Transcribe 3**、**Voxtral Small Transcribe 3.1**（Mistral プレビュー版）を選択できます。認識精度を最適化するため、インターフェースの言語がモデルに渡されます（`language`）。
- **Web / URL** — 1つまたは複数の URL を貼り付けてコンテンツを直接スクレイピング（Readability、JS ページには Lightpanda を使用）するか、キーワードを入力して Mistral Agent による Web 検索を行います。単一の入力欄で両方を受け付け、URL とキーワードは自動的に分離され、それぞれの結果が独立したソースとして作成されます。

### AI コンテンツ生成

生成される学習教材は8種類です：

| ジェネレーター | モデル | 出力 |
|---|---|---|
| **復習ノート** | `mistral-large-2512` | タイトル、要約、重要ポイント、語彙、引用、豆知識 |
| **フラッシュカード** | `mistral-large-2512` | ソース参照付きの Q&A カード（枚数設定可能） |
| **選択式クイズ** | `mistral-large-2512` | 正解が1つの4択問題、解説、アダプティブ復習（問題数設定可能） |
| **穴埋め問題** | `mistral-large-2512` | ヒント付きの穴埋め文、柔軟な正誤判定（Levenshtein） |
| **ディクテーション** | `mistral-large-2512` + Voxtral TTS | 重要単語の音声読み上げ（1語につき1つの MP3）→ キーボード入力 → ルール解説付きの厳密な添削（アクセント記号の抜けも誤りとして判定） |
| **ポッドキャスト** | `mistral-large-2512` + Voxtral TTS | 2人の音声用スクリプト → MP3 音声 |
| **イラスト** | Agent `mistral-large-2512` | `image_generation` ツールを用いた教育用画像 |
| **音声クイズ** | `mistral-large-2512` + Voxtral TTS + STT | TTS による問題読み上げ → STT による回答認識 → AI による正誤判定 |

### チャットによる AI チューター

コース資料全体にアクセスできる対話型チューター：

- `mistral-large-2512` を使用
- **ツール呼び出し**：会話中に復習ノート、フラッシュカード、クイズ、穴埋め問題を生成可能
- コースごとに50件のメッセージ履歴を保持
- プロフィールでモデレーションが有効な場合：メッセージが検査され、フラグが立てられたソース、検査に失敗したソース、未検査のソースはコンテキストおよびツールから除外されます（検査失敗または未検査のソースはまず最大5秒間で再検査が行われます）

### 自動ルーター

ルーターは `mistral-small-latest` を使用してソースの内容を分析し、利用可能な8種類の中から最適なジェネレーターを提案します。UI には進捗がリアルタイムで表示され、まず分析フェーズが実行された後、キャンセル可能な個別の生成処理が進みます。

自動生成（Auto）はサーバー上で実行されるため、ページを再読み込みしたり、別のコースを開いたり、プロフィールを切り替えたりしても処理は継続します。1つのコースにつき同時に実行される Auto は1つのみです（2つ目のタブを開いた場合は実行中の処理に合流します）。サーバーは Mistral キー1つあたり最大3件の生成を同時に実行します。各生成が完了するたびにメッセージが表示され、最終結果のサマリーが1回だけ表示されます。別のコースを表示している間に完了した場合、メッセージには対象のコース名が表示されます。個別にキャンセルされた生成は、サマリー上で失敗としてカウントされません。「すべてキャンセル」を実行するとコースのバッチ全体が停止し、メッセージが1つだけ表示されます。Auto の実行中にサーバーが再起動した場合は中断としてマークされ、「再開」ボタンから分析をやり直すことなく未完了の生成のみを再開できます。

タブから開始された長時間生成（個別生成、リマインダーノート）は最大3件まで同時に実行され、それ以降は順番待ちとなります。コースを開く際は実行中の生成完了を待たずに開けます。

### アダプティブラーニング

- **クイズ統計**：問題ごとの試行回数と正答率を追跡
- **クイズ復習**：元のクイズのソースをもとに、理解が弱い概念を標的とした5〜10問の新しい問題を生成（モデレーションガードもそれらの同じソースに適用）
- **学習指示の検出**：復習用の指示（「……が分かればこの単元を理解したことになる」など）を検出し、対応するテキスト系ジェネレーター（復習ノート、フラッシュカード、クイズ、穴埋め問題）で優先的に扱います。モデレーションが有効な場合、検出処理はソースの検査完了を待機し、安全と判断されたソースのみを読み取ります。学習指示は元のソースリストを保持しており、そのうちの1つでもフラグが立てられた場合は指示が表示も適用もされず、削除された場合は指示自体が消去されます。そのコストも計上されます。

### セキュリティとペアレンタルコントロール

- **4つの年齢グループ**：子ども（10歳以下）、ティーン（11〜15歳）、学生（16〜25歳）、大人（26歳以上）
- **コンテンツモデレーション**：11のカテゴリーが利用可能な `mistral-moderation-2603`（Mistral Moderation 2）。新規の子ども／ティーン向けプロファイルではデフォルトで6カテゴリーをブロック（`sexual`、`hate_and_discrimination`、`violence_and_threats`、`criminal`、`selfharm`、`jailbreaking`；歴史を含む50件のレッスンでの検証後、誤検知ゼロを確認したうえで `criminal` を追加）。ブロックするカテゴリーは設定画面でプロファイルごとにカスタマイズ可能。Moderation 2 では従来の「危険なコンテンツ」カテゴリーが `dangerous` と `criminal` に分割された（既存プロファイルは自動的に移行され、ブロックされたカテゴリーはインポート済みのソースにも適用される）。デフォルトで安全側（フェイルセーフ）に動作：モデルの応答からブロック対象のカテゴリーを検証できない場合、コンテンツは拒否される（「モデレーション利用不可」）。モデレーションが有効な場合、生成処理とチャットはともに、フラグが立てられたソース、検証に失敗したソース、検証中のソースを除外する。未検証のソース（モデレーション無効時にインポートされたもの、またはプロファイルに紐付けられた古いプロジェクト）は、使用前に検証される。サーバーの再起動によって中断されたモデレーションは、サーバーのAPIキーで許可される場合は起動時に再開される。そうでない場合やエラーで失敗したモデレーションと同様に、プロジェクトを開いたときまたは次回の生成時に再開される。「再検証」ボタンにより、オンデマンドで検証を再実行できる。モデレーションが有効な間は、ソースが安全と判断されるまでその内容（プレビュー、テキスト、元のドキュメント）は子どもに対して非表示になる。保護者はPINを使用して1回限りの閲覧として表示できる。音声クイズの口頭回答も、採点前にモデレーションされる。非推奨となったエイリアス `-latest` はAPIから一覧取得できなくなったため、`helpers/moderation-model.ts` に日付付きIDを固定している。
- **保護者用PIN**：SHA-256ハッシュ。15歳未満のプロファイルで必須。IPアドレスごとに15分間あたり誤入力は最大10回まで（429 `rate_limited`）。本番環境へのデプロイでは、ソルト付きの低速ハッシュ（Argon2id、bcrypt）の使用を想定すること。
- **サーバーデータ**：`/output` はプロジェクトのメディア（音声、画像、インポートされたファイル）のみを公開する。 `profiles.json`、`config.json`、`projects.json`、および `project.json` は一切配信されない。
- **チャットの制限**：16歳未満ではAIチャットはデフォルトで無効化されており、保護者が有効化できる。

### マルチプロファイルシステム

- 名前、年齢、アバター、言語設定を持つ複数プロファイル
- **プロファイルごとの音声**（`Profile.mistralVoices?: { host?, guest? }` — 各ロールは任意）— 子どもごとにポッドキャスト／音声クイズの音声ペアを設定可能
- **プロファイルごとのテーマ**（`Profile.theme: 'dark' | 'light'`）— プロファイル切り替え時に自動で切り替わり、バックエンド側で永続化される
- プロジェクトは `profileId` を介してプロファイルに紐付けられる。プロファイル未設定の古いプロジェクトは最初に開いたプロファイルに紐付けられ、その後そのプロファイル設定に従ってモデレーションされる
- カスケード削除：プロファイルを削除すると、そのプロファイルに属するすべてのプロジェクトも削除される

### APIコスト追跡

課金対象のすべてのMistral呼び出し（チャット、OCR、STT、TTS、エージェント）は、指示検出および音声クイズの口頭回答を含め、ユーザーに**透明性のある** € 見積もりを提供するために計測される。モデレーションは無料のため計上されない。エージェントのツール利用料も含まれる：Web検索1回あたり $0.03、画像生成1回あたり $0.10（Mistralの料金体系）に加え、これらのツールが生成したトークン（エージェントモデルの入力単価で計算）が加算される。

- **信頼できる唯一の情報源（Source of Truth）**：`helpers/pricing.ts` — モデルプレフィックスごとの `MODEL_PRICING`（例：`mistral-large` → 入力 0.5 €/Mトークン、出力 1.5 €/Mトークン）、定期的な再スクレイピング用のMistralドキュメントURLを含む `PRICING_SOURCES`
- **対応単位**：`tokens`、`characters`（TTS）、`pages`（OCR）、`audio-seconds`（STT）— 変換は `helpers/cost-calc.ts` によって制御される
- **計測チェーン**：`helpers/tracked-client.ts`（Mistralクライアントをラップ） → `helpers/usage-context.ts`（AsyncLocalStorage） → `helpers/cost-calc.ts` → `helpers/cost-persist.ts` → `helpers/cost-middleware.ts`（HTTPレスポンスへの注入）
- **UI**：生成ごとのコストバッジ（`src/partials/cost-badge-gen.html`）、ソースごとのコストバッジ（`cost-badge-src.html`）、ダッシュボード内の累計合計（`Project.totalCost`）
- **エンドポイント**：`/generate/*` および `/sources/*` のレスポンスは、返却オブジェクト（`Generation` / `Source`）に `estimatedCost`、`usage`、`costBreakdown` を付与する。`POST /generate/route` はルーティング単体のコスト用に `costDelta: number` フィールドを追加する。`POST /detect-consigne`（`{consigne, costDelta}`）および口頭回答の検証もそれぞれの `costDelta` を返す。`GET /projects/:pid` は `totalCost`（`costLog[]` から計算された合計）と完全な履歴を付与したプロジェクトを返す

### TTS（Mistral Voxtral）とカスタム音声

- **Mistral Voxtral TTS**：デフォルトで **Voxtral TTS**（`voxtral-mini-tts-2603`）、オプションとして設定画面でより多くの言語のネイティブ音声を備えたMistralプレビュー版の **Voxtral TTS 3**（`voxtral-mini-tts-3-0`）および **Voxtral TTS 3.1**（`voxtral-mini-tts-3-1`）を選択可能。100% Mistralによる音声合成のため、追加のAPIキーは不要。選択したモデルが受け付ける音声のみが提示される（Voxtral TTSではVoxtral 3で追加された音声は使用できない）。
- **カスタム音声**：保護者はMistral Voices APIを使って（音声サンプルから）独自の音声を作成し、ホスト／ゲストのロールに割り当てることができる。これにより、ポッドキャストや音声クイズを保護者の声で再生でき、子どもにとってさらに没入感のある体験となる。
- 設定可能な2つの音声ロール：**ホスト**（メインナレーター）と **ゲスト**（ポッドキャストの2人目の音声）
- 設定画面で利用可能なMistral音声の完全カタログ（言語でフィルタリング可能）
- 再生中のコンテンツ（学習シート、ポッドキャスト、ディクテーションの単語）は、画面を離れると一時停止し、戻ると中断した箇所から再開する
- フラッシュカードの読み上げ音声は初回再生時に生成され、その生成データ内に保存されるため、画面に戻るたびに再生成・再課金されることはない
- ソースマーカー（`[Source N]`）は音声で読み上げられない

### 国際化

- UIは9言語に対応：fr, en, es, pt, it, nl, de, hi, ar
- AIプロンプトは15言語に対応（fr, en, es, de, it, pt, nl, ja, zh, ko, ar, hi, pl, ro, sv）
- 言語はプロファイルごとに設定可能

---

## 技術スタック

| レイヤー | 技術 | 役割 |
|---|---|---|
| **ランタイム** | Node.js + TypeScript 6.x | サーバーおよび型安全性 |
| **バックエンド** | Express 5.x | REST API |
| **開発サーバー** | Vite 8.x (Rolldown) + tsx | HMR、Handlebarsパーシャル、プロキシ |
| **フロントエンド** | HTML + TailwindCSS 4.x + Alpine.js 3.x | リアクティブUI、ViteによりコンパイルされるTypeScript |
| **テンプレート** | vite-plugin-handlebars | パーシャルによるHTML構成 |
| **AI** | Mistral AI SDK | チャット、OCR、STT、TTS、エージェント、モデレーション |
| **TTS** | Mistral Voxtral TTS | `voxtral-mini-tts-2603`（Voxtral TTS 3および3.1はオプション）、統合音声合成 |
| **アイコン** | Lucide 1.x | SVGアイコンライブラリ |
| **Webスクレイピング** | Readability + linkedom | Webページのメインコンテンツ抽出（Firefox Reader View技術） |
| **ヘッドレスブラウザ** | Lightpanda | JS/SPAページ向けの超軽量ヘッドレスブラウザ（Zig + V8）— スクレイピングのフォールバック |
| **Markdown** | Marked | チャット内のMarkdownレンダリング |
| **ファイルアップロード** | Multer 2.x | マルチパートフォームの処理 |
| **音声処理** | ffmpeg-static | 音声セグメントの結合 |
| **テスト** | Vitest | ユニットテスト — カバレッジはSonarCloudで計測 |
| **永続化** | JSONファイル | 依存関係なしのストレージ |

---

## モデルリファレンス

| モデル | 用途 | 選定理由 |
|---|---|---|
| `mistral-large-2512`（Large 3、ピン留めされたデフォルト） | 学習シート、フラッシュカード、ポッドキャスト、クイズ、穴埋め問題、チャット、音声クイズ検証、画像エージェント、Web検索エージェント、指示検出 | 最高の多言語対応と指示追従性能。エイリアス `mistral-large-latest` は2026年11月以降 Large 4 を指しており本アプリの生成処理には遅すぎるためピン留め（Large 3 の提供終了は2027年4月30日に予定） |
| `mistral-5-0-flash` / `mistral-5-0-nano`（Mistral 5 FlashおよびNano、オプション、プレビュー版） | すべての生成処理およびチャット（設定で選択可能） | 低コスト（100万トークンあたり $0.21 / $0.60 および $0.105 / $0.30）。推論（thinking）は常に有効で出力として課金される。Mistralのプレビュー版であり、データ収集のオプトアウトは不可 |
| `mistral-ocr-4-1`（OCR 4.1、デフォルト） | ドキュメントのOCR | 印刷テキスト、表、手書き文字（1000ページあたり $4） |
| `mistral-ocr-2512`（OCR 3、オプション） | ドキュメントのOCR | 設定で選択可能。より低コスト（1000ページあたり $2）で、手書き文字の認識精度が高い |
| `voxtral-mini-2602`（Voxtral Mini Transcribe 2、デフォルト） | 音声認識（STT） | 音声入力および音声クイズの口頭回答（1分あたり $0.003） |
| `voxtral-mini-transcribe-3-0` / `voxtral-small-transcribe-3-0`（Transcribe 3、オプション、プレビュー版） | 音声認識（STT） | 設定で選択可能（1分あたり $0.0035 および $0.004） |
| `voxtral-small-transcribe-3-1`（Small Transcribe 3.1、オプション、プレビュー版） | 音声認識（STT） | 設定で選択可能（1分あたり $0.004） |
| `voxtral-mini-tts-2603`（Voxtral TTS、デフォルト） | 音声合成（TTS） | ポッドキャスト、音声クイズ、ディクテーション、読み上げ（100万文字あたり $16） |
| `voxtral-mini-tts-3-0` / `voxtral-mini-tts-3-1`（Voxtral TTS 3および3.1、オプション、プレビュー版） | 音声合成（TTS） | 設定で選択可能、より多くの言語でネイティブ音声を提供（100万文字あたり $13） |
| `mistral-moderation-2603` | コンテンツモデレーション | 子ども／ティーン向けに6カテゴリーをブロック（`jailbreaking` を含む） |
| `mistral-small-latest` | 自動ルーター | ルーティング判断のための高速コンテンツ分析 |

スマートフォンでは、設定画面の各セレクターの下に選択されたモデルの完全なラベル（価格、「推奨」または「プレビュー」）が表示され、閉じた状態のメニューで途切れていた情報を確認できる。

---

## クイックスタート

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

> **注記**：Mistral Voxtral TTS が唯一のTTSプロバイダーであるため、`MISTRAL_API_KEY` 以外の追加キーは不要です。

> **ユーザーによるAPIキーの入力**：`MISTRAL_API_KEY` は**オプション**になりました。設定されていない場合でもアプリは起動し、各ユーザーにUI上で**自身のMistralキー**を入力するよう促します。キーは**ブラウザ内に保存**（セキュアコンテキスト下でWeb Crypto + IndexedDBにより暗号化）され、リクエストごとに送信されます — **サーバーには一切永続化されません**。優先順位：プロファイルのキー > ブラウザのグローバルキー > `MISTRAL_API_KEY`（環境変数）。`EUREKAI_REQUIRE_USER_KEY=true` を設定すると、すべてのユーザーに自身のキーの入力が強制されます（環境変数のキーはプリロード用途にのみ使用されます）。

> **ローカルHTTPS（タブレット／LAN）**：`localhost` はすでにセキュアコンテキストです。LAN経由（タブレットなど）でアクセスする場合は、ローカル証明書を生成してHTTPSを有効にしてください。これによりブラウザが保存するキーを暗号化でき、通信中のキーも暗号化されます：
> ```bash
> ./scripts/gen-cert.sh 192.168.1.42   # mkcert si dispo, sinon openssl self-signed
> export HTTPS_KEY=certs/key.pem HTTPS_CERT=certs/cert.pem
> npm run dev                          # Express + Vite en HTTPS
> ```

### 環境変数

| 変数 | 必須 | デフォルト | 役割 |
|---|---|---|---|
| `MISTRAL_API_KEY` | 任意 | — | Mistral APIキー（チャット、OCR、STT、TTS Voxtral、エージェント、モデレーション）。未設定の場合、ユーザーはアプリ内で自身のキーを入力（ブラウザ保存、サーバーには保存されない） |
| `EUREKAI_REQUIRE_USER_KEY` | 任意 | `false` | `true` → AIリクエストでの `MISTRAL_API_KEY` へのフォールバックを無効化（各ユーザーが自身のキーを提供する必要あり）。外部公開インスタンスで有用 |
| `HTTPS_KEY` / `HTTPS_CERT` | 任意 | — | TLSキー／証明書のパス（`scripts/gen-cert.sh` 参照） → ExpressとViteがHTTPSで配信（LAN／タブレット向けのセキュアコンテキスト） |
| `PORT` | 任意 | `3000` | ExpressバックエンドのHTTPポート |
| `NODE_ENV` | 任意 | `development` | `production` の場合 → Expressが `dist/` からフロントエンドを配信（それ以外は `public/`） |
| `SONAR_TOKEN` | CIで任意 | — | SonarCloud GitHub Actionsワークフローでのみ使用 |

### テスト、コード品質、コントリビューション

```bash
npm test                # vitest (déclenche pretest : typecheck + lint:complexity + lint:ci + lint:deadcode)
npm run test:coverage   # couverture vitest
npm run lint            # ESLint + typescript-eslint + sonarjs
npm run lint:fix        # auto-fix
npm run format          # prettier
npm run security        # Opengrep (SAST local) — bloque sur finding ERROR
```

**Gitフック（Husky）**：`pre-commit` は `scripts/pre-commit-fast.sh`（コンフリクト、大容量ファイル、shellcheck）、`lint-staged`、`npm test` を順に実行します。`pre-push` はまずブロッキングチェックである `npm audit`（推移的依存関係を含め `critical` レベルの脆弱性があればブロック、`scripts/audit-verdict.mjs` 参照）を実行し、続いて `npm run security` を実行します。各フックは、いずれかのステップが失敗すると即座にコミット／プッシュをブロックします。

**外部ツール（アプリケーションの起動には不要だが、`pretest` および `npm run security` には必須）**：

```bash
# Lizard (Python) pour lint:complexity (CCN > 8 sur l'allowlist)
pipx install lizard          # ou : pipx run lizard

# Opengrep (binaire standalone ~40 Mo) pour npm run security
./scripts/install-opengrep.sh   # installe dans ~/.local/bin/
```

これらのツールがない場合、`npm test` は `pretest` の段階で失敗し（lizard不在）、`npm run security` も失敗します（opengrep不在）。その場合、Huskyフックがコミット／プッシュをブロックします。

---

## コンテナでのデプロイ

イメージは **GitHub Container Registry** に公開されています：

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

> **`:U`**：ボリュームのパーミッションを自動調整するrootless Podmanのフラグです。

```bash
# Build local
podman build -t eurekai -f Containerfile .

# Publier sur ghcr.io (mainteneurs)
./scripts/publish-ghcr.sh
```

---

## プロジェクト構成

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

> **コードにコントリビュートするAIエージェント向け**：詳細なアーキテクチャのコンテキスト、必須ルール（エラーコード、コスト追跡、およびモデルが出力にメタ語をコピーしてしまうのを防ぐためのメタ語なしプロンプト、つまりドキュメントの種類などの修飾語を含めないこと）、既知の落とし穴（Lizard CCN、Opengrep、Codacy/Semgrep移行）については、[`CLAUDE.md`](CLAUDE.md)（横断的ルール、インデックス）および読み書きするファイルに応じてオンデマンドで読み込まれる [`.claude/rules/`](.claude/rules/) の詳細ルールを参照してください。

---

## APIリファレンス

### 設定（Config）
| メソッド | エンドポイント | 説明 |
|---|---|---|
| `GET` | `/api/config` | 現在の設定 |
| `PUT` | `/api/config` | 設定の変更（モデル、音声、TTSモデル） |
| `GET` | `/api/config/status` | APIステータス：`mistral`（Mistralキー設定済み）、`ttsAvailable`（`mistral` のエイリアス、Mistral Voxtralが唯一のTTSプロバイダー） |
| `POST` | `/api/config/reset` | デフォルト設定にリセット |
| `GET` | `/api/config/voices` | Mistral TTSの音声一覧を取得（任意で `?lang=fr`） |
| `GET` | `/api/moderation-categories` | 利用可能なモデレーションカテゴリーと年齢別のデフォルト設定 |
| `POST` | `/api/providers/mistral/validate` | ユーザーが入力したMistralキーを検証 — 常に 200 `{status}`（`ok`/`invalid`/`quota`/`network`/`missing`）を返し、環境変数へのフォールバックなし |

### プロファイル（Profils）
| メソッド | エンドポイント | 説明 |
|---|---|---|
| `GET` | `/api/profiles` | すべてのプロファイルを一覧取得 |
| `POST` | `/api/profiles` | プロファイルを作成 |
| `PUT` | `/api/profiles/:id` | プロファイルを更新（15歳未満はPIN必須、15分間に10回の誤入力で 429 `rate_limited`） |
| `DELETE` | `/api/profiles/:id` | プロファイルを削除＋プロジェクトをカスケード削除 `{pin?}` → `{ok, deletedProjects}` |

### プロジェクト（Projets）
| メソッド | エンドポイント | 説明 |
|---|---|---|
| `GET` | `/api/projects` | プロジェクトを一覧取得（`?profileId=` は任意） |
| `POST` | `/api/projects` | プロジェクトを作成 `{name, profileId}` |
| `GET` | `/api/projects/:pid` | プロジェクト詳細；`?profileId=` はプロファイル未設定のプロジェクトを開いたプロファイルに紐付ける |
| `PUT` | `/api/projects/:pid` | 名前変更 `{name}` |
| `DELETE` | `/api/projects/:pid` | プロジェクトを削除 |
| `GET` | `/api/projects/:pid/events` | 生成状態の遷移（`completed`/`failed`/`cancelled`）をリアルタイム配信するSSEストリーム（`event: generation`）＋ keep-alive ハートビート |

### ソース
| メソッド | エンドポイント | 説明 |
|---|---|---|
| `POST` | `/api/projects/:pid/sources/upload` | マルチパートファイルのインポート（JPG/PNG/PDFはOCR、TXT/MDは直接読み込み） |
| `POST` | `/api/projects/:pid/sources/text` | 自由テキスト `{text}` |
| `POST` | `/api/projects/:pid/sources/voice` | 音声STT（マルチパートオーディオ） |
| `POST` | `/api/projects/:pid/sources/websearch` | URLスクレイピングまたはWeb検索 `{query}` — ソースの配列を返します。すべてのアドレスが拒否された場合は 422 `url_blocked`（内部ネットワーク）、ソースを1つも作成できなかった場合は 502 `all_sources_failed` |
| `POST` | `/api/projects/:pid/sources/moderate` | 保留中またはエラーのモデレーションを再開 `{sourceIds?}`（1回の呼び出しにつき最大10件、待機時間 ≤ 10秒）→ `{sources: [{id, moderation}]}` |
| `DELETE` | `/api/projects/:pid/sources/:sid` | ソース、インポートされたファイル、およびそれに依存する復習指示を削除 → `{ok, consigne}` |
| `POST` | `/api/projects/:pid/moderate` | モデレーション `{text}` |
| `POST` | `/api/projects/:pid/detect-consigne` | 復習指示を検出（検証済みソースのみ）→ `{consigne, costDelta}` |

### 生成
| メソッド | エンドポイント | 説明 |
|---|---|---|
| `POST` | `/api/projects/:pid/generate/summary` | 復習シート |
| `POST` | `/api/projects/:pid/generate/flashcards` | フラッシュカード |
| `POST` | `/api/projects/:pid/generate/quiz` | 多肢選択クイズ（4択、正解は1つ） |
| `POST` | `/api/projects/:pid/generate/fill-blank` | 穴埋め問題 |
| `POST` | `/api/projects/:pid/generate/dictation` | ディクテーション（単語 + 例文 + ルール、単語ごとに1つのTTS音声；自動ルーターからも提案される） |
| `POST` | `/api/projects/:pid/generate/podcast` | ポッドキャスト |
| `POST` | `/api/projects/:pid/generate/image` | イラスト |
| `POST` | `/api/projects/:pid/generate/quiz-vocal` | 音声クイズ |
| `POST` | `/api/projects/:pid/generate/quiz-review` | アダプティブ復習 `{generationId, weakQuestions}` |
| `POST` | `/api/projects/:pid/generate/remediation-summary` | クイズの誤答問題に特化した復習シート `{generationId, weakQuestions}` — クイズ画面の補習ボタンから `quiz-review` と並列に呼び出される |
| `POST` | `/api/projects/:pid/generate/route` | ルーティング分析（実行するジェネレーターの計画）— `{plan, costDelta}` を返す（ルーティング単体のコスト） |
| `POST` | `/api/projects/:pid/generate/auto/start` | サーバー側でAutoバッチを起動 `{runId, …}`：即座に 202 レスポンスを返し、その後バックグラウンドで分析とステップを実行（Mistralキーごとに同時実行は最大3ステップまで）。ページを再読み込みしてもバッチは継続します。このコースで既にバッチが実行中の場合は 409 `auto_busy` |
| `POST` | `/api/projects/:pid/generate/auto/resume` | サーバー再起動により中断されたAutoバッチを再開 `{runId}`：中断されたステップは分析をやり直すことなく、このリクエストのキーで再開されます（202 レスポンス） |
| `GET` | `/api/projects/:pid/auto-runs/:runId` | Autoバッチのステータス：分析、ステップ、およびそれぞれの結果 |
| `POST` | `/api/projects/:pid/auto-runs/:runId/cancel` | Autoバッチ全体をキャンセル（単一ステップは通常の生成と同様にキャンセル可能） |

すべての生成ルートは `{sourceIds?, lang?, ageGroup?, count?, useConsigne?}` を受け付けます。不明な `ageGroup` または有効な言語コードではない `lang`（想定：`fr`、`pt-BR`…）の場合は、AI呼び出しの前に 400 `invalid_input` を返します。`quiz-review` と `remediation-summary` はさらに `{generationId, weakQuestions}` が必須であり、元のクイズのソースを対象とします。

### 生成のCRUD
| メソッド | エンドポイント | 説明 |
|---|---|---|
| `POST` | `/api/projects/:pid/generations/:gid/quiz-attempt` | クイズの回答を送信 `{answers}` |
| `POST` | `/api/projects/:pid/generations/:gid/fill-blank-attempt` | 穴埋め問題の回答を送信 `{answers}` |
| `POST` | `/api/projects/:pid/generations/:gid/dictation-attempt` | ディクテーションの回答を送信 `{answers}`（サーバー側での厳密な採点） |
| `POST` | `/api/projects/:pid/generations/:gid/vocal-answer` | 口頭回答を検証（音声 + questionIndex）；口頭回答は検証前にモデレーションされます（拒否：400 `quiz.answerBlocked`）、コストは `costDelta` で返されます |
| `POST` | `/api/projects/:pid/generations/:gid/read-aloud` | TTSによる読み上げ（復習シート/フラッシュカード） |
| `POST` | `/api/projects/:pid/generations/:gid/cancel` | 実行中の生成をキャンセル（pendingをキャンセルする唯一の手段） |
| `PUT` | `/api/projects/:pid/generations/:gid` | 名前変更 `{title}` |
| `DELETE` | `/api/projects/:pid/generations/:gid` | 生成物とそのメディア（音声、画像）を削除 |

### チャット
| メソッド | エンドポイント | 説明 |
|---|---|---|
| `GET` | `/api/projects/:pid/chat` | チャット履歴を取得 |
| `POST` | `/api/projects/:pid/chat` | メッセージを送信 `{message, lang, ageGroup, useConsigne?}` |
| `DELETE` | `/api/projects/:pid/chat` | チャット履歴を消去 |

---

## アーキテクチャ上の決定

| 決定 | 理由 |
|---|---|
| **React/Vue ではなく Alpine.js** | 最小限のフットプリントと、ViteでコンパイルされたTypeScriptによる軽量なリアクティビティ。スピードが重要なハッカソンに最適。 |
| **JSONファイルによる永続化** | 依存関係ゼロ、即座に起動。データベースの設定は不要で、起動すればすぐに使える。 |
| **Vite + Handlebars** | 開発時の高速なHMR、コード整理のためのHTMLパーシャル、Tailwind JITという両者の長所を兼ね備える。 |
| **プロンプトの一元管理** | すべてのAIプロンプトを `prompts.ts` に集約し、言語や年齢層ごとの反復改善、テスト、適応を容易に。 |
| **マルチ生成システム** | 各生成物は独自のIDを持つ独立したオブジェクトであり、1つのコースに対して複数の復習シートやクイズなどを作成可能。 |
| **年齢に応じたプロンプト** | 語彙、複雑さ、トーンが異なる4つの年齢グループを用意し、同じ内容でも学習者に合わせて異なる教え方を実現。 |
| **エージェントベースの機能** | 画像生成とWeb検索には一時的なMistral Agentsを使用し、自動クリーンアップを備えたクリーンなライフサイクルを実現。 |
| **インテリジェントURLスクレイピング** | 単一の入力欄でURLとキーワードの混在を受け付け、URLはReadability（静的ページ）とフォールバックのLightpanda（JS/SPAページ）でスクレイピングし、キーワードはMistralのweb_searchエージェントを起動。各結果が独立したソースを作成。 |
| **100% Mistral TTS** | Mistral Voxtral TTS（`MISTRAL_API_KEY` 以外の追加キー不要）— コスト計算チェーンおよび言語ごとの音声解決に統合された音声合成。 |

---

## クレジット＆謝辞

- **[Mistral AI](https://mistral.ai)** — AIモデル（Large、OCR、Voxtral STT、Voxtral TTS、Moderation、Small）+ Worldwide Hackathon
- **[Alpine.js](https://alpinejs.dev)** — 軽量リアクティブフレームワーク
- **[TailwindCSS](https://tailwindcss.com)** — ユーティリティファーストCSSフレームワーク
- **[Vite](https://vitejs.dev)** — フロントエンドビルドツール
- **[Lucide](https://lucide.dev)** — アイコンライブラリ
- **[Marked](https://marked.js.org)** — Markdownパーサー
- **[Readability](https://github.com/mozilla/readability)** — Webコンテンツ抽出（Firefox Reader View技術）
- **[Lightpanda](https://lightpanda.io)** — JS/SPAページのスクレイピング向け超軽量ヘッドレスブラウザ
- **[Luciole](https://luciole-vision.com)** — 視覚障害のある読者向けに設計されたフォント、© Laurent Bourcellier & Jonathan Perez、[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)（プロフィールの「読みやすさ優先」オプション）

Mistral AI Worldwide Hackathon（2026年3月）期間中に開始され、[Claude Code](https://code.claude.com/)、[Codex](https://openai.com/codex/)、および [Gemini CLI](https://geminicli.com/) を用いて完全にAIによって開発されました。

---

## 著者

**Julien LS** — [contact@jls42.org](mailto:contact@jls42.org)

## ライセンス

[AGPL-3.0](LICENSE) — Copyright (C) 2026 Julien LS

**gemini-4-hydrogen-high でフランス語から日本語に翻訳された記事。**
