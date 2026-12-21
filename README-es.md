<p align="center">
  <img src="public/assets/logo.webp" alt="Logo de EurekAI" width="120" />
</p>

<h1 align="center">EurekAI</h1>

<p align="center">
  <strong>Transforma cualquier contenido en una experiencia de aprendizaje interactiva — impulsado por <a href="https://mistral.ai">Mistral AI</a>.</strong>
</p>

<p align="center">
  <a href="README-en.md">🇬🇧 English</a> · <a href="README-es.md">🇪🇸 Español</a> · <a href="README-pt.md">🇧🇷 Português</a> · <a href="README-de.md">🇩🇪 Deutsch</a> · <a href="README-it.md">🇮🇹 Italiano</a> · <a href="README-nl.md">🇳🇱 Nederlands</a> · <a href="README-ar.md">🇸🇦 العربية</a><br>
  <a href="README-hi.md">🇮🇳 हिन्दी</a> · <a href="README-zh.md">🇨🇳 中文</a> · <a href="README-ja.md">🇯🇵 日本語</a> · <a href="README-ko.md">🇰🇷 한국어</a> · <a href="README-pl.md">🇵🇱 Polski</a> · <a href="README-ro.md">🇷🇴 Română</a> · <a href="README-sv.md">🇸🇪 Svenska</a>
</p>

<p align="center">
  <a href="https://www.youtube.com/watch?v=_b1TQz2leoI"><img src="https://img.shields.io/badge/▶️_Voir_la_démo-YouTube-red?style=for-the-badge&logo=youtube" alt="Demo de YouTube"></a>
</p>

<h4 align="center">📊 Calidad del código</h4>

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

## La historia — ¿Por qué EurekAI?

**EurekAI** nació durante el [Mistral AI Worldwide Hackathon](https://luma.com/mistralhack-online) ([sitio oficial](https://worldwide-hackathon.mistral.ai/)) (marzo de 2026). Necesitaba un tema — y la idea surgió de algo muy concreto: preparo regularmente los exámenes con mi hija, y pensé que debía ser posible hacerlo más lúdico e interactivo gracias a la IA.

El objetivo: tomar **cualquier entrada** —una foto de la lección, un texto copiado y pegado, una grabación de voz, una búsqueda web— y transformarla en **fichas de repaso, flashcards, cuestionarios, podcasts, textos con huecos, ilustraciones y mucho más**. Todo ello impulsado por los modelos de Mistral AI, empresa francesa, lo que convierte a EurekAI en una solución naturalmente adaptada a los alumnos escolarizados en francés.

El [prototipo inicial](https://github.com/jls42/worldwide-hackathon.mistral.ai) se diseñó en 48 h durante el hackathon como una prueba de concepto construida sobre los servicios de Mistral — ya funcional, pero limitado. Desde entonces, EurekAI se ha convertido en un proyecto completo: textos con huecos, navegación entre ejercicios, scraping web, moderación parental configurable, revisión de código en profundidad y mucho más. Todo el código está generado por IA — principalmente con [Claude Code](https://code.claude.com/), junto con algunas aportaciones mediante [Codex](https://openai.com/codex/) y [Gemini CLI](https://geminicli.com/).

---

## Vista previa

<p align="center">
  <img src="docs/screenshots/eurekai-tour.gif" alt="Recorrido guiado por EurekAI: fuentes, ficha, cuestionario, flashcards, ilustraciones" width="820" />
</p>

| | |
|---|---|
| ![Panel de control](docs/screenshots/dashboard.webp)<br>**Panel de control** — generaciones recientes, coste estimado por tarjeta y total del proyecto, botón «Auto — ¡Magia!» | ![Fuentes](docs/screenshots/sources.webp)<br>**Fuentes** — importación de foto/PDF/texto/voz/web, generación en un clic, detección de consigna |

Cada fuente importada muestra su [puntuación de confianza OCR, su moderación y su coste estimado](docs/screenshots/sources-list.webp).

### Los componentes en acción

| | |
|---|---|
| ![Ficha de repaso](docs/screenshots/notes.gif)<br>**Ficha de repaso** — puntos clave, vocabulario, citas con fuente, lectura de audio por sección | ![Cuestionario](docs/screenshots/quiz.gif)<br>**Cuestionario de opción múltiple** — una única respuesta correcta por pregunta, retroalimentación inmediata con explicación, navegación paso a paso |
| ![Flashcards](docs/screenshots/flashcards.gif)<br>**Flashcards** — tarjeta para girar y luego autoevaluación «lo sabía / no lo sabía» | ![Textos con huecos](docs/screenshots/fillblank.gif)<br>**Textos con huecos** — pista bajo demanda, validación tolerante |
| ![Dictado](docs/screenshots/dictation.gif)<br>**Dictado** — palabra dictada en audio, corrección estricta letra a letra | ![Cuestionario por voz](docs/screenshots/vocal-quiz.gif)<br>**Cuestionario por voz** — pregunta leída en voz alta, respuesta por micrófono |
| ![Podcast](docs/screenshots/podcast.gif)<br>**Podcast** — minipodcast a 2 voces, guion dialogado consultable | ![Ilustraciones](docs/screenshots/illustrations.gif)<br>**Ilustraciones** — imágenes educativas generadas por Agente |
| ![Tutor de IA](docs/screenshots/chat.gif)<br>**Tutor de IA** — chat basado en los documentos del curso, respuestas explicadas, puede generar cuestionarios y flashcards | |

### Primeros pasos

| | |
|---|---|
| ![Selección de perfil](docs/screenshots/login.gif)<br>**Selección de perfil** — cada niño tiene su espacio, su avatar y su idioma | ![Creación de perfil](docs/screenshots/profile-create.gif)<br>**Creación de perfil** — edad, avatar, PIN parental para menores de 15 años |
| ![Creación de curso](docs/screenshots/course.gif)<br>**Creación de curso** — un proyecto por lección, listo para recibir fuentes | ![Ajustes](docs/screenshots/settings.gif)<br>**Ajustes** — estado de la API, selección de modelos de IA con tarifas visibles |

---

## Funcionalidades

| | Funcionalidad | Descripción |
|---|---|---|
| 📷 | **Importación de archivos** | Importa tus lecciones — foto, PDF (mediante Mistral OCR con puntuación de confianza promediada, niveles `high`/`medium`/`low`) o archivo de texto (TXT, MD). Sesiones de subida con reintento por archivo y progreso individual |
| 📝 | **Entrada de texto** | Escribe o pega cualquier texto directamente |
| 🎤 | **Entrada de voz** | Grábate — Voxtral STT transcribe tu voz |
| 🌐 | **Web / URL** | Pega una URL (scraping directo mediante Readability + Lightpanda) o escribe una búsqueda (Agente Mistral web_search) |
| 📄 | **Fichas de repaso** | Notas estructuradas con puntos clave, vocabulario, citas, anécdotas |
| 🃏 | **Flashcards** | Tarjetas P/R interactivas, lectura de audio dialogada |
| ❓ | **Cuestionario de opción múltiple** | Preguntas con 4 opciones y una única respuesta correcta, con repaso adaptativo de errores (cantidad configurable) |
| ✏️ | **Textos con huecos** | Ejercicios para completar con pistas y validación tolerante |
| 🔤 | **Dictado** | Palabras dictadas en audio (Voxtral TTS) desde una lista importada, entrada por teclado, corrección estricta letra a letra con explicación de la regla ortográfica |
| 🎙️ | **Podcast** | Minipodcast a 2 voces en audio — voces de Mistral predeterminadas o voces personalizadas (¡de los padres!) |
| 🖼️ | **Ilustraciones** | Imágenes educativas generadas por un Agente Mistral |
| 🗣️ | **Cuestionario por voz** | Preguntas leídas en voz alta (posibilidad de voz personalizada), respuesta oral, verificación por IA |
| 💬 | **Tutor de IA** | Chat contextual con los documentos de tu curso, con llamada a herramientas |
| 🧠 | **Enrutador automático** | Un enrutador basado en `mistral-small-latest` analiza el contenido y propone una combinación de generadores entre los 8 tipos disponibles |
| 🔁 | **Continuidad entre cursos** | Las importaciones, generaciones automáticas, grabaciones de micrófono, chat, búsquedas web y lecturas en voz alta continúan hacia su curso cuando abres otro; una notificación indica el nombre del curso cuando termina en otro lugar |
| 🔒 | **Control parental** | Moderación configurable por perfil (categorías personalizables), PIN parental, restricciones del chat |
| 🌍 | **Multilingüe** | Interfaz disponible en 9 idiomas; generación por IA configurable en 15 idiomas mediante los prompts |
| 🔊 | **Lectura en voz alta** | Escucha las fichas y flashcards (diálogo pregunta/respuesta) mediante Mistral Voxtral TTS |
| 💶 | **Seguimiento de costes de API** | Estimación transparente del coste en € de cada generación y fuente (tokens / caracteres / páginas / segundos de audio). Insignia por tarjeta + total por proyecto, visible en el panel de control |
| 🎨 | **Tema por perfil** | Cada perfil elige su tema `dark` o `light` — se guarda con el perfil y se vuelve a aplicar en cada cambio de perfil |

---

## Visión general de la arquitectura

<p align="center">
  <img src="public/assets/architecture-overview.webp" alt="Visión general de la arquitectura" width="800" />
</p>

---

## Mapa de uso de los modelos

<p align="center">
  <img src="public/assets/model-map.webp" alt="Mapa de modelos de IA por tarea" width="800" />
</p>

---

## Recorrido del usuario

<p align="center">
  <img src="public/assets/user-journey.webp" alt="Recorrido de aprendizaje del estudiante" width="800" />
</p>

---

## En profundidad — Funcionalidades

### Entrada multimodal

EurekAI acepta 4 tipos de fuentes, moderadas según el perfil (moderación activada de forma predeterminada para los perfiles de niño y adolescente):

- **Importación de archivos** — Archivos JPG, PNG o PDF procesados mediante OCR de Mistral — **OCR 4.1** (`mistral-ocr-4-1`) de forma predeterminada, **OCR 3** (`mistral-ocr-2512`) como opción en Ajustes (más económico, ~½ del coste; lee mejor la escritura manuscrita) — para texto impreso, tablas y escritura manuscrita; o archivos de texto (TXT, MD) importados directamente. Las subidas de múltiples archivos utilizan un sistema de **sesiones de subida**: progreso individual por archivo, reintento del archivo fallido sin volver a enviar los demás y cierre de la sesión cuando finaliza. El OCR expone una **puntuación de confianza** promediada (`average`, acotada en `[0,1]`, calculada a partir de `averagePageConfidenceScore` devueltos por Mistral), que se muestra en la interfaz como una insignia de nivel `high` / `medium` / `low` (umbrales ~0,9 / ~0,7) — advierte sin bloquear si el escaneo es de mala calidad. La copia del documento enviada a Mistral para el OCR se elimina en cuanto finaliza el procesamiento, incluso en caso de fallo.
- **Texto libre** — Escribe o pega cualquier contenido. Se modera antes de guardarse si la moderación está activa.
- **Entrada de voz** — Graba audio en el navegador. Transcrito por **Voxtral Mini Transcribe 2** (`voxtral-mini-2602`) de forma predeterminada; **Voxtral Mini Transcribe 3**, **Voxtral Small Transcribe 3** y **Voxtral Small Transcribe 3.1** (versiones preliminares de Mistral) como opción en Ajustes. El idioma de la interfaz se transmite al modelo (`language`) para optimizar el reconocimiento.
- **Web / URL** — Pega una o varias URL para extraer el contenido directamente mediante scraping (Readability + Lightpanda para páginas JS), o escribe palabras clave para realizar una búsqueda web mediante el Agente Mistral. El campo único acepta ambos: las URL y las palabras clave se separan automáticamente, y cada resultado crea una fuente independiente.

### Generación de contenido por IA

Ocho tipos de material de aprendizaje generado:

| Generador | Modelo | Salida |
|---|---|---|
| **Ficha de repaso** | `mistral-large-2512` | Título, resumen, puntos clave, vocabulario, citas, anécdota |
| **Flashcards** | `mistral-large-2512` | Tarjetas P/R con referencias a las fuentes (cantidad configurable) |
| **Cuestionario de opción múltiple** | `mistral-large-2512` | Preguntas con 4 opciones y una única respuesta correcta, explicaciones, repaso adaptativo (cantidad configurable) |
| **Textos con huecos** | `mistral-large-2512` | Frases para completar con pistas, validación tolerante (Levenshtein) |
| **Dictado** | `mistral-large-2512` + Voxtral TTS | Palabras clave dictadas en audio (1 MP3/palabra) → entrada por teclado → corrección estricta (un acento olvidado cuenta como falta) con explicación de la regla |
| **Podcast** | `mistral-large-2512` + Voxtral TTS | Guion a 2 voces → audio MP3 |
| **Ilustración** | Agente `mistral-large-2512` | Imagen educativa mediante la herramienta `image_generation` |
| **Cuestionario por voz** | `mistral-large-2512` + Voxtral TTS + STT | Preguntas TTS → respuesta STT → verificación por IA |

### Tutor de IA por chat

Un tutor conversacional con acceso completo a los documentos del curso:

- Utiliza `mistral-large-2512`
- **Llamada a herramientas**: puede generar fichas, flashcards, cuestionarios o textos con huecos durante la conversación
- Historial de 50 mensajes por curso
- Moderación si está activada para el perfil: se verifica el mensaje y se excluyen del contexto y de las herramientas las fuentes marcadas, aquellas cuya verificación haya fallado y las que aún no se hayan verificado (primero se vuelve a lanzar la verificación de las fuentes fallidas o aún no verificadas, durante 5 s como máximo)

### Enrutador automático

El enrutador utiliza `mistral-small-latest` para analizar el contenido de las fuentes y proponer los generadores más pertinentes entre los 8 disponibles. La interfaz muestra el progreso en tiempo real: primero una fase de análisis y luego las generaciones individuales con posibilidad de cancelación.

El modo Auto se ejecuta en el servidor: continúa si se recarga la página, si se abre otro curso o si se cambia de perfil, y solo se ejecuta un Auto a la vez por curso (una segunda pestaña se une al que está en curso). El servidor lanza como máximo 3 generaciones al mismo tiempo por clave de Mistral. Cada generación finalizada tiene su propio mensaje y, después, se muestra un resumen final una sola vez; si termina mientras se muestra otro curso, el mensaje indica el nombre de su curso. Una generación cancelada individualmente no cuenta como un fallo en el resumen. «Cancelar todo» detiene todo el lote del curso, con un único mensaje. Si el servidor se reinicia durante un Auto, este se señala como interrumpido, con un botón «Reanudar» que relanza únicamente las generaciones que no habían terminado, sin volver a realizar el análisis.

Como máximo 3 generaciones largas lanzadas desde la pestaña se ejecutan al mismo tiempo (generaciones lanzadas una a una, fichas de refuerzo): las siguientes esperan su turno y cualquier curso se abre sin esperar a que terminen las generaciones en curso.

### Aprendizaje adaptativo

- **Estadísticas de cuestionarios**: seguimiento de los intentos y de la precisión por pregunta
- **Repaso de cuestionarios**: genera 5-10 preguntas nuevas centradas en los conceptos débiles, a partir de las fuentes del cuestionario original (el control de moderación se aplica a esas mismas fuentes)
- **Detección de consignas**: detecta las instrucciones de estudio ("Me sé la lección si sé...") y las prioriza en los generadores textuales compatibles (ficha, flashcards, cuestionario, textos con huecos). Con la moderación activa, la detección espera a que se verifiquen las fuentes y solo lee aquellas consideradas seguras; la consigna conserva la lista de sus fuentes de origen: si una de ellas pasa a estar marcada, la consigna no se muestra ni se aplica, y si una de ellas se elimina, la consigna se borra. Su coste se contabiliza

### Seguridad y control parental

- **4 grupos de edad**: niño (≤10 años), adolescente (11-15), estudiante (16-25), adulto (26+)
- **Moderación de contenido**: `mistral-moderation-2603` (Mistral Moderation 2) con 11 categorías disponibles, 6 bloqueadas de forma predeterminada para los nuevos perfiles de niño/adolescente (`sexual`, `hate_and_discrimination`, `violence_and_threats`, `criminal`, `selfharm`, `jailbreaking`; `criminal` añadido tras una medición en 50 lecciones, incluida historia, sin ningún falso positivo). Categorías personalizables por perfil en los ajustes; Moderation 2 dividió la antigua categoría «contenido peligroso» en `dangerous` + `criminal` (los perfiles existentes se migran automáticamente y las categorías bloqueadas también se aplican a las fuentes ya importadas). Seguridad por defecto: si la respuesta del modelo no permite verificar una categoría bloqueada, se rechaza el contenido («Moderación no disponible»); con la moderación activa, tanto la generación como el chat descartan las fuentes marcadas, aquellas cuya verificación falló y las que están en proceso de verificación. Una fuente nunca verificada (importada cuando la moderación estaba desactivada, o un proyecto antiguo vinculado a un perfil) se verifica antes de su uso. Una moderación interrumpida por un reinicio se reanuda al arrancar si la clave del servidor lo permite; si no, al igual que una moderación con error, se reanuda al abrir el proyecto o en la siguiente generación. Un botón «Volver a verificar» relanza la verificación bajo demanda. Con la moderación activa, mientras una fuente no se considere segura, su contenido permanece oculto para el niño (vista previa, texto, documento original); un padre o madre puede mostrarlo con su PIN, para una única consulta. La respuesta oral del quiz de voz se modera antes de verificarse. ID con fecha fijado en `helpers/moderation-model.ts`: el alias `-latest`, obsoleto, ya no aparece en la lista de la API.
- **PIN parental**: hash SHA-256, requerido para los perfiles de menores de 15 años; como máximo 10 códigos erróneos cada cuarto de hora por dirección IP (429 `rate_limited`). Para un despliegue en producción, se recomienda usar un hash lento con sal (Argon2id, bcrypt).
- **Datos del servidor**: `/output` solo publica los archivos multimedia de los proyectos (audio, imágenes, archivos importados); `profiles.json`, `config.json`, `projects.json` y los `project.json` nunca se sirven
- **Restricciones del chat**: chat de IA desactivado de forma predeterminada para menores de 16 años; los padres pueden activarlo

### Sistema multiperfil

- Múltiples perfiles con nombre, edad, avatar y preferencias de idioma
- **Voces por perfil** (`Profile.mistralVoices?: { host?, guest? }` — cada rol es opcional) — cada niño puede tener su par de voces para podcast/quiz de voz
- **Tema por perfil** (`Profile.theme: 'dark' | 'light'`) — cambio automático al cambiar de perfil, persistido en el backend
- Proyectos vinculados a perfiles mediante `profileId`; un proyecto antiguo sin perfil se vincula al primer perfil que lo abre y luego se modera según ese perfil
- Eliminación en cascada: eliminar un perfil elimina todos sus proyectos

### Seguimiento de costes de API

Cada llamada facturable a Mistral (chat, OCR, STT, TTS, agentes), incluidas la detección de consigna y las respuestas orales del quiz de voz, está instrumentada para ofrecer al usuario una estimación en € **transparente**. La moderación, al ser gratuita, no se contabiliza. Se incluyen las tarifas de las herramientas de los agentes: 0,03 $ por búsqueda web y 0,10 $ por imagen generada (tarifas de Mistral), además de los tokens producidos por dichas herramientas, que la estimación calcula con la tarifa de entrada del modelo del agente.

- **Fuente de verdad**: `helpers/pricing.ts` — `MODEL_PRICING` por prefijo de modelo (p. ej., `mistral-large` → entrada 0,5 €/M tokens, salida 1,5 €/M tokens), `PRICING_SOURCES` con URLs de la documentación de Mistral para re-scraping periódico
- **Unidades admitidas**: `tokens`, `characters` (TTS), `pages` (OCR), `audio-seconds` (STT) — conversión controlada por `helpers/cost-calc.ts`
- **Cadena de instrumentación**: `helpers/tracked-client.ts` (envuelve al cliente de Mistral) → `helpers/usage-context.ts` (AsyncLocalStorage) → `helpers/cost-calc.ts` → `helpers/cost-persist.ts` → `helpers/cost-middleware.ts` (inyección en la respuesta HTTP)
- **UI**: insignia de coste por generación (`src/partials/cost-badge-gen.html`), por fuente (`cost-badge-src.html`), total acumulado en el dashboard (`Project.totalCost`)
- **Endpoints**: las respuestas `/generate/*` y `/sources/*` decoran el objeto devuelto (`Generation` / `Source`) con `estimatedCost`, `usage` y `costBreakdown`. `POST /generate/route` añade un campo `costDelta: number` solo para el coste del enrutamiento; `POST /detect-consigne` (`{consigne, costDelta}`) y la verificación de una respuesta oral también devuelven su `costDelta`. `GET /projects/:pid` devuelve el proyecto enriquecido con `totalCost` (suma calculada desde `costLog[]`) + el historial completo

### TTS (Mistral Voxtral) y voces personalizadas

- **Mistral Voxtral TTS**: **Voxtral TTS** (`voxtral-mini-tts-2603`) de forma predeterminada, **Voxtral TTS 3** (`voxtral-mini-tts-3-0`) y **Voxtral TTS 3.1** (`voxtral-mini-tts-3-1`), versiones preliminares de Mistral con voces nativas en más idiomas, opcionales en los Ajustes; síntesis de voz 100% Mistral, sin necesidad de clave adicional. Solo se ofrecen las voces que acepta el modelo elegido: Voxtral TTS rechaza las voces añadidas con Voxtral 3
- **Voces personalizadas**: los padres pueden crear sus propias voces mediante la API Mistral Voices (a partir de una muestra de audio) y asignarlas a los roles de anfitrión/invitado — los podcasts y quizzes de voz se leen entonces con la voz de un padre o una madre, lo que hace que la experiencia sea aún más inmersiva para el niño
- Dos roles de voz configurables: **anfitrión** (narrador principal) e **invitado** (segunda voz del podcast)
- Catálogo completo de voces de Mistral disponible en los ajustes, filtrable por idioma
- Una reproducción (ficha, podcast, palabra de dictado) se pausa al salir de su vista y se reanuda donde se había quedado
- El audio de la lectura en voz alta de las flashcards se crea en la primera escucha y luego se conserva en su generación: no se vuelve a crear ni a facturar en cada regreso
- Los marcadores de fuentes (`[Source N]`) no se leen en voz alta

### Internacionalización

- Interfaz disponible en 9 idiomas: fr, en, es, pt, it, nl, de, hi, ar
- Los prompts de IA admiten 15 idiomas (fr, en, es, de, it, pt, nl, ja, zh, ko, ar, hi, pl, ro, sv)
- Idioma configurable por perfil

---

## Stack técnico

| Capa | Tecnología | Rol |
|---|---|---|
| **Runtime** | Node.js + TypeScript 6.x | Servidor y seguridad de tipos |
| **Backend** | Express 5.x | API REST |
| **Servidor de desarrollo** | Vite 8.x (Rolldown) + tsx | HMR, partials de Handlebars, proxy |
| **Frontend** | HTML + TailwindCSS 4.x + Alpine.js 3.x | Interfaz reactiva, TypeScript compilado por Vite |
| **Templating** | vite-plugin-handlebars | Composición HTML mediante partials |
| **IA** | Mistral AI SDK | Chat, OCR, STT, TTS, Agentes, Moderación |
| **TTS** | Mistral Voxtral TTS | `voxtral-mini-tts-2603` (Voxtral TTS 3 y 3.1 opcionales), síntesis de voz integrada |
| **Iconos** | Lucide 1.x | Biblioteca de iconos SVG |
| **Web scraping** | Readability + linkedom | Extracción del contenido principal de páginas web (tecnología Firefox Reader View) |
| **Headless browser** | Lightpanda | Navegador headless ultraligero (Zig + V8) para páginas JS/SPA — fallback de scraping |
| **Markdown** | Marked | Renderizado de Markdown en el chat |
| **Envío de archivos** | Multer 2.x | Gestión de formularios multipart |
| **Audio** | ffmpeg-static | Concatenación de segmentos de audio |
| **Pruebas** | Vitest | Pruebas unitarias — cobertura medida por SonarCloud |
| **Persistencia** | Archivos JSON | Almacenamiento sin dependencias |

---

## Referencia de modelos

| Modelo | Uso | Por qué |
|---|---|---|
| `mistral-large-2512` (Large 3, predeterminado fijado) | Ficha, Flashcards, Podcast, Quiz, Textos para completar, Chat, Verificación de quiz de voz, Agente de imagen, Agente de búsqueda web, Detección de consigna | Mejor capacidad multilingüe y seguimiento de instrucciones; fijado porque el alias `mistral-large-latest` sirve Large 4 desde noviembre de 2026, demasiado lento para nuestras generaciones (retirada de Large 3 anunciada para el 30/04/2027) |
| `mistral-5-0-flash` / `mistral-5-0-nano` (Mistral 5 Flash y Nano, opción, versión preliminar) | Todas las generaciones y el chat, seleccionable en Ajustes | Más económicos ($0,21 / $0,60 y $0,105 / $0,30 por M tokens); razonamiento siempre activo, facturado como salida; versión preliminar de Mistral, sin posibilidad de rechazar la recopilación de datos |
| `mistral-ocr-4-1` (OCR 4.1, predeterminado) | OCR de documentos | Texto impreso, tablas, escritura manuscrita ($4 / 1000 páginas) |
| `mistral-ocr-2512` (OCR 3, opción) | OCR de documentos | Seleccionable en Ajustes, más económico ($2 / 1000 páginas), lee mejor la escritura manuscrita |
| `voxtral-mini-2602` (Voxtral Mini Transcribe 2, predeterminado) | Reconocimiento de voz (STT) | Entrada de voz y respuestas orales del quiz de voz ($0,003 / min) |
| `voxtral-mini-transcribe-3-0` / `voxtral-small-transcribe-3-0` (Transcribe 3, opción, versión preliminar) | Reconocimiento de voz (STT) | Seleccionables en Ajustes ($0,0035 / min y $0,004 / min) |
| `voxtral-small-transcribe-3-1` (Small Transcribe 3.1, opción, versión preliminar) | Reconocimiento de voz (STT) | Seleccionable en Ajustes ($0,004 / min) |
| `voxtral-mini-tts-2603` (Voxtral TTS, predeterminado) | Síntesis de voz (TTS) | Podcasts, quiz de voz, dictado, lectura en voz alta ($16 / M caracteres) |
| `voxtral-mini-tts-3-0` / `voxtral-mini-tts-3-1` (Voxtral TTS 3 y 3.1, opción, versión preliminar) | Síntesis de voz (TTS) | Seleccionables en Ajustes, voces nativas en más idiomas ($13 / M caracteres) |
| `mistral-moderation-2603` | Moderación de contenido | 6 categorías bloqueadas para niño/adolescente (incluida `jailbreaking`) |
| `mistral-small-latest` | Enrutador automático | Análisis rápido del contenido para decisiones de enrutamiento |

En el teléfono, los Ajustes muestran debajo de cada selector la etiqueta completa del modelo elegido (precio, «Recomendado» o «Versión preliminar»), que el menú cerrado cortaba.

---

## Inicio rápido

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

> **Nota**: Mistral Voxtral TTS es el único proveedor de TTS — no se necesita ninguna clave adicional aparte de `MISTRAL_API_KEY`.

> **Clave API introducida por el usuario**: `MISTRAL_API_KEY` ahora es **opcional**. Si no está presente, la aplicación arranca de todos modos e invita a cada usuario a introducir **su propia clave de Mistral** en la interfaz. La clave se **almacena en el navegador** (cifrada mediante Web Crypto + IndexedDB en contexto seguro) y se envía en cada petición — **nunca se persiste en el servidor**. Prioridad: clave del perfil > clave global del navegador > `MISTRAL_API_KEY` (env). Definir `EUREKAI_REQUIRE_USER_KEY=true` obliga a cada usuario a proporcionar su clave (la clave de env solo se utiliza ya para las precargas).

> **HTTPS local (tableta/LAN)**: `localhost` ya es un contexto seguro. Para un acceso LAN (tableta), genera un certificado local y activa HTTPS: así el navegador puede cifrar la clave que almacena y la clave viaja cifrada durante su tránsito:
> ```bash
> ./scripts/gen-cert.sh 192.168.1.42   # mkcert si dispo, sinon openssl self-signed
> export HTTPS_KEY=certs/key.pem HTTPS_CERT=certs/cert.pem
> npm run dev                          # Express + Vite en HTTPS
> ```

### Variables de entorno

| Variable | Obligatoria | Valor por defecto | Rol |
|---|---|---|---|
| `MISTRAL_API_KEY` | opcional | — | Clave API de Mistral (chat, OCR, STT, TTS Voxtral, agentes, moderación). Si falta, el usuario introduce su clave en la app (almacenada en el navegador, nunca en el servidor) |
| `EUREKAI_REQUIRE_USER_KEY` | opcional | `false` | `true` → desactiva el fallback a `MISTRAL_API_KEY` para las peticiones de IA (cada usuario DEBE proporcionar su clave). Útil en una instancia expuesta |
| `HTTPS_KEY` / `HTTPS_CERT` | opcional | — | Rutas de clave/certificado TLS (ver `scripts/gen-cert.sh`) → Express y Vite sirven en HTTPS (contexto seguro LAN/tableta) |
| `PORT` | opcional | `3000` | Puerto HTTP del backend Express |
| `NODE_ENV` | opcional | `development` | Si `production` → Express sirve el frontend desde `dist/` (si no, `public/`) |
| `SONAR_TOKEN` | opcional CI | — | Utilizado únicamente por el workflow de GitHub Actions de SonarCloud |

### Pruebas, calidad de código y contribución

```bash
npm test                # vitest (déclenche pretest : typecheck + lint:complexity + lint:ci + lint:deadcode)
npm run test:coverage   # couverture vitest
npm run lint            # ESLint + typescript-eslint + sonarjs
npm run lint:fix        # auto-fix
npm run format          # prettier
npm run security        # Opengrep (SAST local) — bloque sur finding ERROR
```

**Hooks de Git (Husky)**: `pre-commit` encadena `scripts/pre-commit-fast.sh` (conflictos, archivos grandes, shellcheck), `lint-staged` y luego `npm test`; `pre-push` ejecuta primero una comprobación bloqueante `npm audit` (bloquea en cuanto una dependencia, incluso transitiva, tiene una vulnerabilidad de nivel `critical`, ver `scripts/audit-verdict.mjs`) y luego `npm run security`. Cada hook bloquea el commit/push en cuanto falla alguno de sus pasos.

**Herramientas externas (opcionales para iniciar la aplicación, indispensables para `pretest` y `npm run security`)**:

```bash
# Lizard (Python) pour lint:complexity (CCN > 8 sur l'allowlist)
pipx install lizard          # ou : pipx run lizard

# Opengrep (binaire standalone ~40 Mo) pour npm run security
./scripts/install-opengrep.sh   # installe dans ~/.local/bin/
```

Sin estas herramientas, `npm test` falla en `pretest` (falta lizard) y `npm run security` falla (falta opengrep). Los hooks de Husky bloquean entonces el commit/push.

---

## Despliegue con contenedor

La imagen está publicada en **GitHub Container Registry**:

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

> **`:U`**: flag de Podman rootless que ajusta automáticamente los permisos del volumen.

```bash
# Build local
podman build -t eurekai -f Containerfile .

# Publier sur ghcr.io (mainteneurs)
./scripts/publish-ghcr.sh
```

---

## Estructura del proyecto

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

> **Para los agentes de IA que contribuyen al código**: consultar [`CLAUDE.md`](CLAUDE.md) (reglas transversales, índice) y las reglas detalladas de [`.claude/rules/`](.claude/rules/), cargadas bajo demanda según los archivos leídos o modificados, para obtener el contexto de arquitectura detallado, las reglas obligatorias (códigos de error, cost tracking y prompts sin palabras meta, es decir, sin calificativos del documento como su tipo, ya que el modelo copiaría esas palabras en sus salidas) y los errores frecuentes conocidos (Lizard CCN, Opengrep, migración de Codacy/Semgrep).

---

## Referencia de la API

### Config
| Método | Endpoint | Descripción |
|---|---|---|
| `GET` | `/api/config` | Configuración actual |
| `PUT` | `/api/config` | Modificar la configuración (modelos, voces, modelo TTS) |
| `GET` | `/api/config/status` | Estado de las APIs: `mistral` (clave de Mistral definida), `ttsAvailable` (alias de `mistral`, Mistral Voxtral es el único proveedor de TTS) |
| `POST` | `/api/config/reset` | Restablecer la configuración predeterminada |
| `GET` | `/api/config/voices` | Listar las voces de Mistral TTS (opcional `?lang=fr`) |
| `GET` | `/api/moderation-categories` | Categorías de moderación disponibles + valores predeterminados por edad |
| `POST` | `/api/providers/mistral/validate` | Validar una clave de Mistral introducida por el usuario — siempre 200 `{status}` (`ok`/`invalid`/`quota`/`network`/`missing`), sin fallback de env |

### Perfiles
| Método | Endpoint | Descripción |
|---|---|---|
| `GET` | `/api/profiles` | Listar todos los perfiles |
| `POST` | `/api/profiles` | Crear un perfil |
| `PUT` | `/api/profiles/:id` | Modificar un perfil (PIN requerido para < 15 años; 10 PIN erróneos / 15 min → 429 `rate_limited`) |
| `DELETE` | `/api/profiles/:id` | Eliminar un perfil + cascada de proyectos `{pin?}` → `{ok, deletedProjects}` |

### Proyectos
| Método | Endpoint | Descripción |
|---|---|---|
| `GET` | `/api/projects` | Listar los proyectos (`?profileId=` opcional) |
| `POST` | `/api/projects` | Crear un proyecto `{name, profileId}` |
| `GET` | `/api/projects/:pid` | Detalles del proyecto; `?profileId=` vincula un proyecto sin perfil al perfil que lo abre |
| `PUT` | `/api/projects/:pid` | Renombrar `{name}` |
| `DELETE` | `/api/projects/:pid` | Eliminar el proyecto |
| `GET` | `/api/projects/:pid/events` | Flujo SSE en tiempo real (`event: generation`) de las transiciones de generación (`completed`/`failed`/`cancelled`) + heartbeat keep-alive |

### Fuentes
| Método | Endpoint | Descripción |
|---|---|---|
| `POST` | `/api/projects/:pid/sources/upload` | Importación de archivos multipart (OCR para JPG/PNG/PDF, lectura directa para TXT/MD) |
| `POST` | `/api/projects/:pid/sources/text` | Texto libre `{text}` |
| `POST` | `/api/projects/:pid/sources/voice` | Voz STT (audio multipart) |
| `POST` | `/api/projects/:pid/sources/websearch` | Scraping de URL o búsqueda web `{query}` — devuelve un array de fuentes; 422 `url_blocked` si se rechazan todas las direcciones (red interna), 502 `all_sources_failed` si no se pudo crear ninguna fuente |
| `POST` | `/api/projects/:pid/sources/moderate` | Reanudar las moderaciones pendientes o con error `{sourceIds?}` (como máximo 10 por llamada, espera ≤ 10 s) → `{sources: [{id, moderation}]}` |
| `DELETE` | `/api/projects/:pid/sources/:sid` | Eliminar una fuente, su archivo importado y la consigna que depende de ella → `{ok, consigne}` |
| `POST` | `/api/projects/:pid/moderate` | Moderar `{text}` |
| `POST` | `/api/projects/:pid/detect-consigne` | Detectar las consignas de repaso (solo fuentes verificadas) → `{consigne, costDelta}` |

### Generación
| Método | Endpoint | Descripción |
|---|---|---|
| `POST` | `/api/projects/:pid/generate/summary` | Ficha de repaso |
| `POST` | `/api/projects/:pid/generate/flashcards` | Flashcards |
| `POST` | `/api/projects/:pid/generate/quiz` | Quiz de opción múltiple (4 opciones, una sola respuesta correcta) |
| `POST` | `/api/projects/:pid/generate/fill-blank` | Textos para completar |
| `POST` | `/api/projects/:pid/generate/dictation` | Dictado (palabras + frases de ejemplo + reglas, 1 audio TTS por palabra; también propuesto por el auto-router) |
| `POST` | `/api/projects/:pid/generate/podcast` | Podcast |
| `POST` | `/api/projects/:pid/generate/image` | Ilustración |
| `POST` | `/api/projects/:pid/generate/quiz-vocal` | Quiz oral |
| `POST` | `/api/projects/:pid/generate/quiz-review` | Repaso adaptativo `{generationId, weakQuestions}` |
| `POST` | `/api/projects/:pid/generate/remediation-summary` | Ficha de recordatorio enfocada en las preguntas falladas de un quiz `{generationId, weakQuestions}` — llamada en paralelo con `quiz-review` desde el botón de remediación de la vista de quiz |
| `POST` | `/api/projects/:pid/generate/route` | Análisis de enrutamiento (plan de generadores a ejecutar) — devuelve `{plan, costDelta}` (solo coste del enrutamiento) |
| `POST` | `/api/projects/:pid/generate/auto/start` | Lanzar un lote Auto en el servidor `{runId, …}`: respuesta 202 inmediata, y luego análisis y pasos en segundo plano, como máximo 3 pasos a la vez por clave de Mistral; el lote continúa si se recarga la página. 409 `auto_busy` si ya hay un lote en ejecución para este curso |
| `POST` | `/api/projects/:pid/generate/auto/resume` | Reanudar un lote Auto interrumpido por un reinicio del servidor `{runId}`: sus pasos interrumpidos se retoman con la clave de esta petición, sin repetir el análisis (respuesta 202) |
| `GET` | `/api/projects/:pid/auto-runs/:runId` | Estado de un lote Auto: análisis, pasos y resultado de cada uno |
| `POST` | `/api/projects/:pid/auto-runs/:runId/cancel` | Cancelar un lote Auto completo (un paso individual se cancela como una generación) |

Todas las rutas de generación aceptan `{sourceIds?, lang?, ageGroup?, count?, useConsigne?}`; un `ageGroup` desconocido o un `lang` que no sea un código de idioma válido (esperado: `fr`, `pt-BR`…) → 400 `invalid_input`, antes de cualquier llamada a la IA. `quiz-review` y `remediation-summary` requieren además `{generationId, weakQuestions}` y operan sobre las fuentes del quiz original.

### CRUD Generaciones
| Método | Endpoint | Descripción |
|---|---|---|
| `POST` | `/api/projects/:pid/generations/:gid/quiz-attempt` | Enviar las respuestas del quiz `{answers}` |
| `POST` | `/api/projects/:pid/generations/:gid/fill-blank-attempt` | Enviar las respuestas de textos para completar `{answers}` |
| `POST` | `/api/projects/:pid/generations/:gid/dictation-attempt` | Enviar las respuestas de dictado `{answers}` (puntuación estricta en el servidor) |
| `POST` | `/api/projects/:pid/generations/:gid/vocal-answer` | Verificar una respuesta oral (audio + questionIndex); la respuesta oral se modera antes de verificarse (rechazo: 400 `quiz.answerBlocked`), coste devuelto en `costDelta` |
| `POST` | `/api/projects/:pid/generations/:gid/read-aloud` | Lectura TTS en voz alta (fichas/flashcards) |
| `POST` | `/api/projects/:pid/generations/:gid/cancel` | Cancelar una generación en curso (única vía de cancelación de un pending) |
| `PUT` | `/api/projects/:pid/generations/:gid` | Renombrar `{title}` |
| `DELETE` | `/api/projects/:pid/generations/:gid` | Eliminar la generación y sus archivos multimedia (audio, imagen) |

### Chat
| Método | Endpoint | Descripción |
|---|---|---|
| `GET` | `/api/projects/:pid/chat` | Obtener el historial del chat |
| `POST` | `/api/projects/:pid/chat` | Enviar un mensaje `{message, lang, ageGroup, useConsigne?}` |
| `DELETE` | `/api/projects/:pid/chat` | Borrar el historial del chat |

---

## Decisiones de arquitectura

| Decisión | Justificación |
|---|---|
| **Alpine.js en lugar de React/Vue** | Huella mínima, reactividad ligera con TypeScript compilado por Vite. Perfecto para un hackathon donde la velocidad importa. |
| **Persistencia en archivos JSON** | Cero dependencias, arranque instantáneo. Ninguna base de datos que configurar — se inicia y listo. |
| **Vite + Handlebars** | Lo mejor de ambos mundos: HMR rápido para el desarrollo, partials HTML para la organización del código, Tailwind JIT. |
| **Prompts centralizados** | Todos los prompts de IA en `prompts.ts` — fácil de iterar, probar y adaptar por idioma/grupo de edad. |
| **Sistema multigeneración** | Cada generación es un objeto independiente con su propio ID — permite varias fichas, quizzes, etc. por curso. |
| **Prompts adaptados por edad** | 4 grupos de edad con vocabulario, complejidad y tono diferentes — el mismo contenido enseña de forma distinta según el estudiante. |
| **Funcionalidades basadas en Agentes** | La generación de imágenes y la búsqueda web utilizan Agentes de Mistral temporales — ciclo de vida limpio con limpieza automática. |
| **Scraping inteligente de URL** | Un único campo acepta URL y palabras clave mezcladas — las URL se scrapean mediante Readability (páginas estáticas) con fallback a Lightpanda (páginas JS/SPA), y las palabras clave activan un Agente Mistral web_search. Cada resultado crea una fuente independiente. |
| **TTS 100% Mistral** | Mistral Voxtral TTS (sin clave adicional más allá de `MISTRAL_API_KEY`) — síntesis de voz integrada en la cadena de costes y en la resolución de voz por idioma. |

---

## Créditos y agradecimientos

- **[Mistral AI](https://mistral.ai)** — Modelos de IA (Large, OCR, Voxtral STT, Voxtral TTS, Moderation, Small) + Worldwide Hackathon
- **[Alpine.js](https://alpinejs.dev)** — Framework reactivo ligero
- **[TailwindCSS](https://tailwindcss.com)** — Framework CSS de utilidades
- **[Vite](https://vitejs.dev)** — Herramienta de build frontend
- **[Lucide](https://lucide.dev)** — Biblioteca de iconos
- **[Marked](https://marked.js.org)** — Parser de Markdown
- **[Readability](https://github.com/mozilla/readability)** — Extracción de contenido web (tecnología de Firefox Reader View)
- **[Lightpanda](https://lightpanda.io)** — Navegador headless ultraligero para el scraping de páginas JS/SPA
- **[Luciole](https://luciole-vision.com)** — Tipografía diseñada para lectores con baja visión, © Laurent Bourcellier & Jonathan Perez, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (opción «Comodidad de lectura» de los perfiles)

Iniciado durante el Mistral AI Worldwide Hackathon (marzo de 2026), desarrollado íntegramente por IA con [Claude Code](https://code.claude.com/), [Codex](https://openai.com/codex/) y [Gemini CLI](https://geminicli.com/).

---

## Autor

**Julien LS** — [contact@jls42.org](mailto:contact@jls42.org)

## Licencia

[AGPL-3.0](LICENSE) — Copyright (C) 2026 Julien LS

**Artículo traducido del fr al es con gemini-4-hydrogen-xhigh.**
