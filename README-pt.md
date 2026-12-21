<p align="center">
  <img src="public/assets/logo.webp" alt="Logotipo da EurekAI" width="120" />
</p>

<h1 align="center">EurekAI</h1>

<p align="center">
  <strong>Transforme qualquer conteúdo em uma experiência de aprendizagem interativa — impulsionado pela <a href="https://mistral.ai">Mistral AI</a>.</strong>
</p>

<p align="center">
  <a href="README-en.md">🇬🇧 English</a> · <a href="README-es.md">🇪🇸 Español</a> · <a href="README-pt.md">🇧🇷 Português</a> · <a href="README-de.md">🇩🇪 Deutsch</a> · <a href="README-it.md">🇮🇹 Italiano</a> · <a href="README-nl.md">🇳🇱 Nederlands</a> · <a href="README-ar.md">🇸🇦 العربية</a><br>
  <a href="README-hi.md">🇮🇳 हिन्दी</a> · <a href="README-zh.md">🇨🇳 中文</a> · <a href="README-ja.md">🇯🇵 日本語</a> · <a href="README-ko.md">🇰🇷 한국어</a> · <a href="README-pl.md">🇵🇱 Polski</a> · <a href="README-ro.md">🇷🇴 Română</a> · <a href="README-sv.md">🇸🇪 Svenska</a>
</p>

<p align="center">
  <a href="https://www.youtube.com/watch?v=_b1TQz2leoI"><img src="https://img.shields.io/badge/▶️_Voir_la_démo-YouTube-red?style=for-the-badge&logo=youtube" alt="Demonstração no YouTube"></a>
</p>

<h4 align="center">📊 Qualidade do código</h4>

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

## A história — Por que EurekAI?

**EurekAI** nasceu durante o [Mistral AI Worldwide Hackathon](https://luma.com/mistralhack-online) ([site oficial](https://worldwide-hackathon.mistral.ai/)) (março de 2026). Eu precisava de um tema — e a ideia veio de algo muito concreto: eu ajudo regularmente minha filha a se preparar para as provas, e pensei que deveria ser possível tornar isso mais lúdico e interativo graças à IA.

O objetivo: pegar **qualquer entrada** — uma foto da lição, um texto copiado e colado, uma gravação de voz, uma pesquisa na web — e transformá-la em **fichas de revisão, flashcards, quizzes, podcasts, textos com lacunas, ilustrações e muito mais**. Tudo impulsionado pelos modelos da Mistral AI, empresa francesa, o que torna o EurekAI uma solução naturalmente adaptada aos alunos escolarizados em francês.

O [protótipo inicial](https://github.com/jls42/worldwide-hackathon.mistral.ai) foi concebido em 48h durante o hackathon como uma prova de conceito construída sobre os serviços da Mistral — já funcional, mas limitado. Desde então, o EurekAI se tornou um projeto de verdade: textos com lacunas, navegação nos exercícios, scraping web, moderação parental configurável, revisão de código aprofundada e muito mais. Todo o código é gerado por IA — principalmente [Claude Code](https://code.claude.com/), com algumas contribuições via [Codex](https://openai.com/codex/) e [Gemini CLI](https://geminicli.com/).

---

## Visão geral

<p align="center">
  <img src="docs/screenshots/eurekai-tour.gif" alt="Tour guiado pelo EurekAI: fontes, ficha, quiz, flashcards, ilustrações" width="820" />
</p>

| | |
|---|---|
| ![Painel de controle](docs/screenshots/dashboard.webp)<br>**Painel de controle** — gerações recentes, custo estimado por cartão e total do projeto, botão "Auto — Magia!" | ![Fontes](docs/screenshots/sources.webp)<br>**Fontes** — importação de foto/PDF/texto/voz/web, geração em um clique, detecção de instruções |

Cada fonte importada exibe sua [pontuação de confiança OCR, sua moderação e seu custo estimado](docs/screenshots/sources-list.webp).

### Os componentes em ação

| | |
|---|---|
| ![Ficha de revisão](docs/screenshots/notes.gif)<br>**Ficha de revisão** — pontos-chave, vocabulário, citações com fontes, leitura em áudio por seção | ![Quiz](docs/screenshots/quiz.gif)<br>**Quiz de múltipla escolha** — apenas uma resposta correta por pergunta, feedback imediato com explicação, navegação passo a passo |
| ![Flashcards](docs/screenshots/flashcards.gif)<br>**Flashcards** — cartão para virar e autoavaliação "eu sabia / eu não sabia" | ![Textos com lacunas](docs/screenshots/fillblank.gif)<br>**Textos com lacunas** — dica sob demanda, validação tolerante |
| ![Ditado](docs/screenshots/dictation.gif)<br>**Ditado** — palavra ditada em áudio, correção rigorosa letra por letra | ![Quiz por voz](docs/screenshots/vocal-quiz.gif)<br>**Quiz por voz** — pergunta lida em voz alta, resposta pelo microfone |
| ![Podcast](docs/screenshots/podcast.gif)<br>**Podcast** — minipodcast com 2 vozes, roteiro dialogado consultável | ![Ilustrações](docs/screenshots/illustrations.gif)<br>**Ilustrações** — imagens educativas geradas por Agente |
| ![Tutor de IA](docs/screenshots/chat.gif)<br>**Tutor de IA** — chat ancorado nos documentos do curso, respostas explicadas, pode gerar quizzes e flashcards | |

### Primeiros passos

| | |
|---|---|
| ![Escolha do perfil](docs/screenshots/login.gif)<br>**Escolha do perfil** — cada criança tem seu espaço, seu avatar e seu idioma | ![Criação de perfil](docs/screenshots/profile-create.gif)<br>**Criação de perfil** — idade, avatar, PIN parental para menores de 15 anos |
| ![Criação de curso](docs/screenshots/course.gif)<br>**Criação de curso** — um projeto por lição, pronto para receber fontes | ![Configurações](docs/screenshots/settings.gif)<br>**Configurações** — status da API, escolha dos modelos de IA com tarifas exibidas |

---

## Funcionalidades

| | Funcionalidade | Descrição |
|---|---|---|
| 📷 | **Importação de arquivos** | Importe suas lições — foto, PDF (via Mistral OCR com pontuação de confiança média, níveis `high`/`medium`/`low`) ou arquivo de texto (TXT, MD). Sessões de upload com nova tentativa por arquivo e progresso individual |
| 📝 | **Entrada de texto** | Digite ou cole qualquer texto diretamente |
| 🎤 | **Entrada por voz** | Grave a si mesmo — o Voxtral STT transcreve sua voz |
| 🌐 | **Web / URL** | Cole uma URL (scraping direto via Readability + Lightpanda) ou digite uma busca (Agente Mistral web_search) |
| 📄 | **Fichas de revisão** | Anotações estruturadas com pontos-chave, vocabulário, citações, curiosidades |
| 🃏 | **Flashcards** | Cartões de perguntas/respostas interativos, leitura em áudio dialogada |
| ❓ | **Quiz de múltipla escolha** | Perguntas com 4 opções sendo apenas uma resposta correta, com revisão adaptativa dos erros (quantidade configurável) |
| ✏️ | **Textos com lacunas** | Exercícios para completar com dicas e validação tolerante |
| 🔤 | **Ditado** | Palavras ditadas em áudio (Voxtral TTS) a partir de uma lista importada, digitação no teclado, correção rigorosa letra por letra com explicação da regra de ortografia |
| 🎙️ | **Podcast** | Minipodcast com 2 vozes em áudio — vozes padrão da Mistral ou vozes personalizadas (pais!) |
| 🖼️ | **Ilustrações** | Imagens educativas geradas por um Agente Mistral |
| 🗣️ | **Quiz por voz** | Perguntas lidas em voz alta (voz personalizada possível), resposta oral, verificação por IA |
| 💬 | **Tutor de IA** | Chat contextual com os documentos do seu curso, com chamada de ferramentas |
| 🧠 | **Roteador automático** | Um roteador baseado no `mistral-small-latest` analisa o conteúdo e propõe uma combinação de geradores entre os 8 tipos disponíveis |
| 🔁 | **Continuidade entre cursos** | Importações, gerações automáticas, gravação no microfone, chat, busca na web e leitura em voz alta continuam no respectivo curso quando você abre outro; uma notificação informa o nome do curso quando termina em outro lugar |
| 🔒 | **Controle parental** | Moderação configurável por perfil (categorias personalizáveis), PIN parental, restrições do chat |
| 🌍 | **Multilíngue** | Interface disponível em 9 idiomas; geração por IA controlável em 15 idiomas via prompts |
| 🔊 | **Leitura em voz alta** | Ouça as fichas e os flashcards (diálogo pergunta/resposta) via Mistral Voxtral TTS |
| 💶 | **Acompanhamento de custos da API** | Estimativa transparente do custo em € de cada geração e fonte (tokens / caracteres / páginas / segundos de áudio). Selo por cartão + total por projeto, visível no painel |
| 🎨 | **Tema por perfil** | Cada perfil escolhe seu tema `dark` ou `light` — salvo com o perfil e reaplicado a cada troca de perfil |

---

## Visão geral da arquitetura

<p align="center">
  <img src="public/assets/architecture-overview.webp" alt="Visão geral da arquitetura" width="800" />
</p>

---

## Mapa de utilização dos modelos

<p align="center">
  <img src="public/assets/model-map.webp" alt="Mapeamento de modelos de IA por tarefa" width="800" />
</p>

---

## Jornada do usuário

<p align="center">
  <img src="public/assets/user-journey.webp" alt="Jornada de aprendizagem do estudante" width="800" />
</p>

---

## Aprofundamento — Funcionalidades

### Entrada multimodal

O EurekAI aceita 4 tipos de fontes, moderadas conforme o perfil (moderação ativada por padrão para perfis infantis e adolescentes):

- **Importação de arquivos** — Arquivos JPG, PNG ou PDF processados por OCR da Mistral — **OCR 4.1** (`mistral-ocr-4-1`) por padrão, **OCR 3** (`mistral-ocr-2512`) como opção nas Configurações (mais barato, ~½ do custo; lê melhor escrita manuscrita) — para texto impresso, tabelas e escrita manuscrita; ou arquivos de texto (TXT, MD) importados diretamente. Os uploads de múltiplos arquivos usam um sistema de **sessões de upload**: progresso individual por arquivo, nova tentativa do arquivo que falhou sem reenviar os outros, descarte da sessão quando concluída. O OCR expõe uma **pontuação de confiança** média (`average`, limitada a `[0,1]`, calculada a partir de `averagePageConfidenceScore` retornados pela Mistral), exibida na interface na forma de selo de nível `high` / `medium` / `low` (limiares ~0,9 / ~0,7) — avisa sem bloquear se a digitalização estiver com baixa qualidade. A cópia do documento enviada à Mistral para OCR é excluída assim que o processamento termina, mesmo em caso de falha.
- **Texto livre** — Digite ou cole qualquer conteúdo. Moderado antes do armazenamento se a moderação estiver ativa.
- **Entrada por voz** — Grave áudio no navegador. Transcrito pelo **Voxtral Mini Transcribe 2** (`voxtral-mini-2602`) por padrão; **Voxtral Mini Transcribe 3**, **Voxtral Small Transcribe 3** e **Voxtral Small Transcribe 3.1** (versões prévias da Mistral) como opção nas Configurações. O idioma da interface é transmitido ao modelo (`language`) para otimizar o reconhecimento.
- **Web / URL** — Cole uma ou mais URLs para fazer scraping do conteúdo diretamente (Readability + Lightpanda para páginas JS), ou digite palavras-chave para uma busca na web via Agente Mistral. O campo único aceita ambos — URLs e palavras-chave são separados automaticamente, e cada resultado cria uma fonte independente.

### Geração de conteúdo por IA

Oito tipos de material de aprendizagem gerados:

| Gerador | Modelo | Saída |
|---|---|---|
| **Ficha de revisão** | `mistral-large-2512` | Título, resumo, pontos-chave, vocabulário, citações, curiosidade |
| **Flashcards** | `mistral-large-2512` | Cartões de P/R com referências às fontes (quantidade configurável) |
| **Quiz de múltipla escolha** | `mistral-large-2512` | Perguntas com 4 opções sendo apenas uma resposta correta, explicações, revisão adaptativa (quantidade configurável) |
| **Textos com lacunas** | `mistral-large-2512` | Frases para completar com dicas, validação tolerante (Levenshtein) |
| **Ditado** | `mistral-large-2512` + Voxtral TTS | Palavras-chave ditadas em áudio (1 MP3/palavra) → digitação no teclado → correção rigorosa (um acento esquecido conta como erro) com regra explicada |
| **Podcast** | `mistral-large-2512` + Voxtral TTS | Roteiro de 2 vozes → áudio MP3 |
| **Ilustração** | Agente `mistral-large-2512` | Imagem educativa via ferramenta `image_generation` |
| **Quiz por voz** | `mistral-large-2512` + Voxtral TTS + STT | Perguntas TTS → resposta STT → verificação por IA |

### Tutor de IA por chat

Um tutor conversacional com acesso completo aos documentos do curso:

- Utiliza `mistral-large-2512`
- **Chamada de ferramentas**: pode gerar fichas, flashcards, quizzes ou textos com lacunas durante a conversa
- Histórico de 50 mensagens por curso
- Moderação se ativada para o perfil: a mensagem é verificada, e as fontes sinalizadas, aquelas cuja verificação falhou e as ainda não verificadas são descartadas do contexto e das ferramentas (a verificação das fontes com falha ou ainda não verificadas é relançada antes, por no máximo 5 s)

### Roteador automático

O roteador usa `mistral-small-latest` para analisar o conteúdo das fontes e propor os geradores mais relevantes dentre os 8 disponíveis. A interface exibe o progresso em tempo real: primeiro uma fase de análise e depois as gerações individuais com possibilidade de cancelamento.

O Auto roda no servidor: ele continua se a página for recarregada, se outro curso for aberto ou se você trocar de perfil, e apenas um Auto por vez roda por curso (uma segunda aba se conecta ao que está em andamento). O servidor inicia no máximo 3 gerações simultaneamente por chave Mistral. Cada geração concluída tem sua própria mensagem e, em seguida, um balanço final é exibido uma única vez; se terminar enquanto outro curso estiver sendo exibido, a mensagem informa o nome do curso. Uma geração cancelada individualmente não conta como falha no balanço. "Cancelar tudo" interrompe todo o lote do curso, com uma única mensagem. Se o servidor reiniciar durante um Auto, este é sinalizado como interrompido, com um botão "Retomar" que reinicia apenas as gerações que não haviam terminado, sem refazer a análise.

No máximo 3 gerações longas iniciadas a partir da aba rodam ao mesmo tempo (gerações iniciadas uma a uma, fichas de reforço): as seguintes aguardam sua vez, e um curso abre sem esperar o término das gerações em andamento.

### Aprendizagem adaptativa

- **Estatísticas de quiz**: acompanhamento das tentativas e da precisão por pergunta
- **Revisão de quiz**: gera 5-10 novas perguntas visando os conceitos com maior dificuldade, a partir das fontes do quiz original (a trava de moderação aplica-se a essas mesmas fontes)
- **Detecção de instruções**: detecta as instruções de revisão ("Eu sei minha lição se eu souber...") e as prioriza nos geradores textuais compatíveis (ficha, flashcards, quiz, textos com lacunas). Com a moderação ativa, a detecção aguarda a verificação das fontes e lê apenas as consideradas seguras; a instrução mantém a lista de suas fontes originais: se uma delas for sinalizada, a instrução não é exibida nem aplicada, e se uma delas for excluída, a instrução é apagada. Seu custo é contabilizado

### Segurança e controlo parental

- **4 grupos etários**: criança (≤10 anos), adolescente (11-15), estudante (16-25), adulto (26+)
- **Moderação de conteúdo**: `mistral-moderation-2603` (Mistral Moderation 2) com 11 categorias disponíveis, 6 bloqueadas por predefinição para novos perfis criança/adolescente (`sexual`, `hate_and_discrimination`, `violence_and_threats`, `criminal`, `selfharm`, `jailbreaking`; `criminal` adicionado após uma medição em 50 lições, incluindo história, sem qualquer falso positivo). Categorias personalizáveis por perfil nas definições; o Moderation 2 dividiu a antiga categoria «conteúdo perigoso» em `dangerous` + `criminal` (os perfis existentes são migrados automaticamente e as categorias bloqueadas também se aplicam às fontes já importadas). Segurança por predefinição: se a resposta do modelo não permitir verificar uma categoria bloqueada, o conteúdo é recusado («Moderação indisponível»); com a moderação ativa, tanto a geração como o chat excluem as fontes sinalizadas, as fontes cuja verificação falhou e as que estão em curso de verificação. Uma fonte nunca verificada (importada quando a moderação estava desativada, ou um projeto antigo associado a um perfil) é verificada antes da utilização. Uma moderação interrompida por um reinício é retomada no arranque se a chave do servidor o permitir; caso contrário, tal como uma moderação que deu erro, é retomada ao abrir o projeto ou na geração seguinte. Um botão «Verificar novamente» relança a verificação a pedido. Com a moderação ativa, enquanto uma fonte não for considerada segura, o seu conteúdo é ocultado da criança (pré-visualização, texto, documento original); um dos pais pode exibi-lo com o seu PIN, para uma única consulta. A resposta oral do quiz vocal é moderada antes de ser verificada. ID datado fixado em `helpers/moderation-model.ts`: o alias `-latest`, obsoleto, já não é listado pela API.
- **PIN parental**: hash SHA-256, obrigatório para perfis com menos de 15 anos; no máximo 10 códigos errados por quarto de hora e por endereço IP (429 `rate_limited`). Para uma implementação em produção, prever um hash lento com salt (Argon2id, bcrypt).
- **Dados do servidor**: `/output` publica apenas os ficheiros multimédia dos projetos (áudio, imagens, ficheiros importados); `profiles.json`, `config.json`, `projects.json` e os `project.json` nunca são servidos
- **Restrições do chat**: chat de IA desativado por predefinição para menores de 16 anos, ativável pelos pais

### Sistema multiperfis

- Múltiplos perfis com nome, idade, avatar, preferências de idioma
- **Vozes por perfil** (`Profile.mistralVoices?: { host?, guest? }` — cada papel é opcional) — cada criança pode ter o seu par de vozes de podcast/quiz vocal
- **Tema por perfil** (`Profile.theme: 'dark' | 'light'`) — alternância automática ao mudar de perfil, persistida do lado do backend
- Projetos ligados aos perfis através de `profileId`; um projeto antigo sem perfil é associado ao primeiro perfil que o abrir e depois moderado de acordo com esse perfil
- Eliminação em cascata: eliminar um perfil elimina todos os seus projetos

### Monitorização dos custos da API

Cada chamada Mistral faturável (chat, OCR, STT, TTS, agentes), incluindo deteção de instruções e respostas orais do quiz vocal, é instrumentada para fornecer uma estimativa em € **transparente** ao utilizador. A moderação, gratuita, não é contabilizada. Os custos das ferramentas dos agentes estão incluídos: 0,03 $ por pesquisa web e 0,10 $ por imagem gerada (tarifas Mistral), além dos tokens produzidos por essas ferramentas, que a estimativa contabiliza à tarifa de entrada do modelo do agente.

- **Fonte de verdade**: `helpers/pricing.ts` — `MODEL_PRICING` por prefixo de modelo (ex: `mistral-large` → input 0,5 €/M tokens, output 1,5 €/M tokens), `PRICING_SOURCES` com URLs da documentação Mistral para re-scraping periódico
- **Unidades suportadas**: `tokens`, `characters` (TTS), `pages` (OCR), `audio-seconds` (STT) — conversão orientada por `helpers/cost-calc.ts`
- **Cadeia de instrumentação**: `helpers/tracked-client.ts` (envolve o cliente Mistral) → `helpers/usage-context.ts` (AsyncLocalStorage) → `helpers/cost-calc.ts` → `helpers/cost-persist.ts` → `helpers/cost-middleware.ts` (injeção na resposta HTTP)
- **UI**: distintivo de custo por geração (`src/partials/cost-badge-gen.html`), por fonte (`cost-badge-src.html`), total acumulado no painel (`Project.totalCost`)
- **Endpoints**: as respostas `/generate/*` e `/sources/*` decoram o objeto devolvido (`Generation` / `Source`) com `estimatedCost`, `usage` e `costBreakdown`. `POST /generate/route` adiciona um campo `costDelta: number` apenas para o custo do encaminhamento; `POST /detect-consigne` (`{consigne, costDelta}`) e a verificação de uma resposta oral também devolvem o seu `costDelta`. `GET /projects/:pid` devolve o projeto enriquecido com `totalCost` (soma calculada a partir de `costLog[]`) + o histórico completo

### TTS (Mistral Voxtral) e vozes personalizadas

- **Mistral Voxtral TTS**: **Voxtral TTS** (`voxtral-mini-tts-2603`) por predefinição, **Voxtral TTS 3** (`voxtral-mini-tts-3-0`) e **Voxtral TTS 3.1** (`voxtral-mini-tts-3-1`), pré-visualizações Mistral com vozes nativas em mais idiomas, opcionais nas Definições; síntese de voz 100% Mistral, sem necessidade de chave adicional. Apenas são propostas as vozes que o modelo escolhido aceita: o Voxtral TTS recusa as vozes adicionadas com o Voxtral 3
- **Vozes personalizadas**: os pais podem criar as suas próprias vozes através da API Mistral Voices (a partir de uma amostra de áudio) e atribuí-las aos papéis de anfitrião/convidado — os podcasts e quizzes vocais passam então a ser lidos com a voz de um dos pais, tornando a experiência ainda mais imersiva para a criança
- Dois papéis vocais configuráveis: **anfitrião** (narrador principal) e **convidado** (segunda voz do podcast)
- Catálogo completo das vozes Mistral disponível nas definições, filtrável por idioma
- Uma leitura (ficha, podcast, palavra de ditado) entra em pausa quando se sai da sua vista e retoma a partir de onde parou
- O áudio da leitura em voz alta das flashcards é criado na primeira audição e depois guardado na respetiva geração: não é recriado nem faturado novamente em cada regresso
- Os marcadores de fontes (`[Source N]`) não são lidos em voz alta

### Internacionalização

- Interface disponível em 9 idiomas: fr, en, es, pt, it, nl, de, hi, ar
- Os prompts de IA suportam 15 idiomas (fr, en, es, de, it, pt, nl, ja, zh, ko, ar, hi, pl, ro, sv)
- Idioma configurável por perfil

---

## Stack técnica

| Camada | Tecnologia | Papel |
|---|---|---|
| **Runtime** | Node.js + TypeScript 6.x | Servidor e segurança de tipos |
| **Backend** | Express 5.x | API REST |
| **Servidor de desenvolvimento** | Vite 8.x (Rolldown) + tsx | HMR, partials Handlebars, proxy |
| **Frontend** | HTML + TailwindCSS 4.x + Alpine.js 3.x | Interface reativa, TypeScript compilado pelo Vite |
| **Templating** | vite-plugin-handlebars | Composição HTML por partials |
| **IA** | Mistral AI SDK | Chat, OCR, STT, TTS, Agentes, Moderação |
| **TTS** | Mistral Voxtral TTS | `voxtral-mini-tts-2603` (Voxtral TTS 3 e 3.1 opcionais), síntese de voz integrada |
| **Ícones** | Lucide 1.x | Biblioteca de ícones SVG |
| **Scraping web** | Readability + linkedom | Extração do conteúdo principal das páginas web (tecnologia Firefox Reader View) |
| **Headless browser** | Lightpanda | Navegador headless ultraleve (Zig + V8) para páginas JS/SPA — fallback de scraping |
| **Markdown** | Marked | Renderização Markdown no chat |
| **Envio de ficheiros** | Multer 2.x | Gestão de formulários multipart |
| **Áudio** | ffmpeg-static | Concatenação de segmentos de áudio |
| **Testes** | Vitest | Testes unitários — cobertura medida pelo SonarCloud |
| **Persistência** | Ficheiros JSON | Armazenamento sem dependências |

---

## Referência dos modelos

| Modelo | Utilização | Porquê |
|---|---|---|
| `mistral-large-2512` (Large 3, predefinição fixada) | Ficha, Flashcards, Podcast, Quiz, Textos com lacunas, Chat, Verificação de quiz vocal, Agente Image, Agente Web Search, Deteção de instruções | Melhor multilinguismo + seguimento de instruções; fixado porque o alias `mistral-large-latest` serve o Large 4 desde novembro de 2026, demasiado lento para as nossas gerações (remoção do Large 3 anunciada para 30/04/2027) |
| `mistral-5-0-flash` / `mistral-5-0-nano` (Mistral 5 Flash e Nano, opção, pré-visualização) | Todas as gerações e o chat, à escolha nas Definições | Mais baratos ($0,21 / $0,60 e $0,105 / $0,30 por M tokens); raciocínio sempre ativo, faturado na saída; pré-visualização Mistral, sem possibilidade de recusar a recolha de dados |
| `mistral-ocr-4-1` (OCR 4.1, predefinição) | OCR de documentos | Texto impresso, tabelas, escrita manuscrita ($4 / 1000 páginas) |
| `mistral-ocr-2512` (OCR 3, opção) | OCR de documentos | Selecionável nas Definições, mais barato ($2 / 1000 páginas), lê melhor a escrita manuscrita |
| `voxtral-mini-2602` (Voxtral Mini Transcribe 2, predefinição) | Reconhecimento de voz (STT) | Entrada de voz e respostas orais do quiz vocal ($0,003 / min) |
| `voxtral-mini-transcribe-3-0` / `voxtral-small-transcribe-3-0` (Transcribe 3, opção, pré-visualização) | Reconhecimento de voz (STT) | Selecionáveis nas Definições ($0,0035 / min e $0,004 / min) |
| `voxtral-small-transcribe-3-1` (Small Transcribe 3.1, opção, pré-visualização) | Reconhecimento de voz (STT) | Selecionável nas Definições ($0,004 / min) |
| `voxtral-mini-tts-2603` (Voxtral TTS, predefinição) | Síntese de voz (TTS) | Podcasts, quiz vocal, ditado, leitura em voz alta ($16 / M caracteres) |
| `voxtral-mini-tts-3-0` / `voxtral-mini-tts-3-1` (Voxtral TTS 3 e 3.1, opção, pré-visualização) | Síntese de voz (TTS) | Selecionáveis nas Definições, vozes nativas em mais idiomas ($13 / M caracteres) |
| `mistral-moderation-2603` | Moderação de conteúdo | 6 categorias bloqueadas para criança/adolescente (incluindo `jailbreaking`) |
| `mistral-small-latest` | Encaminhador automático | Análise rápida do conteúdo para decisões de encaminhamento |

No telemóvel, as Definições apresentam por baixo de cada seletor a etiqueta completa do modelo escolhido (preço, «Recomendado» ou «Pré-visualização»), que o menu fechado cortava.

---

## Arranque rápido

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

> **Nota**: o Mistral Voxtral TTS é o único fornecedor de TTS — nenhuma chave adicional é necessária para além de `MISTRAL_API_KEY`.

> **Chave API introduzida pelo utilizador**: `MISTRAL_API_KEY` é agora **opcional**. Se estiver ausente, a aplicação arranca na mesma e convida cada utilizador a introduzir **a sua própria chave Mistral** na interface. A chave é **armazenada no navegador** (cifrada através de Web Crypto + IndexedDB em contexto seguro) e enviada por pedido — **nunca persistida no servidor**. Precedência: chave do perfil > chave global do navegador > `MISTRAL_API_KEY` (env). Definir `EUREKAI_REQUIRE_USER_KEY=true` obriga cada utilizador a fornecer a sua chave (a chave de ambiente passa a servir apenas para pré-carregamentos).

> **HTTPS local (tablet/LAN)**: `localhost` já é um contexto seguro. Para um acesso LAN (tablet), gera um certificado local e ativa HTTPS: o navegador pode então cifrar a chave que armazena, e a chave é cifrada durante o transporte:
> ```bash
> ./scripts/gen-cert.sh 192.168.1.42   # mkcert si dispo, sinon openssl self-signed
> export HTTPS_KEY=certs/key.pem HTTPS_CERT=certs/cert.pem
> npm run dev                          # Express + Vite en HTTPS
> ```

### Variáveis de ambiente

| Variável | Obrigatório | Predefinição | Papel |
|---|---|---|---|
| `MISTRAL_API_KEY` | opcional | — | Chave API Mistral (chat, OCR, STT, TTS Voxtral, agentes, moderação). Se ausente, o utilizador introduz a sua chave na aplicação (armazenada no navegador, nunca no servidor) |
| `EUREKAI_REQUIRE_USER_KEY` | opcional | `false` | `true` → desativa o fallback para `MISTRAL_API_KEY` nos pedidos de IA (cada utilizador DEVE fornecer a sua chave). Útil numa instância exposta |
| `HTTPS_KEY` / `HTTPS_CERT` | opcional | — | Caminhos chave/certificado TLS (cf. `scripts/gen-cert.sh`) → Express e Vite servem em HTTPS (contexto seguro LAN/tablet) |
| `PORT` | opcional | `3000` | Porta HTTP do backend Express |
| `NODE_ENV` | opcional | `development` | Se `production` → o Express serve o frontend a partir de `dist/` (caso contrário `public/`) |
| `SONAR_TOKEN` | opcional CI | — | Utilizado apenas pelo workflow GitHub Actions SonarCloud |

### Testes, qualidade de código e contribuição

```bash
npm test                # vitest (déclenche pretest : typecheck + lint:complexity + lint:ci + lint:deadcode)
npm run test:coverage   # couverture vitest
npm run lint            # ESLint + typescript-eslint + sonarjs
npm run lint:fix        # auto-fix
npm run format          # prettier
npm run security        # Opengrep (SAST local) — bloque sur finding ERROR
```

**Hooks Git (Husky)**: `pre-commit` encadeia `scripts/pre-commit-fast.sh` (conflitos, ficheiros grandes, shellcheck), `lint-staged` e depois `npm test`; `pre-push` executa primeiro uma verificação bloqueante `npm audit` (bloqueia assim que uma dependência, mesmo transitiva, tem uma vulnerabilidade de nível `critical`, cf. `scripts/audit-verdict.mjs`) e depois `npm run security`. Cada hook bloqueia o commit/push assim que uma das suas etapas falha.

**Ferramentas externas (facultativas para executar a aplicação, indispensáveis para `pretest` e para `npm run security`)**:

```bash
# Lizard (Python) pour lint:complexity (CCN > 8 sur l'allowlist)
pipx install lizard          # ou : pipx run lizard

# Opengrep (binaire standalone ~40 Mo) pour npm run security
./scripts/install-opengrep.sh   # installe dans ~/.local/bin/
```

Sem estas ferramentas, `npm test` falha em `pretest` (lizard ausente) e `npm run security` falha (opengrep ausente). Os hooks husky bloqueiam então o commit/push.

---

## Implementação com contentor

A imagem é publicada no **GitHub Container Registry**:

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

> **`:U`**: flag Podman rootless que ajusta automaticamente as permissões do volume.

```bash
# Build local
podman build -t eurekai -f Containerfile .

# Publier sur ghcr.io (mainteneurs)
./scripts/publish-ghcr.sh
```

---

## Estrutura do projeto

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

> **Para os agentes de IA que contribuem para o código**: consultar [`CLAUDE.md`](CLAUDE.md) (regras transversais, índice) e as regras detalhadas de [`.claude/rules/`](.claude/rules/), carregadas a pedido consoante os ficheiros lidos ou modificados, para o contexto detalhado da arquitetura, as regras obrigatórias (códigos de erro, cost tracking e prompts sem palavras meta, ou seja, sem qualificativos do documento como o seu tipo, pois o modelo copiaria essas palavras nas suas saídas) e as armadilhas conhecidas (Lizard CCN, Opengrep, migração Codacy/Semgrep).

---

## Referência da API

### Config
| Método | Endpoint | Descrição |
|---|---|---|
| `GET` | `/api/config` | Configuração atual |
| `PUT` | `/api/config` | Modificar a configuração (modelos, vozes, modelo TTS) |
| `GET` | `/api/config/status` | Estado das APIs: `mistral` (chave Mistral definida), `ttsAvailable` (alias de `mistral`, Mistral Voxtral é o único fornecedor de TTS) |
| `POST` | `/api/config/reset` | Repor a configuração predefinida |
| `GET` | `/api/config/voices` | Listar as vozes Mistral TTS (opcional `?lang=fr`) |
| `GET` | `/api/moderation-categories` | Categorias de moderação disponíveis + predefinições por idade |
| `POST` | `/api/providers/mistral/validate` | Validar uma chave Mistral introduzida pelo utilizador — sempre 200 `{status}` (`ok`/`invalid`/`quota`/`network`/`missing`), sem fallback de ambiente |

### Perfis
| Método | Endpoint | Descrição |
|---|---|---|
| `GET` | `/api/profiles` | Listar todos os perfis |
| `POST` | `/api/profiles` | Criar um perfil |
| `PUT` | `/api/profiles/:id` | Modificar um perfil (PIN obrigatório para < 15 anos; 10 PINs errados / 15 min → 429 `rate_limited`) |
| `DELETE` | `/api/profiles/:id` | Eliminar um perfil + cascata projetos `{pin?}` → `{ok, deletedProjects}` |

### Projetos
| Método | Endpoint | Descrição |
|---|---|---|
| `GET` | `/api/projects` | Listar os projetos (`?profileId=` opcional) |
| `POST` | `/api/projects` | Criar um projeto `{name, profileId}` |
| `GET` | `/api/projects/:pid` | Detalhes do projeto; `?profileId=` associa um projeto sem perfil ao perfil que o abre |
| `PUT` | `/api/projects/:pid` | Mudar o nome `{name}` |
| `DELETE` | `/api/projects/:pid` | Eliminar o projeto |
| `GET` | `/api/projects/:pid/events` | Fluxo SSE em tempo real (`event: generation`) das transições de geração (`completed`/`failed`/`cancelled`) + heartbeat keep-alive |

### Fontes
| Método | Endpoint | Descrição |
|---|---|---|
| `POST` | `/api/projects/:pid/sources/upload` | Importação de arquivos multipart (OCR para JPG/PNG/PDF, leitura direta para TXT/MD) |
| `POST` | `/api/projects/:pid/sources/text` | Texto livre `{text}` |
| `POST` | `/api/projects/:pid/sources/voice` | Voz STT (áudio multipart) |
| `POST` | `/api/projects/:pid/sources/websearch` | Scraping de URL ou pesquisa na web `{query}` — retorna um array de fontes; 422 `url_blocked` se todos os endereços forem recusados (rede interna), 502 `all_sources_failed` se nenhuma fonte puder ser criada |
| `POST` | `/api/projects/:pid/sources/moderate` | Retomar as moderações pendentes ou com erro `{sourceIds?}` (no máximo 10 por chamada, espera ≤ 10 s) → `{sources: [{id, moderation}]}` |
| `DELETE` | `/api/projects/:pid/sources/:sid` | Excluir uma fonte, seu arquivo importado e a instrução dependente → `{ok, consigne}` |
| `POST` | `/api/projects/:pid/moderate` | Moderar `{text}` |
| `POST` | `/api/projects/:pid/detect-consigne` | Detectar as instruções de revisão (apenas fontes verificadas) → `{consigne, costDelta}` |

### Geração
| Método | Endpoint | Descrição |
|---|---|---|
| `POST` | `/api/projects/:pid/generate/summary` | Ficha de revisão |
| `POST` | `/api/projects/:pid/generate/flashcards` | Flashcards |
| `POST` | `/api/projects/:pid/generate/quiz` | Quiz de múltipla escolha (4 opções, apenas uma resposta correta) |
| `POST` | `/api/projects/:pid/generate/fill-blank` | Textos com lacunas |
| `POST` | `/api/projects/:pid/generate/dictation` | Ditado (palavras + frases de exemplo + regras, 1 áudio TTS por palavra; também proposto pelo auto-router) |
| `POST` | `/api/projects/:pid/generate/podcast` | Podcast |
| `POST` | `/api/projects/:pid/generate/image` | Ilustração |
| `POST` | `/api/projects/:pid/generate/quiz-vocal` | Quiz por voz |
| `POST` | `/api/projects/:pid/generate/quiz-review` | Revisão adaptativa `{generationId, weakQuestions}` |
| `POST` | `/api/projects/:pid/generate/remediation-summary` | Ficha de revisão focada nas questões erradas de um quiz `{generationId, weakQuestions}` — chamada em paralelo com `quiz-review` pelo botão de remediação da visualização do quiz |
| `POST` | `/api/projects/:pid/generate/route` | Análise de roteamento (plano dos geradores a executar) — retorna `{plan, costDelta}` (apenas o custo do roteamento) |
| `POST` | `/api/projects/:pid/generate/auto/start` | Iniciar um lote Auto no servidor `{runId, …}`: resposta 202 imediata, seguida de análise e etapas em segundo plano, no máximo 3 etapas simultâneas por chave Mistral; o lote continua se a página for recarregada. 409 `auto_busy` se um lote já estiver em execução neste curso |
| `POST` | `/api/projects/:pid/generate/auto/resume` | Retomar um lote Auto interrompido por uma reinicialização do servidor `{runId}`: suas etapas interrompidas recomeçam com a chave desta requisição, sem refazer a análise (resposta 202) |
| `GET` | `/api/projects/:pid/auto-runs/:runId` | Estado de um lote Auto: análise, etapas e resultado de cada uma |
| `POST` | `/api/projects/:pid/auto-runs/:runId/cancel` | Cancelar um lote Auto inteiro (uma etapa isolada é cancelada como uma geração) |

Todas as rotas de geração aceitam `{sourceIds?, lang?, ageGroup?, count?, useConsigne?}`; um `ageGroup` desconhecido ou um `lang` que não seja um código de idioma válido (esperado: `fr`, `pt-BR`…) → 400 `invalid_input`, antes de qualquer chamada de IA. `quiz-review` e `remediation-summary` exigem ainda `{generationId, weakQuestions}` e baseiam-se nas fontes do quiz original.

### CRUD Gerações
| Método | Endpoint | Descrição |
|---|---|---|
| `POST` | `/api/projects/:pid/generations/:gid/quiz-attempt` | Enviar as respostas do quiz `{answers}` |
| `POST` | `/api/projects/:pid/generations/:gid/fill-blank-attempt` | Enviar as respostas dos textos com lacunas `{answers}` |
| `POST` | `/api/projects/:pid/generations/:gid/dictation-attempt` | Enviar as respostas do ditado `{answers}` (pontuação estrita no servidor) |
| `POST` | `/api/projects/:pid/generations/:gid/vocal-answer` | Verificar uma resposta oral (áudio + questionIndex); a resposta oral é moderada antes de ser verificada (recusa: 400 `quiz.answerBlocked`), custo retornado em `costDelta` |
| `POST` | `/api/projects/:pid/generations/:gid/read-aloud` | Leitura TTS em voz alta (fichas/flashcards) |
| `POST` | `/api/projects/:pid/generations/:gid/cancel` | Cancelar uma geração em andamento (única forma de cancelar um pending) |
| `PUT` | `/api/projects/:pid/generations/:gid` | Renomear `{title}` |
| `DELETE` | `/api/projects/:pid/generations/:gid` | Excluir a geração e suas mídias (áudio, imagem) |

### Chat
| Método | Endpoint | Descrição |
|---|---|---|
| `GET` | `/api/projects/:pid/chat` | Obter o histórico do chat |
| `POST` | `/api/projects/:pid/chat` | Enviar uma mensagem `{message, lang, ageGroup, useConsigne?}` |
| `DELETE` | `/api/projects/:pid/chat` | Limpar o histórico do chat |

---

## Decisões arquiteturais

| Decisão | Justificativa |
|---|---|
| **Alpine.js em vez de React/Vue** | Pegada mínima, reatividade leve com TypeScript compilado pelo Vite. Perfeito para um hackathon em que a velocidade conta. |
| **Persistência em arquivos JSON** | Zero dependências, inicialização instantânea. Nenhum banco de dados para configurar — basta iniciar e pronto. |
| **Vite + Handlebars** | O melhor dos dois mundos: HMR rápido para o desenvolvimento, partials HTML para a organização do código, Tailwind JIT. |
| **Prompts centralizados** | Todos os prompts de IA em `prompts.ts` — fácil de iterar, testar e adaptar por idioma/faixa etária. |
| **Sistema multigerações** | Cada geração é um objeto independente com seu próprio ID — permite várias fichas, quizzes, etc. por curso. |
| **Prompts adaptados por idade** | 4 faixas etárias com vocabulário, complexidade e tom diferentes — o mesmo conteúdo ensina de maneira diferente conforme o aprendiz. |
| **Funcionalidades baseadas em Agentes** | A geração de imagens e a pesquisa na web utilizam Agentes Mistral temporários — ciclo de vida limpo com limpeza automática. |
| **Scraping inteligente de URLs** | Um único campo aceita URLs e palavras-chave misturadas — as URLs passam por scraping via Readability (páginas estáticas) com fallback para Lightpanda (páginas JS/SPA), e as palavras-chave acionam um Agente Mistral web_search. Cada resultado cria uma fonte independente. |
| **TTS 100% Mistral** | Mistral Voxtral TTS (sem chave adicional além de `MISTRAL_API_KEY`) — síntese de voz integrada à cadeia de custos e à resolução de voz por idioma. |

---

## Créditos e agradecimentos

- **[Mistral AI](https://mistral.ai)** — Modelos de IA (Large, OCR, Voxtral STT, Voxtral TTS, Moderation, Small) + Worldwide Hackathon
- **[Alpine.js](https://alpinejs.dev)** — Framework reativo leve
- **[TailwindCSS](https://tailwindcss.com)** — Framework CSS utilitário
- **[Vite](https://vitejs.dev)** — Ferramenta de build frontend
- **[Lucide](https://lucide.dev)** — Biblioteca de ícones
- **[Marked](https://marked.js.org)** — Parser Markdown
- **[Readability](https://github.com/mozilla/readability)** — Extração de conteúdo web (tecnologia Firefox Reader View)
- **[Lightpanda](https://lightpanda.io)** — Navegador headless ultraleve para scraping de páginas JS/SPA
- **[Luciole](https://luciole-vision.com)** — Fonte desenvolvida para leitores com baixa visão, © Laurent Bourcellier & Jonathan Perez, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (opção «Conforto de leitura» nos perfis)

Iniciado durante o Mistral AI Worldwide Hackathon (março de 2026), desenvolvido integralmente por IA com [Claude Code](https://code.claude.com/), [Codex](https://openai.com/codex/) e [Gemini CLI](https://geminicli.com/).

---

## Autor

**Julien LS** — [contact@jls42.org](mailto:contact@jls42.org)

## Licença

[AGPL-3.0](LICENSE) — Copyright (C) 2026 Julien LS

**Artigo traduzido do fr para o pt com gemini-4-hydrogen-high.**
