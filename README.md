# CV estilo iOS 26 (Liquid Glass) — Carlos Vásquez

Portafolio/CV interactivo hecho con **Next.js 14 (App Router)**, **TypeScript** y **Tailwind CSS**, con una interfaz que imita el **Home Screen de iOS 26**: barra de estado con Dynamic Island, cuadrícula de apps tipo squircle, Dock inferior, "sheets" (hojas) que se deslizan desde abajo al abrir cada sección con el material **Liquid Glass**, y un **gato asistente** flotante que ayuda a navegar el portafolio.

## 📁 Estructura del proyecto

```
cv-win11/
├── app/
│   ├── layout.tsx        → layout raíz (metadata, fuente)
│   ├── page.tsx           → home screen: cuadrícula + dock + sheets + gato
│   └── globals.css        → material Liquid Glass, squircle, animaciones
├── components/
│   ├── StatusBar.tsx        → hora, Dynamic Island, señal/batería
│   ├── AppIcon.tsx            → ícono squircle con gradiente tipo iOS
│   ├── Dock.tsx                → dock inferior + home indicator
│   ├── AppSheet.tsx             → hoja modal que se desliza al abrir una app
│   ├── CatGuide.tsx              → gato asistente flotante + buscador
│   └── SkillBar.tsx               → barra de progreso de habilidades
├── lib/
│   ├── data.ts                     → TODA tu info del CV (edítala aquí)
│   └── storage.ts                    → persistencia en localStorage
├── tailwind.config.ts               → paleta de colores iOS
└── package.json
```

## 🚀 Paso a paso para correrlo

### 1. Requisitos
Node.js 18 o superior (https://nodejs.org).

### 2. Instalar y correr
```bash
npm install
npm run dev
```
Abre **http://localhost:3000**. Toca cualquier ícono de la cuadrícula o del dock inferior para abrir su "app". Toca al **gato** 🐱 (abajo a la izquierda) para buscar habilidades/proyectos o recibir consejos.

### 3. Editar tu información
Todo el contenido vive en `lib/data.ts` (perfil, habilidades, proyectos, certificaciones, contacto, wallpapers y colores de cada ícono).

### 4. Producción
```bash
npm run build
npm start
```

### 5. Publicarlo gratis (Vercel)
1. Sube el proyecto a GitHub.
2. Entra a https://vercel.com → conecta GitHub → importa el repo.
3. Vercel detecta Next.js automáticamente → "Deploy". En minutos tendrás una URL pública.

## ✨ Funciones incluidas

- **Home screen tipo iOS**: cuadrícula de 6 apps (Sobre mí, Habilidades, Proyectos, Certificados, Contacto, Ajustes) con íconos squircle degradados, más una barra de estado con Dynamic Island simulada.
- **Dock inferior** con las 4 apps principales, estilo "glass" translúcido con blur real, más el home indicator.
- **Sheets estilo iOS**: al tocar un ícono, la sección se desliza desde abajo con el material Liquid Glass (blur + saturación), barra de navegación con ícono/título y botón de cerrar (flecha hacia abajo).
- **Gato asistente ("Miu")** 🐱: personaje flotante con animación de rebote suave. Al tocarlo despliega una burbuja con:
  - Consejos rotativos sobre cómo usar el portafolio.
  - Un **buscador funcional** de habilidades y proyectos: escribe "Python" o "Django" y te muestra resultados; al elegir uno, abre la app correspondiente y hace scroll con un resaltado animado hasta el ítem.
- **App de Ajustes**: cambia el **fondo de pantalla** (5 wallpapers) y el **modo oscuro/claro**, con un botón para "Restablecer valores predeterminados".
- **Persistencia real con localStorage**: el fondo de pantalla y el modo oscuro elegidos se guardan en el navegador del visitante y se recuerdan en su próxima visita — esto funciona porque es una app real que corre en su navegador (no un artifact embebido), a diferencia de la vista previa dentro del chat de Claude.

## 🤖 Chatbot con Gemini (Miu responde sobre tus proyectos de GitHub)

Agregué una app nueva, **"Pregúntale a Miu"**, que:
1. Trae tus repositorios públicos desde la API de GitHub (sin necesidad de token).
2. Le pasa esa lista como contexto a **Gemini** y deja que el visitante haga preguntas ("¿qué tecnología usa tu proyecto X?", "¿cuál es tu repo más reciente?", etc.).

### Por qué se hace así (y su límite de seguridad)

Este sitio es **100% estático** (se exporta con `output: "export"` para GitHub Pages), así que no hay backend propio donde esconder una API key. Por eso el chat llama a Gemini **directamente desde el navegador**. Esto significa que la key queda visible en el código fuente del sitio — la forma de mitigarlo es **restringir la key para que solo funcione desde tu dominio**, como se explica abajo. No es 100% inviolable (nada que corra en el navegador lo es), pero sí evita que cualquiera la copie y la use en otro sitio.

Si en algún momento quieres una solución más robusta (key completamente oculta), la alternativa es mover esta llamada a una función serverless (ej. Vercel/Cloudflare Workers) en vez de GitHub Pages — pero para un portafolio personal con la key restringida, esto es suficiente.

### Paso a paso

**1. Configura tu usuario de GitHub**
En `lib/data.ts`, cambia:
```ts
export const githubConfig = {
  username: "TU_USUARIO_GITHUB", // ← pon tu usuario real
};
```

**2. Crea la API key de Gemini**
1. Entra a [Google AI Studio](https://aistudio.google.com/apikey) con tu cuenta de Google.
2. Clic en **"Create API key"** (puedes usar un proyecto nuevo de Google Cloud o uno existente).
3. Copia la key generada.

**3. Restringe la key a tu dominio (importante)**
1. Ve a [Google Cloud Console → APIs y servicios → Credenciales](https://console.cloud.google.com/apis/credentials) (mismo proyecto donde se creó la key).
2. Abre la key que acabas de crear.
3. En **"Restricciones de la aplicación"** elige **"Referentes HTTP (sitios web)"**.
4. Agrega tu dominio de GitHub Pages, por ejemplo:
   ```
   https://tuusuario.github.io/PortafolioIOS/*
   ```
5. En **"Restricciones de API"**, limita la key solo a **"Generative Language API"**.
6. Guarda.

**4. Prueba localmente (opcional)**
Crea un archivo `.env.local` en la raíz del proyecto (no lo subas a git, ya está en `.gitignore`):
```
NEXT_PUBLIC_GEMINI_API_KEY=tu_api_key_aqui
```
Como la restricción por referrer de Google a veces bloquea `localhost`, durante pruebas locales puedes usar temporalmente una key sin restricción, y solo restringir la que subes a producción.

**5. Agrega la key como secreto en GitHub (para el deploy automático)**
1. En tu repositorio de GitHub → **Settings → Secrets and variables → Actions**.
2. **New repository secret**.
3. Nombre: `GEMINI_API_KEY`. Valor: tu API key.
4. Guarda. El workflow (`.github/workflows/deploy.yml`) ya está configurado para inyectarla como `NEXT_PUBLIC_GEMINI_API_KEY` durante el build:
   ```yaml
   - run: npm run build
     env:
       NEXT_PUBLIC_GEMINI_API_KEY: ${{ secrets.GEMINI_API_KEY }}
   ```

**6. Haz commit y push** — el siguiente deploy ya incluirá el chatbot funcionando.

### Archivos involucrados
- `lib/github.ts` — trae tus repos públicos desde la API de GitHub.
- `lib/gemini.ts` — llama a la API REST de Gemini (`gemini-3.6-flash`) desde el navegador.

> **Nota:** Google retira modelos de Gemini con el tiempo (ej. `gemini-2.0-flash` dejó de estar disponible). Si en el futuro el chat te da un error `404 ... is no longer available`, entra a la [lista de modelos vigentes](https://ai.google.dev/gemini-api/docs/models) y actualiza la constante `GEMINI_MODEL` en `lib/gemini.ts` por el nombre del modelo "flash" más reciente.
- `components/ChatBot.tsx` — la interfaz de conversación.
- `lib/data.ts` → `githubConfig.username` y `appColors.chat`.

## 😼 Gato Dejavoo (chat con Groq, sobre hobbies/programación/humor)

Un tercer agente, con su propia personalidad: **habla de hobbies, programación y humor de programación**, con un tono simpático y didáctico. Usa la API de **Groq** (empresa de inferencia rápida, no confundir con "Grok" de xAI — el nombre se parece pero son compañías distintas).

### Por qué esto necesita un paso extra (a diferencia de Gemini)

Con Gemini pudimos llamar a la API directo desde el navegador, protegiendo la key con una restricción por dominio. Con **Groq no se puede hacer eso**: verificamos que su API bloquea las peticiones hechas directo desde el navegador (CORS) — no expone el header `access-control-allow-origin`. Por eso este chat necesita un pequeño intermediario: un **Cloudflare Worker gratuito** que:
1. Guarda tu API key de Groq de forma segura (nunca llega al navegador del visitante).
2. Le agrega a la respuesta los headers CORS que a Groq le faltan.

### Paso a paso

**1. Consigue tu API key de Groq (gratis, sin tarjeta)**
1. Entra a [console.groq.com](https://console.groq.com) y crea una cuenta.
2. Ve a **"API Keys"** → **"Create API Key"**.
3. Cópiala (empieza con `gsk_...`).

**2. Instala Wrangler (CLI de Cloudflare) y crea una cuenta gratis**
```bash
npm install -g wrangler
wrangler login
```

**3. Configura el Worker**
En `worker/grok-proxy.js`, cambia esta línea con tu dominio real de GitHub Pages:
```js
const ALLOWED_ORIGINS = [
  "https://tuusuario.github.io", // ← tu dominio real
  "http://localhost:3000",
  
];
```

**4. Guarda tu API key como secreto del Worker (no en el código)**
```bash
cd worker
wrangler secret put GROQ_API_KEY
```
Pega la key pelada, sin comillas ni espacios.

**5. Despliega el Worker**
```bash
wrangler deploy
```
Te da una URL parecida a:
```
https://grok-dejavoo-proxy.tu-subdominio.workers.dev
```

**6. Conecta tu app a esa URL**
En `lib/grok.ts`, reemplaza:
```ts
const WORKER_URL = "https://grok-dejavoo-proxy.TU-SUBDOMINIO.workers.dev";
```
por la URL real que te dio `wrangler deploy`.

**7. Probá**
```bash
npm run dev
```
Abre el ícono **"Gato Dejavoo"** y chatea. Como Groq no pide tarjeta para el tier gratis, no debería haber sorpresas de facturación.

### Personalidad y tema del agente
Está en `components/DejavooChat.tsx`, en la constante `SYSTEM_PROMPT`.

### Si el modelo deja de estar disponible
Revisa la [lista de modelos vigentes de Groq](https://console.groq.com/docs/models) y actualiza la constante `MODEL` en `worker/grok-proxy.js` (y corre `wrangler deploy` de nuevo).

### Archivos involucrados
- `worker/grok-proxy.js` + `worker/wrangler.toml` — el proxy (se despliega aparte, con Wrangler).
- `lib/grok.ts` — cliente que llama al Worker.
- `components/DejavooChat.tsx` — la interfaz de chat y la personalidad del agente.

## 📄 Pregunta un archivo (RAG con Gemini + Grok)

Una cuarta app: subís un archivo (`.txt`, `.md` o `.pdf`) y le hacés preguntas sobre su contenido. Es un **RAG** (Retrieval-Augmented Generation) simple, corriendo 100% en el navegador — no hay base de datos ni backend propio.

### Cómo funciona (sin infraestructura nueva)

1. **Extracción**: el archivo se lee en el navegador (`.txt`/`.md` directo, `.pdf` con `pdfjs-dist`). El archivo nunca se sube a ningún servidor.
2. **Chunking**: el texto se corta en fragmentos de ~900 caracteres con superposición, para no perder contexto entre fragmentos.
3. **Embeddings**: cada fragmento se convierte en un vector numérico con `gemini-embedding-001` (una sola llamada por archivo, vía `batchEmbedContents`). **Esto siempre usa Gemini** — Grok/Groq no ofrecen un endpoint de embeddings público todavía.
4. **Retrieval**: al hacer una pregunta, se calcula su embedding y se comparan (similitud coseno, calculada en JS) contra todos los fragmentos, para encontrar los 4 más relevantes.
5. **Generation**: esos 4 fragmentos + tu pregunta se mandan a **quien vos elijas responder** — Miu (Gemini) o el Gato Dejavoo (Grok, vía el Worker que ya tenés desplegado) — con la instrucción de responder solo en base a ese contexto.

### Requisitos
Ninguno nuevo — reutiliza exactamente las mismas credenciales que ya configuraste:
- `NEXT_PUBLIC_GEMINI_API_KEY` (para embeddings, y si elegís que responda Miu).
- El Worker de Groq (`lib/grok.ts` → `WORKER_URL`) si elegís que responda Dejavoo.

### Límites a tener en cuenta
- Archivos de hasta 8 MB (ajustable en `lib/fileExtract.ts` → `MAX_FILE_SIZE`).
- PDFs escaneados como imagen (sin texto seleccionable) no se pueden indexar — hace falta OCR, que no está incluido.
- El índice de embeddings vive solo en memoria del navegador: si recargás la página, hay que volver a subir el archivo.
- Si en el futuro `gemini-embedding-001` se retira, revisa los [modelos de embeddings vigentes](https://ai.google.dev/gemini-api/docs/embeddings) y actualiza la constante `EMBEDDING_MODEL` en `lib/embeddings.ts`.

### Archivos involucrados
- `lib/fileExtract.ts` — extrae texto de `.txt`/`.md`/`.pdf`.
- `lib/embeddings.ts` — chunking, embeddings (Gemini) y similitud coseno.
- `components/RagChat.tsx` — la interfaz: subida de archivo, selector Gemini/Grok, y el chat.

## 🧩 Cómo agregar una nueva "app" (sección)

1. Agrega los datos en `lib/data.ts` (y un color en `appColors` si quieres un ícono nuevo).
2. Agrega la key al tipo `AppKey` en `app/page.tsx`.
3. Copia un bloque `<AppSheet>...</AppSheet>` existente, cámbiale el ícono/gradiente y el contenido.
4. Agrégalo al arreglo `grid` (cuadrícula) y, si quieres, a `dockApps` (dock inferior).

## 🐾 Ideas para seguir extendiendo
- Reemplazar el emoji del gato por una ilustración SVG personalizada o animada (Lottie).
- Agregar más "personajes" de presentación (ej. un compañero que muestre certificaciones).
- Simular "swipe" entre páginas del home screen si agregas más apps.
- Sonidos sutiles tipo iOS al abrir/cerrar sheets.


## 🌎 Actividad Sísmica (USGS)

Una app de monitoreo sísmico en tiempo real, con datos reales del **USGS** (Servicio Geológico de EE.UU.) — gratis, sin API key, con CORS abierto (se llama directo desde el navegador, sin proxy ni Worker).

### Aviso importante — leer antes de usar/presentar esto
**Esto NO predice terremotos.** Muestra sismos que **ya ocurrieron**, ordenados por fecha, con su magnitud, ubicación y profundidad. La ciencia actual no tiene forma de predecir con precisión cuándo y dónde va a ocurrir un sismo futuro — cualquier producto que lo prometa no es honesto. La app deja esto explícito con un aviso fijo arriba de la lista.

Lo que sí es real y útil:
- Monitoreo en tiempo real de la actividad sísmica reciente.
- Filtro por Chile (usando una caja delimitadora del territorio) o vista mundial.
- Clasificación visual por severidad de magnitud.

### Cómo funciona
- **Chile**: consulta el endpoint de búsqueda del USGS (`/fdsnws/event/1/query`) filtrando por coordenadas de Chile, últimos 7 días, magnitud 2.5+.
- **Mundo**: usa los feeds pre-armados del USGS (`/earthquakes/feed/v1.0/summary/2.5_week.geojson`).
- Cada resultado enlaza a la página oficial del evento en USGS para más detalle.

### Requisitos
Ninguno — no hace falta API key ni configuración. Funciona apenas lo despliegues.

### Archivos involucrados
- `lib/earthquakes.ts` — cliente de la API del USGS, clasificación de severidad, formato de tiempo relativo.
- `components/EarthquakeApp.tsx` — la interfaz, con el aviso y el selector Chile/Mundo.

## 🧩 Cómo agregar una nueva "app" (sección)

1. Agrega los datos en `lib/data.ts` (y un color en `appColors` si quieres un ícono nuevo).
2. Agrega la key al tipo `AppKey` en `app/page.tsx`.
3. Copia un bloque `<AppSheet>...</AppSheet>` existente, cámbiale el ícono/gradiente y el contenido.
4. Agrégalo al arreglo `grid` (cuadrícula) y, si quieres, a `dockApps` (dock inferior).

## 🐾 Ideas para seguir extendiendo
- Reemplazar el emoji del gato por una ilustración SVG personalizada o animada (Lottie).
- Agregar más "personajes" de presentación (ej. un compañero que muestre certificaciones).
- Simular "swipe" entre páginas del home screen si agregas más apps.
- Sonidos sutiles tipo iOS al abrir/cerrar sheets.

## 📦 Dependencias principales
- `next` 14.2.35 · `react` 18 · `tailwindcss` 3 · `lucide-react` (íconos)

# Bitácora del proyecto — de CV estático a portafolio con 5 agentes de IA

Este documento es un repaso cronológico de **todo** lo que se construyó, en qué orden, por qué se tomó cada decisión, y qué problemas reales aparecieron (y cómo se resolvieron) en el camino. La idea es que sirva para repasar el aprendizaje, no solo para "cómo instalar" (eso ya está en el `README.md` del proyecto).

---

## 1. El punto de partida

Se partió de un CV en PDF (Carlos Enrique Vásquez Colimilla — Desarrollador Web Full Stack) y la idea de convertirlo en un portafolio interactivo en vez de un documento estático.

**Stack elegido:** Next.js 14 (App Router) + TypeScript + Tailwind CSS. Todo el contenido del CV (perfil, habilidades, proyectos, certificaciones, contacto) se centralizó desde el día uno en un solo archivo, `lib/data.ts` — decisión clave que se mantuvo durante todo el proyecto: **nunca hardcodear contenido dentro de los componentes**, siempre importarlo de `data.ts`.

---

## 2. Primer diseño: escritorio estilo Windows 11

La primera versión imitaba el escritorio de Windows 11:
- Taskbar con botón de Inicio, buscador y reloj.
- Ventanas (`Window.tsx`) con el efecto "Mica" (blur + transparencia) y barra de título con minimizar/maximizar/cerrar.
- Menú de Inicio con selector de fondo de pantalla.
- Modo oscuro con Tailwind (`darkMode: "class"`).
- Persistencia de preferencias (wallpaper, modo oscuro) con `localStorage` — funciona porque esto es una **app real corriendo en el navegador del visitante**, a diferencia de una vista previa embebida en un chat, donde `localStorage` no está disponible.

**Componentes de esa etapa:** `Taskbar.tsx`, `StartMenu.tsx`, `ContextMenu.tsx`, `Window.tsx`, `DesktopIcon.tsx`, `Notification.tsx`.

### Detalle: los primeros "wallpapers" eran gradientes CSS, después imágenes reales
Al pedir fondos de pantalla "de verdad" (no solo colores), se generaron wallpapers como **archivos SVG reales** en `public/wallpapers/` (con formas, degradados y blur vía filtros SVG), en vez de simplemente aplicar un `background: linear-gradient(...)` por CSS. Quedó documentado en el código cómo reemplazarlos por fotos propias.

---

## 3. Pivote de diseño: de Windows 11 a iOS 26 (Liquid Glass)

Se rediseñó todo con la estética de iOS 26 ("Liquid Glass"):
- `StatusBar.tsx`: barra de hora con "Dynamic Island" simulada.
- `Dock.tsx`: dock inferior con apps ancladas + home indicator.
- `AppIcon.tsx`: íconos "squircle" con degradados tipo iOS.
- `AppSheet.tsx`: reemplaza a `Window.tsx` — un panel que se desliza desde abajo (`animate-sheet-up`) con material "glass" (blur real).
- Se **eliminaron** los componentes de Windows 11 (`Taskbar`, `StartMenu`, `ContextMenu`, `Window`, `DesktopIcon`, `Notification`) porque ya no encajaban con la nueva metáfora visual.
- Se agregó **Miu**, un gato asistente flotante (`CatGuide.tsx`) con animación de rebote, que combina un buscador funcional (de habilidades/proyectos) con consejos rotativos.

**Lección de diseño:** cuando se pide un cambio de paradigma visual completo, es mejor **borrar y reconstruir** los componentes viejos que intentar hacerlos convivir con el nuevo sistema — mezclar dos lenguajes visuales (ventanas de escritorio + hojas modales de iOS) genera inconsistencia.

### Ajuste posterior: quitar el correo, reforzar el link del portafolio
Se rediseñó la sección de Contacto para **no mostrar el email directamente**, reemplazándolo por un botón de acceso prominente ("Entrar a mi portafolio") con un indicador verde pulsante de "Disponible ahora" — más un botón de copiar link con feedback visual.

---

## 4. Publicación en GitHub Pages (export estático)

Se configuró `next.config.js` con:
```js
output: "export",
basePath: isProd ? "/NOMBRE-DEL-REPO" : "",
assetPrefix: isProd ? "/NOMBRE-DEL-REPO/" : "",
trailingSlash: true,
```
Y un workflow de GitHub Actions (`.github/workflows/deploy.yml`) que compila y publica en GitHub Pages automáticamente con cada push a `main`.

### 🐛 Bug real #1 — el basePath no se aplicaba a assets "manuales"
Next.js antepone automáticamente el `basePath` a los assets que **él mismo genera** (CSS, JS), pero **no** a rutas de imagen escritas a mano en el código (como los wallpapers en `lib/data.ts`, que eran strings tipo `"/wallpapers/aurora-azul.svg"`).

**Solución:** se expuso el basePath como variable de entorno pública en `next.config.js`:
```js
env: { NEXT_PUBLIC_BASE_PATH: basePath }
```
y se creó un helper `wallpaperPath(file)` en `lib/data.ts` que antepone esa variable a cada ruta. **Lección:** en un export estático con `basePath`, cualquier ruta absoluta escrita a mano necesita este mismo tratamiento.

### 🐛 Bug real #2 — "Ensure GitHub Pages has been enabled"
El workflow fallaba con un 404 al crear el deployment. Causa: en **Settings → Pages**, el repositorio no tenía seleccionado "GitHub Actions" como origen (estaba en "Deploy from a branch" o vacío). Hay que configurarlo manualmente una vez por repositorio.

### 🐛 Bug real #3 — el nombre del repo no coincidía con el basePath
Al renombrar el repositorio (de `PortafolioIOS` a `PortafolioIOS2` y luego `PortafolioIOS3`), había que actualizar el `basePath` en `next.config.js` **y** el `ALLOWED_ORIGINS` de los Workers de Cloudflare cada vez — son dos lugares independientes que no se actualizan solos.

---

## 5. Primer asistente: Miu, con Gemini

Se agregó un chat ("Pregúntale a Miu") que responde preguntas sobre los proyectos de GitHub del usuario, combinando:
- `lib/github.ts`: trae los repos públicos desde la API de GitHub (sin autenticación, ~60 peticiones/hora alcanza de sobra).
- `lib/gemini.ts`: llama a la API de Gemini.

### Por qué esto SÍ funciona sin backend propio
La API de Gemini (`generativelanguage.googleapis.com`) **permite llamadas directas desde el navegador** (CORS abierto) — algo que no todos los proveedores de IA hacen (esto se volvió el tema central de las siguientes secciones). Como mitigación de seguridad, la API key se **restringe por "HTTP Referrer"** en Google Cloud Console, para que solo funcione si la petición viene del dominio del sitio (y de `localhost` en desarrollo).

### 🐛 Bugs reales de esta etapa (en orden cronológico)
1. **`403 Requests from referer ... are blocked`** → faltaba agregar `localhost:3000` como referente permitido además del dominio de producción (se puede tener varios a la vez).
2. **Secreto de GitHub Actions en el lugar equivocado** → se había guardado en "Environment secrets" (atado al environment `github-pages`) en vez de "Repository secrets" → el job de `build` no lo podía leer, porque no declara ese environment.
3. **`API key not valid`** → la key se había pegado **con comillas** al crear el secreto (`"AIzaSy..."` en vez de `AIzaSy...`). Lección: los secretos de GitHub/Cloudflare guardan el valor literal, comillas incluidas.
4. **`404 ... gemini-2.0-flash is no longer available`** → Google retira modelos con el tiempo. Se actualizó a `gemini-3.6-flash`. Lección permanente: dejar siempre documentado en el código/README a qué modelo actualizar cuando esto vuelva a pasar.
5. **Respuestas cortadas a la mitad, sin el link** → los modelos Gemini 3.x tienen "thinking" (razonamiento interno) activado por defecto, que **consume tokens del mismo presupuesto** que la respuesta final (`maxOutputTokens`). Con el límite bajo (400), el modelo gastaba casi todo pensando. Solución: subir `maxOutputTokens` a 1024 y agregar `thinkingConfig: { thinkingLevel: "low" }`.
6. **Links en texto plano, no clickeables** → se agregó un helper (`renderWithLinks`, después reutilizado en todos los chats) que detecta URLs en el texto y las convierte en `<a>`.

### 🐛 Bug real de layout — el chat se desbordaba del panel
Un bug de Flexbox clásico: los contenedores con scroll interno (`flex-1 overflow-y-auto`) tienen por defecto `min-height: auto`, así que en vez de encogerse y activar el scroll, **crecen sin límite** y el `overflow-hidden` del panel padre corta el contenido de golpe.

**Solución universal (aplicada en todos los chats desde entonces):** agregar `min-h-0` tanto en el contenedor de contenido del `AppSheet` como en el contenedor de mensajes de cada chat. **Esta fue una de las lecciones más repetidas del proyecto** — cualquier layout nuevo con scroll interno necesita este mismo tratamiento.

---

## 6. Intento de chat 100% local con Ollama (descartado)

Se armó un segundo chat conectado a **Ollama** corriendo en la propia máquina (con streaming y limpieza de bloques `<think>`, replicando un script de Python que ya se tenía con `langchain_ollama`).

**Por qué se descartó:** Ollama corre como servidor local (`localhost:11434`) — solo funciona para quien tenga el proyecto corriendo en su propia PC con Ollama activo. **No sirve para el sitio público desplegado**, porque los visitantes no tienen Ollama en su computadora. Como el objetivo era "que funcione en la nube", se revirtió por completo (se borraron `OllamaChat.tsx` y `lib/ollama.ts`).

**Lección:** antes de invertir tiempo en integrar una API, confirmar si es *server-side* (necesita que el usuario final la tenga corriendo) o *cloud* (accesible por cualquiera). Esto se volvió una pregunta clave para cada asistente agregado después.

---

## 7. Segundo asistente: el Gato Dejavoo, con Grok (xAI) → pivote a Groq

Se pidió un segundo personaje ("Gato Dejavoo"), inicialmente con **Grok (xAI)**.

### 🐛 Descubrimiento clave — Grok NO permite llamadas directas desde el navegador
A diferencia de Gemini, la API de xAI:
- **Bloquea CORS** para peticiones hechas directo desde el navegador.
- **No ofrece restricción de key por dominio** como Google.

Esto significó que la arquitectura de Miu (llamada directa + key restringida) **no era viable ni segura** para Grok. Se necesitaba un intermediario.

### La solución: Cloudflare Worker como proxy
Se creó `worker/grok-proxy.js`, un Worker de Cloudflare (gratis) que:
1. Guarda la API key real como **secreto de Cloudflare** (`wrangler secret put`) — nunca llega al navegador del visitante.
2. Agrega los headers CORS (`Access-Control-Allow-Origin`, etc.) que la API de origen no expone.
3. Reenvía la petición a la API real y devuelve la respuesta.

Esta arquitectura (Worker como proxy + secreto en Cloudflare) se volvió **el patrón reutilizado** para cada API sin CORS que se agregó después.

### 🐛 Bugs reales del Worker de Grok (en orden)
1. **`403 team doesn't have any credits or licenses`** → cuenta nueva de xAI sin crédito cargado.
2. **Tarjeta Mach rechazada** → las tarjetas prepago/virtuales chilenas suelen chocar con validadores de pago internacionales. Se decidió pivotar de xAI a **Groq** (empresa distinta, nombre parecido) por tener tier gratis sin pedir tarjeta.
3. **Verificación de que Groq tampoco soporta CORS directo** → se probó con `curl -X OPTIONS` buscando el header `access-control-allow-origin`; no apareció (solo `vary: Origin`), confirmando que también necesitaba el Worker. Se reutilizó el mismo Worker ya desplegado, cambiando solo la URL/modelo/header de autenticación internos — sin tocar `ALLOWED_ORIGINS` ni el subdominio.
4. **`Invalid API Key` en el Worker pero la key funcionaba por `curl` directo** → mismo problema de comillas/espacios al guardar el secreto en Cloudflare.
5. **`model_not_found`** → `llama-3.3-70b-versatile` (el modelo inicial de Groq) fue retirado; se actualizó a `openai/gpt-oss-120b`.
6. **"Failed to fetch" sin más detalle** → el error genérico de CORS del navegador esconde el motivo real. Se mejoró el propio Worker para que **incluso las respuestas de error reflejen el header CORS** (`Access-Control-Allow-Origin: origin || "*"`), y se envolvió toda la lógica en `try/catch` — así, cualquier fallo (origen no permitido, JSON roto, error de red) siempre es **legible desde el navegador** en vez de aparecer como "Failed to fetch".
7. **Causa final de un "Failed to fetch"** → el servidor de desarrollo había arrancado en el puerto 3001 (por tener el 3000 ocupado), y ese origen no estaba en `ALLOWED_ORIGINS`. Se agregó `http://localhost:3001` a la lista.
8. **El Worker seguía apuntando a `https://tuusuario.github.io` (placeholder)** en vez del dominio real → siempre reemplazar los placeholders antes de desplegar a producción, aunque en local haya andado bien.

**Lección general de esta sección:** cuando algo falla con "Failed to fetch", **aislar con `curl` directo** (a la API real, y después al Worker) es mucho más rápido que adivinar — permite separar si el problema es la key, el CORS, el body, o el código del proxy.

### Ampliación de personalidad + voz
Más adelante se le sacó la restricción de "solo 3 temas" a Dejavoo: pasó a conversar de cualquier cosa, contar chistes variados, tener un tono más picarón, y hacer de **profesor de inglés** (corrige errores, explica gramática, alterna idiomas). Se le agregó:
- **Síntesis de voz** (leer respuestas en voz alta) y **reconocimiento de voz** (dictado), usando la **Web Speech API nativa del navegador** — sin ninguna key ni costo adicional, con detección de soporte para no romper en navegadores que no la implementan.

---

## 8. Tercera app: RAG — "Pregunta un archivo"

Se agregó la posibilidad de subir un archivo (`.txt`, `.md`, `.pdf`) y hacerle preguntas sobre su contenido — un RAG (Retrieval-Augmented Generation) simple, **sin backend ni base de datos**, corriendo todo en el navegador:

1. **Extracción** (`lib/fileExtract.ts`): texto plano directo, o `pdfjs-dist` para PDFs (con el worker de PDF.js cargado desde un CDN).
2. **Chunking** (`lib/embeddings.ts`): el texto se corta en fragmentos de ~900 caracteres con superposición.
3. **Embeddings**: cada fragmento se convierte en un vector con `gemini-embedding-001` de Google, usando `batchEmbedContents` para hacerlo en **una sola llamada** en vez de una por fragmento (importante para no golpear límites de rate). Esta parte **siempre usa Gemini**, porque ni xAI ni Groq ofrecen un endpoint de embeddings público.
4. **Retrieval**: al preguntar algo, se calcula el embedding de la pregunta y se compara (similitud coseno, calculada en JS puro, sin librería) contra todos los fragmentos, para encontrar los 4 más relevantes.
5. **Generation**: esos fragmentos + la pregunta se mandan a **quien el usuario elija que responda** — Miu (Gemini) o Dejavoo (Groq, vía el Worker ya existente) — reutilizando el código de ambos chats sin duplicar nada.

**Lección:** no hace falta una base de datos vectorial (Pinecone, etc.) para un caso de uso chico — un array en memoria del navegador y una función de similitud coseno alcanzan de sobra para un solo documento a la vez.

---

## 9. Cuarta app: Riesgos Naturales (mapa de sismos, tsunamis, lluvia e inundaciones)

Empezó como una app simple de "Actividad Sísmica" (lista de sismos recientes vía la API del **USGS**, gratis y con CORS abierto), y se convirtió en algo mucho más completo:

### Una aclaración honesta que se mantuvo desde el principio
**No existe forma de predecir terremotos.** La app siempre dejó esto explícito con un aviso fijo: muestra sismos que **ya ocurrieron**, no predicciones. El clima y los ríos sí son pronósticos legítimos.

### Evolución hacia un mapa real
Se incorporó **Leaflet + OpenStreetMap** (mapa interactivo, gratis, sin key) para reemplazar la lista simple:
- `components/HazardMap.tsx`: sismos como círculos coloreados por magnitud (usando `L.divIcon` con HTML/CSS en vez de los íconos por defecto de Leaflet, para evitar el bug clásico de rutas de imagen rotas con bundlers). Los sismos con alerta de tsunami llevan un anillo rojo.
- **Clima por geoposición**: al tocar cualquier punto del mapa, se consulta **Open-Meteo** (gratis, sin key, CORS abierto) para traer el clima actual y el % de probabilidad de lluvia por hora.
- **Riesgo de inundación**: en el mismo punto, si hay un río cerca, se consulta el caudal actual vía la Flood API de Open-Meteo (basada en datos GloFAS) — con manejo de fallos silencioso (si no hay río cerca o el servicio no responde, muestra "sin datos" en vez de romper la app).
- **Buscador de lugares**: se agregó Nominatim (el geocodificador de OpenStreetMap) para no tener que ubicar un lugar a mano en el mapa. Se respetó su política de uso (máximo 1 petición/segundo) disparando la búsqueda solo al presionar Enter, nunca en cada tecla.

### 🐛 Bug real de este momento
`Module not found: Can't resolve 'leaflet/dist/leaflet.css'` → faltaba correr `npm install` después de agregar `leaflet` a `package.json` (una dependencia nueva no aparece sola, incluso si el código ya la importa).

**Detalle técnico importante:** Leaflet necesita `window`/`document`, que no existen durante el build estático de Next.js. Por eso el mapa se carga con `next/dynamic` y `ssr: false` — sin esto, `next build` fallaría directamente.

---

## 10. Quinto asistente (en progreso): Coach de Entrevistas Técnicas, con Azure AI Foundry

El más reciente: un coach que simula entrevistas técnicas (preguntas de código + comportamiento con método STAR + revisión de respuestas), tomando en cuenta las habilidades y proyectos reales del usuario.

- Usa **Azure AI Foundry**, que (a diferencia de Gemini/Groq) **no tiene tier gratis sin tarjeta** — las cuentas nuevas de Azure suelen dar ~$200 USD de crédito por 30 días, suficiente para probar sin gastar.
- Por el mismo patrón aprendido con Grok/Groq, es prácticamente seguro que Azure **tampoco soporta CORS directo desde el navegador** (es una API pensada para uso backend) — así que se reutilizó el mismo patrón de **Worker de Cloudflare**, esta vez como un Worker separado (`azure-coach-proxy`) para no mezclar keys/límites de gasto entre proveedores distintos.
- Diferencia técnica: Azure autentica con el header `api-key` (no `Authorization: Bearer` como xAI/Groq).

*(Este apartado se actualizará cuando se termine de configurar el deployment en Azure y se verifique que compila.)*

---

## 11. Lecciones técnicas transversales (lo que se repitió una y otra vez)

Estos son los patrones que aparecieron en más de un lugar del proyecto — vale la pena tenerlos internalizados:

1. **CORS es el primer chequeo antes de integrar cualquier API de IA desde un sitio estático.** Gemini lo permite (y se puede restringir por dominio). xAI, Groq y probablemente Azure no lo permiten — necesitan un proxy (Cloudflare Worker) que esconda la key y agregue los headers CORS faltantes. Se puede verificar con:
   ```bash
   curl -i -X OPTIONS <endpoint> -H "Origin: http://localhost:3000" -H "Access-Control-Request-Method: POST"
   ```
   Si no aparece `access-control-allow-origin` en la respuesta, hace falta el proxy.

2. **Los secretos (API keys) guardados en GitHub Actions o Cloudflare deben pegarse pelados** — sin comillas, sin espacios, sin saltos de línea. Es el error más repetido de todo el proyecto.

3. **Los modelos de IA se retiran con el tiempo** (pasó con Gemini y con Groq). Cuando un chat empieza a fallar con "modelo no disponible" o 404, lo primero es revisar la lista de modelos vigentes del proveedor y actualizar la constante correspondiente — nunca asumir que un nombre de modelo es permanente.

4. **El bug de Flexbox `min-h-0`**: cualquier contenedor con `flex-1 overflow-y-auto` dentro de un layout flex-column necesita también `min-h-0`, o el contenido se desborda en vez de hacer scroll. Apareció en el chat de Miu, se corrigió, y el mismo fix se aplicó preventivamente a cada chat nuevo desde entonces.

5. **"Failed to fetch" es un error genérico que esconde la causa real** (CORS, DNS, origen no permitido, excepción no controlada en un Worker). La forma de diagnosticarlo es siempre la misma: aislar con `curl` directo a la API, después al proxy, revisando el `Origin` exacto y el puerto real del servidor de desarrollo.

6. **En un export estático con `basePath` (GitHub Pages), cualquier ruta de asset escrita a mano necesita el mismo prefijo** que Next.js aplica automáticamente a sus propios archivos — si no, esos assets (imágenes, etc.) dan 404 en producción aunque funcionen perfecto en local.

7. **Antes de integrar cualquier servicio nuevo, preguntar: ¿esto corre en la nube (accesible por cualquiera) o localmente (solo para quien lo tenga instalado)?** Esto evitó perder más tiempo en Ollama del necesario, una vez identificado el problema.

8. **Reutilizar código entre features similares en vez de duplicar**: el helper `renderWithLinks` (detectar URLs y volverlas clickeables) se escribió una vez y se compartió entre los tres chats. El patrón de Worker + secreto + `ALLOWED_ORIGINS` se reutilizó igual para Groq y para Azure.

---

## 12. Mapa completo de archivos del proyecto (a modo de resumen)

```
lib/
  data.ts            → todo el contenido del CV + colores de íconos (fuente única de verdad)
  storage.ts         → persistencia de wallpaper/modo oscuro en localStorage
  github.ts          → repos públicos de GitHub (para Miu)
  gemini.ts          → cliente de Gemini (Miu + generación del RAG)
  grok.ts            → cliente que habla con el Worker de Groq (Dejavoo + generación del RAG)
  azureCoach.ts      → cliente que habla con el Worker de Azure (Coach de Entrevistas)
  embeddings.ts      → chunking + embeddings + similitud coseno (RAG)
  fileExtract.ts     → extracción de texto de .txt/.md/.pdf (RAG)
  earthquakes.ts     → cliente de la API del USGS
  weather.ts         → clima/lluvia/inundaciones vía Open-Meteo
  geocode.ts         → buscador de lugares vía Nominatim
  speech.ts          → texto-a-voz y voz-a-texto (Web Speech API, para Dejavoo)

components/
  StatusBar.tsx, Dock.tsx, AppIcon.tsx, AppSheet.tsx, CatGuide.tsx   → el "sistema operativo" iOS del portafolio
  SkillBar.tsx                                                       → barras de habilidades
  ChatBot.tsx            → chat de Miu (Gemini)
  DejavooChat.tsx        → chat del Gato Dejavoo (Groq) + voz
  RagChat.tsx            → subir archivo + preguntar (RAG)
  EarthquakeApp.tsx      → app "Riesgos Naturales" (toggle mapa/lista, Chile/Mundo)
  HazardMap.tsx          → el mapa de Leaflet en sí (sismos, clima, inundación, buscador)
  InterviewCoach.tsx     → Coach de Entrevistas (Azure)
  chatFormatting.tsx     → helper compartido: renderWithLinks

worker/
  grok-proxy.js + wrangler.toml           → proxy de Groq
  azure-proxy.js + wrangler-azure.toml    → proxy de Azure AI Foundry

app/
  page.tsx     → arma todo: la cuadrícula de apps, el dock, y qué AppSheet mostrar según cuál esté abierta
  layout.tsx, globals.css
```

