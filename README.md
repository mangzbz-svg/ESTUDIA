oble clic en `index.html`. Se abre en el navegador y funciona todo: teoría, práctica, progreso.

Lo único que **no** funciona abriéndolo así es el service worker (el modo sin conexión). Eso solo se activa cuando está publicado. Para el desarrollo da igual.

Truco: en Chrome, `F12` → icono de móvil → eliges un tamaño de móvil. Ves exactamente lo que verá tu hijo.

---

## 2. Publicarlo en GitHub Pages (gratis)

1. En GitHub, crea un repositorio nuevo. Nombre: `estudia2eso`. **Público** (Pages gratuito lo exige).
2. `Add file` → `Upload files` → arrastra los **seis archivos** (no la carpeta, los archivos sueltos) → `Commit changes`.
3. `Settings` → `Pages` (menú izquierdo).
4. En *Source* elige `Deploy from a branch`. Branch: `main`, carpeta `/ (root)`. `Save`.
5. Espera 1-2 minutos. Arriba aparece la URL:
   `https://TU-USUARIO.github.io/estudia2eso/`

---

## 3. Instalarla en el móvil de tu hijo

1. Abre esa URL **en Chrome** (no en otro navegador).
2. Menú `⋮` → **Instalar aplicación** / *Añadir a pantalla de inicio*.
3. Aparece el icono. Al abrirlo va a pantalla completa, sin barra de navegador, y funciona sin datos.

---

## 4. Añadir materia nueva

1. Abres `contenido.js` en VS Code.
2. Copias un bloque de tema existente, lo pegas y lo cambias.
   - **El `id` tiene que ser único.** Si repites uno, el progreso se mezcla.
   - Sube `version: 1` a `2`, a `3`... cada vez que cambies algo.
3. En GitHub: entras en `contenido.js` → lápiz de editar → pegas el contenido nuevo → `Commit`.
4. La próxima vez que tu hijo abra la app con internet, la materia nueva ya está.

**Si cambias `index.html`** (no solo el contenido), abre también `sw.js` y sube `estudia2eso-v1` a `-v2`. Si no, el móvil seguirá usando la versión vieja guardada en caché.

---

## Cómo funciona un tema

Cada tema está partido en **dos bloques**. El recorrido es:

`Teoría bloque 1 → Práctica bloque 1 → Teoría bloque 2 → Práctica bloque 2`

El botón grande de abajo (**Continuar por…**) lleva siempre al siguiente paso pendiente, así que no hay que decidir nada.

**Las preguntas falladas vuelven a salir** una segunda vez dentro de la misma práctica. Si se falla también la segunda, la pregunta se guarda en **Repasar los fallos** del tema y sigue ahí hasta que se acierte. La nota solo cuenta el primer intento.

**Los exámenes** se desbloquean al terminar las dos prácticas. Son dos, uno por mitad de tema, para que no sea una sesión larga. En examen no hay segunda oportunidad. Se guarda siempre la mejor marca, nunca la última.

**La prueba relámpago** salta cada 5 preguntas nuevas de práctica (los reintentos no cuentan). Son 3 preguntas del mismo tema que ya haya visto, empezando por las que tiene falladas. No hay segunda oportunidad, se puntúa aparte y al terminar vuelve exactamente donde estaba. No salta ni en los exámenes ni en el repaso.

**Los sellos** se ganan cada 5 preguntas respondidas (se acierte o no), al recuperar una pregunta fallada, al terminar un bloque y al terminar un tema. Se ven en la portada.

### Ajustar la frecuencia de la prueba

Al principio de `index.html`, en el bloque de constantes:

```
const PRUEBA_CADA = 5;   // cada cuántas preguntas salta la prueba
const PRUEBA_N    = 3;   // cuántas preguntas tiene
```

Súbelos si te parece que interrumpe demasiado.

### Controlar dónde se parte un tema

Si un tema lleva el campo `bloque: 1` o `bloque: 2` en sus tarjetas y preguntas, manda ese campo. Si no lo lleva, la app parte la lista por la mitad automáticamente. Solo hay que escribirlo si quieres mover el corte.

---

## Notas técnicas

- Las preguntas no llevan identificador propio: la app lo calcula a partir del texto del enunciado. Eso evita llevar contabilidad a mano, pero tiene una consecuencia — **si reescribes el enunciado de una pregunta, se pierde el registro de que estaba fallada**. Cambiar la explicación o el nivel no afecta.
- El progreso se guarda en `localStorage`, **en el móvil de tu hijo**. No sale de ahí, no hay servidor, no hay cuentas. Si desinstala la app o borra los datos del navegador, se pierde el progreso. No hay copia de seguridad, y montarla implicaría un backend: hoy no compensa.
- `contenido.js` es un `.js` y no un `.json` a propósito: así se puede cargar con `<script src>` y el archivo funciona también abriéndolo desde el disco. Con un `.json` habría que usar `fetch()`, que Chrome bloquea en archivos locales por seguridad (CORS), y no podrías probarlo sin publicar.
- Las tipografías se cargan de Google Fonts la primera vez y quedan guardadas en la caché. Sin internet en el primer arranque se ven con la fuente del sistema; todo lo demás funciona igual.
- Los seis archivos de la carpeta son la app completa. No sobra ninguno ni falta ninguno: súbelos todos.
