<p align="center">
  <img src="public/assets/logo.webp" alt="EurekAI 徽标" width="120" />
</p>

<h1 align="center">EurekAI</h1>

<p align="center">
  <strong>将任何内容转化为互动学习体验 —— 由 <a href="https://mistral.ai">Mistral AI</a> 强力驱动。</strong>
</p>

<p align="center">
  <a href="README-en.md">🇬🇧 English</a> · <a href="README-es.md">🇪🇸 Español</a> · <a href="README-pt.md">🇧🇷 Português</a> · <a href="README-de.md">🇩🇪 Deutsch</a> · <a href="README-it.md">🇮🇹 Italiano</a> · <a href="README-nl.md">🇳🇱 Nederlands</a> · <a href="README-ar.md">🇸🇦 العربية</a><br>
  <a href="README-hi.md">🇮🇳 हिन्दी</a> · <a href="README-zh.md">🇨🇳 中文</a> · <a href="README-ja.md">🇯🇵 日本語</a> · <a href="README-ko.md">🇰🇷 한국어</a> · <a href="README-pl.md">🇵🇱 Polski</a> · <a href="README-ro.md">🇷🇴 Română</a> · <a href="README-sv.md">🇸🇪 Svenska</a>
</p>

<p align="center">
  <a href="https://www.youtube.com/watch?v=_b1TQz2leoI"><img src="https://img.shields.io/badge/▶️_Voir_la_démo-YouTube-red?style=for-the-badge&logo=youtube" alt="YouTube 演示"></a>
</p>

<h4 align="center">📊 代码质量</h4>

<p align="center">
  <a href="https://sonarcloud.io/summary/new_code?id=jls42_EurekAI"><img src="https://sonarcloud.io/api/project_badges/measure?project=jls42_EurekAI&metric=alert_status" alt="质量门禁"></a>
  <a href="https://sonarcloud.io/summary/new_code?id=jls42_EurekAI"><img src="https://sonarcloud.io/api/project_badges/measure?project=jls42_EurekAI&metric=security_rating" alt="安全评级"></a>
  <a href="https://sonarcloud.io/summary/new_code?id=jls42_EurekAI"><img src="https://sonarcloud.io/api/project_badges/measure?project=jls42_EurekAI&metric=reliability_rating" alt="可靠性评级"></a>
  <a href="https://sonarcloud.io/summary/new_code?id=jls42_EurekAI"><img src="https://sonarcloud.io/api/project_badges/measure?project=jls42_EurekAI&metric=sqale_rating" alt="可维护性评级"></a>
</p>
<p align="center">
  <a href="https://sonarcloud.io/summary/new_code?id=jls42_EurekAI"><img src="https://sonarcloud.io/api/project_badges/measure?project=jls42_EurekAI&metric=coverage" alt="覆盖率"></a>
  <a href="https://sonarcloud.io/summary/new_code?id=jls42_EurekAI"><img src="https://sonarcloud.io/api/project_badges/measure?project=jls42_EurekAI&metric=vulnerabilities" alt="漏洞"></a>
  <a href="https://sonarcloud.io/summary/new_code?id=jls42_EurekAI"><img src="https://sonarcloud.io/api/project_badges/measure?project=jls42_EurekAI&metric=code_smells" alt="代码异味"></a>
  <a href="https://sonarcloud.io/summary/new_code?id=jls42_EurekAI"><img src="https://sonarcloud.io/api/project_badges/measure?project=jls42_EurekAI&metric=ncloc" alt="代码行数"></a>
</p>
<p align="center">
  <a href="https://app.codacy.com/gh/jls42/EurekAI/dashboard?utm_source=gh&utm_medium=referral&utm_content=&utm_campaign=Badge_grade"><img src="https://app.codacy.com/project/badge/Grade/e4e3a71712194157a90c2335f84ba7e4" alt="Codacy 徽章"></a>
  <a href="https://www.codefactor.io/repository/github/jls42/eurekai"><img src="https://www.codefactor.io/repository/github/jls42/eurekai/badge" alt="CodeFactor"></a>
</p>

---

## 背景故事 —— 为什么开发 EurekAI？

**EurekAI** 诞生于 [Mistral AI Worldwide Hackathon](https://luma.com/mistralhack-online)（[官方网站](https://worldwide-hackathon.mistral.ai/)）（2026 年 3 月）。当时我需要一个参赛选题，而灵感源自一件非常生活化的事：我经常陪女儿一起准备测验，于是心想，借助 AI 应该能让这个过程变得更有趣、更具互动性。

项目目标很简单：接收**任何形式的输入**——课程照片、复制粘贴的文本、语音录音或网页搜索——并将其转化为**复习笔记、抽认卡、测验、播客、填空题、插图等更多内容**。所有功能均由法国企业 Mistral AI 的模型驱动，这也让 EurekAI 天然契合接受法语教育的学生使用。

[初始原型](https://github.com/jls42/worldwide-hackathon.mistral.ai)是在黑客松期间用 48 小时构建的，作为基于 Mistral 服务打造的概念验证——当时已具备基本功能，但还比较有限。此后，EurekAI 成长为一个真正的完整项目：新增了填空题、练习导航、网页抓取、可配置的家长内容审核、深度代码审查以及更多功能。全部代码均由 AI 生成——主要由 [Claude Code](https://code.claude.com/) 完成，也有少量通过 [Codex](https://openai.com/codex/) 和 [Gemini CLI](https://geminicli.com/) 贡献的部分。

---

## 功能概览

<p align="center">
  <img src="docs/screenshots/eurekai-tour.gif" alt="EurekAI 导览：资料来源、复习笔记、测验、抽认卡、插图" width="820" />
</p>

| | |
|---|---|
| ![仪表盘](docs/screenshots/dashboard.webp)<br>**仪表盘** — 最近生成记录、每张卡片预估费用及项目总费用、“自动 —— 魔法！”按钮 | ![资料来源](docs/screenshots/sources.webp)<br>**资料来源** — 支持照片/PDF/文本/语音/网页导入，一键生成，复习要求检测 |

每条导入的资料都会显示其 [OCR 置信度评分、内容审核状态以及预估费用](docs/screenshots/sources-list.webp)。

### 核心组件演示

| | |
|---|---|
| ![复习笔记](docs/screenshots/notes.gif)<br>**复习笔记** — 核心要点、重点词汇、带出处的引述、按章节语音朗读 | ![测验](docs/screenshots/quiz.gif)<br>**选择题测验** — 每题仅一个正确答案，即时反馈并附带解析，逐步导航 |
| ![抽认卡](docs/screenshots/flashcards.gif)<br>**抽认卡** — 翻转卡片后进行“我记得 / 我不记得”自评 | ![填空题](docs/screenshots/fillblank.gif)<br>**填空题** — 按需提供提示，容错校验 |
| ![听写](docs/screenshots/dictation.gif)<br>**听写** — 语音听写单词，逐字母严格批改 | ![语音测验](docs/screenshots/vocal-quiz.gif)<br>**语音测验** — 朗读题目，麦克风作答 |
| ![播客](docs/screenshots/podcast.gif)<br>**播客** — 2 人对话迷你播客，可查看对话脚本 | ![插图](docs/screenshots/illustrations.gif)<br>**插图** — 由智能体生成的教学图像 |
| ![AI 导师](docs/screenshots/chat.gif)<br>**AI 导师** — 基于课程文档的对话辅导，提供解答说明，可生成测验和抽认卡 | |

### 快速上手

| | |
|---|---|
| ![选择个人资料](docs/screenshots/login.gif)<br>**选择个人资料** — 每个孩子都有自己的学习空间、头像和语言设置 | ![创建个人资料](docs/screenshots/profile-create.gif)<br>**创建个人资料** — 设置年龄、头像，为 15 岁以下儿童设置家长 PIN 码 |
| ![创建课程](docs/screenshots/course.gif)<br>**创建课程** — 每门课对应一个独立项目，随时准备导入资料 | ![设置](docs/screenshots/settings.gif)<br>**设置** — 查看 API 状态，选择 AI 模型并展示对应价格 |

---

## 功能特性

| | 功能 | 说明 |
|---|---|---|
| 📷 | **文件导入** | 导入您的课程资料——支持照片、PDF（通过 Mistral OCR 解析并计算平均置信度评分，分 `high`/`medium`/`low` 三档）或文本文件（TXT、MD）。支持多文件上传会话，提供单文件独立进度与失败重试 |
| 📝 | **文本输入** | 直接键入或粘贴任何文本内容 |
| 🎤 | **语音输入** | 直接录制语音——由 Voxtral STT 将您的声音转录为文字 |
| 🌐 | **网页 / URL** | 粘贴 URL（通过 Readability + Lightpanda 直接抓取）或输入关键词进行搜索（Mistral web_search 智能体） |
| 📄 | **复习笔记** | 结构化笔记，包含核心要点、重点词汇、引述与趣味轶事 |
| 🃏 | **抽认卡** | 交互式问答卡片，支持对话式语音朗读 |
| ❓ | **选择题测验** | 4 选 1 单选题，支持针对错题的自适应复习（题量可配置） |
| ✏️ | **填空题** | 带提示词的补全练习，支持容错校验 |
| 🔤 | **听写** | 从导入词表中通过语音听写单词（Voxtral TTS），键盘输入作答，逐字母严格批改并讲解拼写规则 |
| 🎙️ | **播客** | 2 人对话音频迷你播客——可使用默认 Mistral 语音或自定义语音（支持家长语音！） |
| 🖼️ | **插图** | 由 Mistral 智能体生成的教学图像 |
| 🗣️ | **语音测验** | 语音朗读题目（支持自定义语音），口头作答，AI 校验 |
| 💬 | **AI 导师** | 基于课程文档的上下文对话，支持工具调用 |
| 🧠 | **自动路由器** | 基于 `mistral-small-latest` 的路由器会分析内容，并从 8 种可用生成器中推荐最合适的组合 |
| 🔁 | **跨课程连续运行** | 打开其他课程时，导入、自动生成、麦克风录音、对话、网页搜索与语音朗读任务仍会继续在其所属课程中运行；在后台完成时，系统会发送带有该课程名称的通知 |
| 🔒 | **家长控制** | 可按个人资料配置的内容审核（支持自定义类别）、家长 PIN 码与对话限制 |
| 🌍 | **多语言支持** | 界面提供 9 种语言；可通过提示词控制 AI 使用 15 种语言生成内容 |
| 🔊 | **语音朗读** | 通过 Mistral Voxtral TTS 收听复习笔记与抽认卡（一问一答对话朗读） |
| 💶 | **API 费用追踪** | 透明估算每次生成和每条资料的欧元（€）费用（按 Token / 字符 / 页数 / 音频秒数计算）。每张卡片显示费用徽章，并在仪表盘中显示项目总计 |
| 🎨 | **按资料设置主题** | 每个个人资料均可选择 `dark` 或 `light` 主题——随个人资料一并保存，并在每次切换个人资料时自动重新应用 |

---

## 架构概览

<p align="center">
  <img src="public/assets/architecture-overview.webp" alt="架构概览" width="800" />
</p>

---

## 模型使用映射图

<p align="center">
  <img src="public/assets/model-map.webp" alt="AI 模型与任务映射" width="800" />
</p>

---

## 用户旅程

<p align="center">
  <img src="public/assets/user-journey.webp" alt="学生学习旅程" width="800" />
</p>

---

## 深度解析 —— 功能特性

### 多模态输入

EurekAI 支持 4 种类型的资料来源，并根据个人资料设置进行内容审核（儿童和青少年个人资料默认开启审核）：

- **文件导入** — JPG、PNG 或 PDF 文件通过 Mistral OCR 进行识别——默认使用 **OCR 4.1**（`mistral-ocr-4-1`），也可在“设置”中切换为 **OCR 3**（`mistral-ocr-2512`）（费用更低，约为原成本的 ½；对手写体识别效果更好）——支持印刷体、表格和手写内容；也支持直接导入文本文件（TXT、MD）。多文件上传采用**上传会话**机制：每个文件独立显示上传进度，失败文件可单独重试而无需重新提交其他文件，会话完成后可关闭。OCR 会输出一个平均**置信度评分**（`average`，限制在 `[0,1]` 范围内，基于 Mistral 返回的 `averagePageConfidenceScore` 计算），并在界面上以 `high` / `medium` / `low` 分档徽章展示（阈值约为 0.9 / 0.7）——当扫描质量较差时仅发出提醒而不会阻断流程。发送至 Mistral 进行 OCR 处理的文档副本会在处理完成后立即删除，即使处理失败也是如此。
- **自由文本** — 键入或粘贴任何内容。若开启了审核功能，会在存储前进行内容审核。
- **语音输入** — 在浏览器中录制音频。默认使用 **Voxtral Mini Transcribe 2**（`voxtral-mini-2602`）进行转录；也可在“设置”中选用 **Voxtral Mini Transcribe 3**、**Voxtral Small Transcribe 3** 和 **Voxtral Small Transcribe 3.1**（Mistral 预览版）。系统会将当前界面语言传给模型（`language`）以优化识别准确率。
- **网页 / URL** — 粘贴一个或多个 URL 直接抓取内容（通过 Readability + Lightpanda 处理 JS 页面），或输入关键词通过 Mistral 智能体进行网页搜索。单个输入框同时支持这两种方式——系统会自动分离 URL 与关键词，每条结果都会创建为一条独立的资料来源。

### AI 内容生成

可生成八种类型的学习材料：

| 生成器 | 模型 | 输出内容 |
|---|---|---|
| **复习笔记** | `mistral-large-2512` | 标题、摘要、核心要点、重点词汇、引述、趣味轶事 |
| **抽认卡** | `mistral-large-2512` | 带资料出处引用的问答卡片（数量可配置） |
| **选择题测验** | `mistral-large-2512` | 4 选 1 单选题、答案解析、自适应复习（题量可配置） |
| **填空题** | `mistral-large-2512` | 带提示词的补全句子，容错校验（Levenshtein） |
| **听写** | `mistral-large-2512` + Voxtral TTS | 语音听写关键词（每词 1 个 MP3）→ 键盘输入 → 严格批改（漏写重音符号也算错）并附带拼写规则讲解 |
| **播客** | `mistral-large-2512` + Voxtral TTS | 2 人对话脚本 → MP3 音频 |
| **插图** | 智能体 `mistral-large-2512` | 通过 `image_generation` 工具生成的教学图像 |
| **语音测验** | `mistral-large-2512` + Voxtral TTS + STT | TTS 语音提问 → STT 语音作答 → AI 校验 |

### 对话式 AI 导师

一位能够完整访问课程文档的对话式导师：

- 使用 `mistral-large-2512`
- **工具调用**：可在对话过程中直接生成复习笔记、抽认卡、测验或填空题
- 每门课程保留 50 条历史消息
- 若该个人资料开启了内容审核：系统会对消息进行校验，并将被标记的资料、校验失败的资料以及尚未校验的资料从上下文和工具中排除（此前校验失败或尚未校验的资料会先重新触发校验，最多等待 5 秒）

### 自动路由器

该路由器使用 `mistral-small-latest` 分析资料内容，并从 8 种可用生成器中推荐最合适的组合。界面会实时显示进度：首先是分析阶段，随后是可随时取消的各项生成任务。

自动生成任务在服务器端运行：即使刷新页面、打开其他课程或切换个人资料，任务仍会继续；每门课程同一时间仅运行一个自动生成任务（第二个标签页会接入当前正在运行的任务）。每个 Mistral 密钥在服务器端最多同时启动 3 个生成任务。每个生成任务完成后都会弹出一条提示消息，最终汇总报告只显示一次；如果任务在查看其他课程时结束，提示消息中会标明所属课程名称。单独取消的生成任务在汇总中不计为失败。点击“全部取消”会停止该课程的整批生成任务，并只显示一条提示消息。如果在自动生成过程中服务器重启，该任务会被标记为已中断，并提供一个“继续”按钮，仅重新启动尚未完成的生成任务，而不会重复执行分析。

从标签页发起的长耗时生成任务（逐个发起的生成任务、回顾卡片）最多同时运行 3 个：后续任务会排队等待，并且打开课程时无需等待当前正在进行的生成任务完成。

### 自适应学习

- **测验统计**：按题目追踪作答次数与准确率
- **测验复习**：基于原测验的资料来源，针对薄弱概念生成 5-10 道新题目（审核防护机制同样作用于这些资料来源）
- **复习要求检测**：识别复习指令（例如“只要我能……我就掌握了这节课”），并在兼容的文本生成器（复习笔记、抽认卡、测验、填空题）中优先处理。开启内容审核时，检测会等待资料完成校验，并仅读取判定为安全的资料；复习要求会保留其原始资料列表：如果其中任何一条资料被标记，该复习要求将既不显示也不被应用；如果其中任何一条资料被删除，该复习要求会被清除。其费用同样会被计入统计

### 安全与家长控制

- **4 个年龄组**：儿童（≤10 岁）、青少年（11-15）、学生（16-25）、成人（26+）
- **内容审核**：`mistral-moderation-2603`（Mistral Moderation 2）提供 11 个可用类别，对新建的儿童/青少年档案默认拦截其中 6 类（`sexual`、`hate_and_discrimination`、`violence_and_threats`、`criminal`、`selfharm`、`jailbreaking`；在对涵盖历史在内的 50 节课程进行实测且未出现任何误报后，加入了 `criminal`）。可在设置中按档案自定义类别；Moderation 2 将原“危险内容”类别拆分为 `dangerous` + `criminal`（现有档案会自动迁移，且已拦截的类别同样适用于此前已导入的来源）。默认安全原则：如果模型响应无法校验某个已拦截类别，内容将被拒绝（“审核不可用”）；启用审核后，生成功能与对话都会排除被标记的来源、校验失败的来源以及正在审核中的来源。从未审核过的来源（在关闭审核时导入，或关联到档案的旧项目）在使用前会先进行审核。如果服务器密钥允许，因重启而中断的审核会在启动时恢复；否则，如同出错的审核一样，会在打开项目或下次生成时恢复执行。可通过“重新审核”按钮按需重新触发审核。启用审核后，只要某来源尚未被判定为安全，其内容就会对儿童隐藏（包括预览、文本、原始文档）；家长可使用 PIN 码将其显示，仅限单次查看。语音测验的口头回答在核验前也会先经过内容审核。`helpers/moderation-model.ts` 中固定使用了带日期的模型 ID：已弃用的别名 `-latest` 不再由 API 列出。
- **家长 PIN 码**：使用 SHA-256 哈希，15 岁以下档案必填；每个 IP 地址每 15 分钟最多允许输入错误 10 次（超出返回 429 `rate_limited`）。在生产环境部署时，应改用带盐值的慢哈希算法（Argon2id、bcrypt）。
- **服务器数据**：`/output` 仅公开项目的媒体文件（音频、图片、导入的文件）；`profiles.json`、`config.json`、`projects.json` 以及 `project.json` 绝不会对外提供服务
- **对话限制**：16 岁以下默认禁用 AI 对话，可由家长手动启用

### 多档案系统

- 支持多档案，包含姓名、年龄、头像和语言偏好
- **按档案配置语音**（`Profile.mistralVoices?: { host?, guest? }` — 每个角色均为可选）— 每个孩子都可以拥有专属的播客/语音测验双语音组合
- **按档案配置主题**（`Profile.theme: 'dark' | 'light'`）— 切换档案时自动切换主题，并在后端持久化保存
- 项目通过 `profileId` 与档案关联；没有关联档案的旧项目会绑定到第一个打开它的档案，随后按该档案的规则进行内容审核
- 级联删除：删除档案会同时删除其下的所有项目

### API 成本追踪

每次可计费的 Mistral 调用（对话、OCR、STT、TTS、Agents），包括指令检测和语音测验的口头回答在内，均已接入埋点监控，为用户提供**透明**的 € 费用估算。内容审核本身免费，不计入其中。Agent 工具费用也包含在内：每次网页搜索 $0.03、每张生成图片 $0.10（按 Mistral 定价），再加上这些工具产生的 tokens（估算时按 Agent 所用模型的输入费率计算）。

- **权威数据源**：`helpers/pricing.ts` — 按模型前缀配置 `MODEL_PRICING`（例如：`mistral-large` → 输入 0.5 €/百万 tokens，输出 1.5 €/百万 tokens），`PRICING_SOURCES` 附带 Mistral 文档 URL 以便定期重新抓取
- **支持单位**：`tokens`、`characters`（TTS）、`pages`（OCR）、`audio-seconds`（STT）— 由 `helpers/cost-calc.ts` 驱动转换
- **埋点链路**：`helpers/tracked-client.ts`（封装 Mistral 客户端）→ `helpers/usage-context.ts`（AsyncLocalStorage）→ `helpers/cost-calc.ts` → `helpers/cost-persist.ts` → `helpers/cost-middleware.ts`（注入 HTTP 响应）
- **UI**：每次生成费用徽标（`src/partials/cost-badge-gen.html`）、每个来源费用徽标（`cost-badge-src.html`）、仪表盘中的累计总额（`Project.totalCost`）
- **接口**：`/generate/*` 和 `/sources/*` 的响应会为返回对象（`Generation` / `Source`）附加 `estimatedCost`、`usage` 和 `costBreakdown` 字段。`POST /generate/route` 会添加一个 `costDelta: number` 字段用于表示仅路由部分的成本；`POST /detect-consigne`（`{consigne, costDelta}`）及口头回答的核验接口也会返回各自的 `costDelta`。`GET /projects/:pid` 会返回附带 `totalCost`（由 `costLog[]` 累加计算）及完整历史记录的项目详情

### TTS (Mistral Voxtral) 与自定义语音

- **Mistral Voxtral TTS**：默认为 **Voxtral TTS**（`voxtral-mini-tts-2603`），设置中还可选 **Voxtral TTS 3**（`voxtral-mini-tts-3-0`）和 **Voxtral TTS 3.1**（`voxtral-mini-tts-3-1`）这两个支持更多语言原生语音的 Mistral 预览版；100% 基于 Mistral 语音合成，无需额外密钥。系统仅展示所选模型支持的语音：Voxtral TTS 不支持 Voxtral 3 新增的语音
- **自定义语音**：家长可以通过 Mistral Voices API（基于一段音频样本）创建自己的语音，并将其分配给主持人/嘉宾角色——随后播客和语音测验就会用家长的声音朗读，为孩子带来更加沉浸式的体验
- 两个可配置的语音角色：**主持人**（主旁白）与**嘉宾**（播客中的第二个声音）
- 设置中提供完整的 Mistral 语音目录，并支持按语言筛选
- 离开当前视图时，正在播放的音频（复习笔记、播客、听写单词）会自动暂停，并在返回时从暂停处继续播放
- 闪卡朗读的音频在首次收听时生成，并保存在该次生成结果中：每次返回时既不会重新生成，也不会重复计费
- 来源标记（`[Source N]`）不会被朗读出来

### 国际化

- 界面支持 9 种语言：fr, en, es, pt, it, nl, de, hi, ar
- AI 提示词支持 15 种语言（fr, en, es, de, it, pt, nl, ja, zh, ko, ar, hi, pl, ro, sv）
- 可按档案单独配置语言

---

## 技术栈

| 层级 | 技术 | 作用 |
|---|---|---|
| **运行时** | Node.js + TypeScript 6.x | 服务端与类型安全 |
| **后端** | Express 5.x | REST API |
| **开发服务器** | Vite 8.x (Rolldown) + tsx | HMR、Handlebars 局部模板（partials）、代理 |
| **前端** | HTML + TailwindCSS 4.x + Alpine.js 3.x | 响应式界面，由 Vite 编译 TypeScript |
| **模板引擎** | vite-plugin-handlebars | 通过 partials 组合 HTML |
| **AI** | Mistral AI SDK | 对话、OCR、STT、TTS、Agents、内容审核 |
| **TTS** | Mistral Voxtral TTS | `voxtral-mini-tts-2603`（可选 Voxtral TTS 3 和 3.1），内置语音合成 |
| **图标** | Lucide 1.x | SVG 图标库 |
| **网页抓取** | Readability + linkedom | 提取网页正文内容（Firefox 阅读视图技术） |
| **无头浏览器** | Lightpanda | 超轻量无头浏览器（Zig + V8），用于 JS/SPA 页面——抓取回退方案 |
| **Markdown** | Marked | 对话中的 Markdown 渲染 |
| **文件上传** | Multer 2.x | 处理 multipart 表单 |
| **音频** | ffmpeg-static | 音频片段拼接 |
| **测试** | Vitest | 单元测试——由 SonarCloud 统计覆盖率 |
| **持久化** | JSON 文件 | 无外部依赖的存储方案 |

---

## 模型参考

| 模型 | 用途 | 选用原因 |
|---|---|---|
| `mistral-large-2512`（Large 3，固定默认模型） | 复习笔记、闪卡、播客、测验、填空题、对话、语音测验核验、图像 Agent、网页搜索 Agent、指令检测 | 多语言能力与指令遵循最佳；固定版本号是因为自 2026 年 11 月起别名 `mistral-large-latest` 已指向 Large 4，对本项目生成任务而言过慢（官方已宣布 Large 3 将于 30/04/2027 下线） |
| `mistral-5-0-flash` / `mistral-5-0-nano`（Mistral 5 Flash 与 Nano，可选，预览版） | 所有生成任务与对话，可在设置中选择 | 价格更低（每百万 tokens $0.21 / $0.60 及 $0.105 / $0.30）；思考模式始终开启，按输出计费；Mistral 预览版，无法选择退出数据收集 |
| `mistral-ocr-4-1`（OCR 4.1，默认） | 文档 OCR | 印刷体文本、表格、手写内容（$4 / 1000 页） |
| `mistral-ocr-2512`（OCR 3，可选） | 文档 OCR | 可在设置中选择，价格更低（$2 / 1000 页），手写识别效果更好 |
| `voxtral-mini-2602`（Voxtral Mini Transcribe 2，默认） | 语音识别（STT） | 语音输入及语音测验的口头回答（$0.003 / 分钟） |
| `voxtral-mini-transcribe-3-0` / `voxtral-small-transcribe-3-0`（Transcribe 3，可选，预览版） | 语音识别（STT） | 可在设置中选择（$0.0035 / 分钟 与 $0.004 / 分钟） |
| `voxtral-small-transcribe-3-1`（Small Transcribe 3.1，可选，预览版） | 语音识别（STT） | 可在设置中选择（$0.004 / 分钟） |
| `voxtral-mini-tts-2603`（Voxtral TTS，默认） | 语音合成（TTS） | 播客、语音测验、听写、朗读（$16 / 百万字符） |
| `voxtral-mini-tts-3-0` / `voxtral-mini-tts-3-1`（Voxtral TTS 3 与 3.1，可选，预览版） | 语音合成（TTS） | 可在设置中选择，支持更多语言的原生语音（$13 / 百万字符） |
| `mistral-moderation-2603` | 内容审核 | 为儿童/青少年默认拦截 6 个类别（包含 `jailbreaking`） |
| `mistral-small-latest` | 自动路由器 | 快速分析内容以进行路由决策 |

在手机端，“设置”页面会在每个选择器下方显示所选模型的完整标签（价格、“推荐”或“预览版”），避免下拉框收起时文字被截断。

---

## 快速开始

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

> **注意**：Mistral Voxtral TTS 是唯一的 TTS 服务商——除 `MISTRAL_API_KEY` 外，无需额外密钥。

> **用户自行输入的 API 密钥**：`MISTRAL_API_KEY` 现已改为**可选**。若未配置，应用仍可正常启动，并提示每位用户在界面中输入**自己的 Mistral 密钥**。该密钥会**存储在浏览器中**（在安全上下文中通过 Web Crypto + IndexedDB 加密），随每次请求发送——**绝不在服务器端持久化保存**。优先级：档案密钥 > 浏览器全局密钥 > `MISTRAL_API_KEY`（环境变量）。设置 `EUREKAI_REQUIRE_USER_KEY=true` 后，会强制要求每位用户提供自己的密钥（环境变量中的密钥仅用于预加载）。

> **本地 HTTPS（平板/局域网）**：`localhost` 本身已是安全上下文。如需通过局域网（平板）访问，请生成本地证书并启用 HTTPS：这样浏览器就能对其存储的密钥进行加密，且密钥在传输过程中也会被加密：
> ```bash
> ./scripts/gen-cert.sh 192.168.1.42   # mkcert si dispo, sinon openssl self-signed
> export HTTPS_KEY=certs/key.pem HTTPS_CERT=certs/cert.pem
> npm run dev                          # Express + Vite en HTTPS
> ```

### 环境变量

| 变量 | 必填 | 默认值 | 作用 |
|---|---|---|---|
| `MISTRAL_API_KEY` | 可选 | — | Mistral API 密钥（对话、OCR、STT、Voxtral TTS、Agents、内容审核）。若未配置，用户可在应用中自行输入密钥（保存在浏览器中，绝不保存在服务器） |
| `EUREKAI_REQUIRE_USER_KEY` | 可选 | `false` | `true` → 禁用 AI 请求回退到 `MISTRAL_API_KEY`（每位用户**必须**提供自己的密钥）。适用于对外暴露的实例 |
| `HTTPS_KEY` / `HTTPS_CERT` | 可选 | — | TLS 密钥/证书路径（参见 `scripts/gen-cert.sh`）→ Express 与 Vite 以 HTTPS 提供服务（用于局域网/平板安全上下文） |
| `PORT` | 可选 | `3000` | Express 后端 HTTP 端口 |
| `NODE_ENV` | 可选 | `development` | 若为 `production` → Express 从 `dist/` 提供前端服务（否则使用 `public/`） |
| `SONAR_TOKEN` | CI 可选 | — | 仅由 GitHub Actions 的 SonarCloud 工作流使用 |

### 测试、代码质量与贡献

```bash
npm test                # vitest (déclenche pretest : typecheck + lint:complexity + lint:ci + lint:deadcode)
npm run test:coverage   # couverture vitest
npm run lint            # ESLint + typescript-eslint + sonarjs
npm run lint:fix        # auto-fix
npm run format          # prettier
npm run security        # Opengrep (SAST local) — bloque sur finding ERROR
```

**Git 钩子（Husky）**：`pre-commit` 会依次执行 `scripts/pre-commit-fast.sh`（冲突检查、大文件检查、shellcheck）、`lint-staged`，然后运行 `npm test`；`pre-push` 会先执行阻断式检查 `npm audit`（只要任何依赖——哪怕是传递依赖——存在 `critical` 级别漏洞即阻断，参见 `scripts/audit-verdict.mjs`），然后再运行 `npm run security`。只要任意步骤失败，对应的钩子就会阻止 commit/push。

**外部工具（运行应用本身无需安装，但 `pretest` 和 `npm run security` 必需）**：

```bash
# Lizard (Python) pour lint:complexity (CCN > 8 sur l'allowlist)
pipx install lizard          # ou : pipx run lizard

# Opengrep (binaire standalone ~40 Mo) pour npm run security
./scripts/install-opengrep.sh   # installe dans ~/.local/bin/
```

如果缺少这些工具，`npm test` 会在 `pretest` 步骤失败（缺少 lizard），`npm run security` 也会失败（缺少 opengrep）。此时 Husky 钩子将阻止 commit/push。

---

## 容器化部署

镜像已发布至 **GitHub Container Registry**：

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

> **`:U`**：Podman rootless 模式标志，可自动调整数据卷权限。

```bash
# Build local
podman build -t eurekai -f Containerfile .

# Publier sur ghcr.io (mainteneurs)
./scripts/publish-ghcr.sh
```

---

## 项目结构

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

> **致参与代码贡献的 AI Agent**：请查阅 [`CLAUDE.md`](CLAUDE.md)（通用规则、索引）以及按所读取或修改文件动态加载的 [`.claude/rules/`](.claude/rules/) 中的详细规则，以获取详尽的架构上下文、强制性规范（错误码、成本追踪以及提示词中禁止使用元词——即不要出现描述文档类型等元标签词，否则模型会在输出中照搬这些词）和已知注意事项（Lizard CCN、Opengrep、Codacy/Semgrep 迁移）。

---

## API 参考

### 配置
| 方法 | 端点 | 说明 |
|---|---|---|
| `GET` | `/api/config` | 当前配置 |
| `PUT` | `/api/config` | 修改配置（模型、语音、TTS 模型） |
| `GET` | `/api/config/status` | API 状态：`mistral`（是否已配置 Mistral 密钥）、`ttsAvailable`（`mistral` 的别名，Mistral Voxtral 为唯一的 TTS 服务商） |
| `POST` | `/api/config/reset` | 重置为默认配置 |
| `GET` | `/api/config/voices` | 列出 Mistral TTS 语音（可选 `?lang=fr`） |
| `GET` | `/api/moderation-categories` | 可用的内容审核类别 + 按年龄段的默认配置 |
| `POST` | `/api/providers/mistral/validate` | 验证用户输入的 Mistral 密钥——始终返回 200 `{status}`（`ok`/`invalid`/`quota`/`network`/`missing`），不回退至环境变量 |

### 档案
| 方法 | 端点 | 说明 |
|---|---|---|
| `GET` | `/api/profiles` | 列出所有档案 |
| `POST` | `/api/profiles` | 创建档案 |
| `PUT` | `/api/profiles/:id` | 修改档案（15 岁以下需验证 PIN 码；15 分钟内错误 10 次 → 429 `rate_limited`） |
| `DELETE` | `/api/profiles/:id` | 删除档案 + 级联删除关联项目 `{pin?}` → `{ok, deletedProjects}` |

### 项目
| 方法 | 端点 | 说明 |
|---|---|---|
| `GET` | `/api/projects` | 列出项目（`?profileId=` 可选） |
| `POST` | `/api/projects` | 创建项目 `{name, profileId}` |
| `GET` | `/api/projects/:pid` | 项目详情；`?profileId=` 会将未绑定档案的项目关联到打开它的档案 |
| `PUT` | `/api/projects/:pid` | 重命名 `{name}` |
| `DELETE` | `/api/projects/:pid` | 删除项目 |
| `GET` | `/api/projects/:pid/events` | 实时 SSE 事件流（`event: generation`），推送生成状态流转（`completed`/`failed`/`cancelled`）+ keep-alive 心跳 |

### 来源
| 方法 | Endpoint | 描述 |
|---|---|---|
| `POST` | `/api/projects/:pid/sources/upload` | 导入 multipart 文件（JPG/PNG/PDF 使用 OCR，TXT/MD 直接读取） |
| `POST` | `/api/projects/:pid/sources/text` | 自由文本 `{text}` |
| `POST` | `/api/projects/:pid/sources/voice` | 语音 STT（multipart 音频） |
| `POST` | `/api/projects/:pid/sources/websearch` | URL 抓取或网页搜索 `{query}` — 返回来源数组；若所有地址均被拒绝（内网），返回 422 `url_blocked`；若未能创建任何来源，返回 502 `all_sources_failed` |
| `POST` | `/api/projects/:pid/sources/moderate` | 恢复等待中或出错的审核 `{sourceIds?}`（每次调用最多 10 条，等待 ≤ 10 秒） → `{sources: [{id, moderation}]}` |
| `DELETE` | `/api/projects/:pid/sources/:sid` | 删除来源、其导入的文件及依赖该来源的指令 → `{ok, consigne}` |
| `POST` | `/api/projects/:pid/moderate` | 审核 `{text}` |
| `POST` | `/api/projects/:pid/detect-consigne` | 检测复习指令（仅限已验证来源） → `{consigne, costDelta}` |

### 生成
| 方法 | Endpoint | 描述 |
|---|---|---|
| `POST` | `/api/projects/:pid/generate/summary` | 复习笔记 |
| `POST` | `/api/projects/:pid/generate/flashcards` | 闪卡 |
| `POST` | `/api/projects/:pid/generate/quiz` | 选择题测验（4 个选项，仅有一个正确答案） |
| `POST` | `/api/projects/:pid/generate/fill-blank` | 填空题 |
| `POST` | `/api/projects/:pid/generate/dictation` | 听写（单词 + 例句 + 规则，每个单词 1 段 TTS 音频；也会由自动路由推荐） |
| `POST` | `/api/projects/:pid/generate/podcast` | 播客 |
| `POST` | `/api/projects/:pid/generate/image` | 插图 |
| `POST` | `/api/projects/:pid/generate/quiz-vocal` | 语音测验 |
| `POST` | `/api/projects/:pid/generate/quiz-review` | 自适应复习 `{generationId, weakQuestions}` |
| `POST` | `/api/projects/:pid/generate/remediation-summary` | 针对测验错题的定向回顾笔记 `{generationId, weakQuestions}` — 由测验视图中的补救按钮与 `quiz-review` 并行调用 |
| `POST` | `/api/projects/:pid/generate/route` | 路由分析（待启动生成器的计划） — 返回 `{plan, costDelta}`（仅路由成本） |
| `POST` | `/api/projects/:pid/generate/auto/start` | 在服务端启动 Auto 批次 `{runId, …}`：立即返回 202 响应，随后在后台执行分析及各步骤，每个 Mistral 密钥最多同时运行 3 个步骤；刷新页面后批次仍会继续。若该课程已有批次正在运行，则返回 409 `auto_busy` |
| `POST` | `/api/projects/:pid/generate/auto/resume` | 恢复因服务器重启而中断的 Auto 批次 `{runId}`：其中断的步骤将使用本次请求的密钥重新启动，无需重新分析（202 响应） |
| `GET` | `/api/projects/:pid/auto-runs/:runId` | Auto 批次状态：分析、各步骤及每步结果 |
| `POST` | `/api/projects/:pid/auto-runs/:runId/cancel` | 取消整个 Auto 批次（单个步骤可像普通生成一样单独取消） |

所有生成路由均接受 `{sourceIds?, lang?, ageGroup?, count?, useConsigne?}`；若 `ageGroup` 未知或 `lang` 不是有效的语言代码（预期格式：`fr`、`pt-BR`…），则在发起任何 AI 调用之前返回 400 `invalid_input`。此外，`quiz-review` 和 `remediation-summary` 还要求提供 `{generationId, weakQuestions}`，并作用于原测验的来源。

### 生成内容 CRUD
| 方法 | Endpoint | 描述 |
|---|---|---|
| `POST` | `/api/projects/:pid/generations/:gid/quiz-attempt` | 提交测验答案 `{answers}` |
| `POST` | `/api/projects/:pid/generations/:gid/fill-blank-attempt` | 提交填空题答案 `{answers}` |
| `POST` | `/api/projects/:pid/generations/:gid/dictation-attempt` | 提交听写答案 `{answers}`（严格服务端评分） |
| `POST` | `/api/projects/:pid/generations/:gid/vocal-answer` | 验证口头回答（audio + questionIndex）；口头回答在验证前会先经过审核（拒绝则返回 400 `quiz.answerBlocked`），成本通过 `costDelta` 返回 |
| `POST` | `/api/projects/:pid/generations/:gid/read-aloud` | TTS 语音朗读（复习笔记/闪卡） |
| `POST` | `/api/projects/:pid/generations/:gid/cancel` | 取消正在进行的生成（取消 pending 状态任务的唯一途径） |
| `PUT` | `/api/projects/:pid/generations/:gid` | 重命名 `{title}` |
| `DELETE` | `/api/projects/:pid/generations/:gid` | 删除生成内容及其媒体文件（音频、图片） |

### 对话
| 方法 | Endpoint | 描述 |
|---|---|---|
| `GET` | `/api/projects/:pid/chat` | 获取对话历史 |
| `POST` | `/api/projects/:pid/chat` | 发送消息 `{message, lang, ageGroup, useConsigne?}` |
| `DELETE` | `/api/projects/:pid/chat` | 清除对话历史 |

---

## 架构决策

| 决策 | 理由 |
|---|---|
| **选用 Alpine.js 而非 React/Vue** | 占用空间极小，配合由 Vite 编译的 TypeScript 实现轻量级响应式。非常适合时间紧迫的黑客松比赛。 |
| **JSON 文件持久化** | 零依赖，瞬间启动。无需配置任何数据库 — 启动即可使用。 |
| **Vite + Handlebars** | 兼顾两者优势：开发时具备快速的 HMR，使用 HTML 局部模板组织代码，并支持 Tailwind JIT。 |
| **集中管理提示词** | 所有 AI 提示词均集中存放在 `prompts.ts` 中 — 便于迭代、测试以及按语言或年龄组进行适配。 |
| **多生成系统** | 每个生成内容都是一个拥有自身 ID 的独立对象 — 允许每门课程拥有多份复习笔记、测验等。 |
| **按年龄适配提示词** | 4 个具有不同词汇量、复杂度和语气的年龄组 — 相同的内容会根据学习者的不同采取不同的教学方式。 |
| **基于 Agents 的功能** | 图像生成和网页搜索使用临时的 Mistral Agents — 拥有清晰的生命周期并支持自动清理。 |
| **智能 URL 抓取** | 单个字段支持混合输入 URL 和关键词 — URL 通过 Readability（静态页面）抓取并由 Lightpanda（JS/SPA 页面）作为回退方案，关键词则会触发 Mistral web_search Agent。每个结果都会创建一个独立来源。 |
| **100% 采用 Mistral 的 TTS** | Mistral Voxtral TTS（除 `MISTRAL_API_KEY` 外无需额外密钥） — 语音合成已集成到成本链以及按语言解析音色的机制中。 |

---

## 致谢与声明

- **[Mistral AI](https://mistral.ai)** — AI 模型（Large、OCR、Voxtral STT、Voxtral TTS、Moderation、Small）+ Worldwide Hackathon
- **[Alpine.js](https://alpinejs.dev)** — 轻量级响应式框架
- **[TailwindCSS](https://tailwindcss.com)** — 工具类 CSS 框架
- **[Vite](https://vitejs.dev)** — 前端构建工具
- **[Lucide](https://lucide.dev)** — 图标库
- **[Marked](https://marked.js.org)** — Markdown 解析器
- **[Readability](https://github.com/mozilla/readability)** — 网页内容提取（Firefox Reader View 技术）
- **[Lightpanda](https://lightpanda.io)** — 用于抓取 JS/SPA 页面的超轻量级无头浏览器
- **[Luciole](https://luciole-vision.com)** — 专为视障读者设计的字体，© Laurent Bourcellier & Jonathan Perez，[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)（用户档案中的“阅读舒适度”选项）

项目于 Mistral AI Worldwide Hackathon（2026 年 3 月）期间发起，完全通过 AI 借助 [Claude Code](https://code.claude.com/)、[Codex](https://openai.com/codex/) 和 [Gemini CLI](https://geminicli.com/) 开发完成。

---

## 作者

**Julien LS** — [contact@jls42.org](mailto:contact@jls42.org)

## 许可证

[AGPL-3.0](LICENSE) — Copyright (C) 2026 Julien LS

**文章通过 gemini-4-hydrogen-xhigh 从法语翻译为中文。**
