# Aula ISC

Sitio estático, en español de México, para estudiar **Ingeniería en Sistemas Computacionales** semestre por semestre. Está pensado para Carlos: autodidacta, en el bootcamp web de TripleTen. Los ejemplos de programación van en JavaScript para que se junten con lo que ya practica.

## De dónde sale el plan

Las materias y el orden por semestre salen del plan de **Ingeniería en Sistemas Computacionales de la UDLAP** (8 semestres), tomado del material consultado el 12 de diciembre de 2026:

https://www.udlap.mx/ofertaacademica/SistemasComputacionales/PlanEstudios

Ese material lista las materias y no trae temarios. Las unidades y los temas se completaron con el contenido estándar de la carrera en México, con el referente TecNM ISIC-2010-224 y planes vigentes, puestos al día a 2026. Antes de inscribirte, confirma el plan con la universidad: cambia según el campus y el año. Esta aula no sustituye ese plan.

## Qué incluye

- Navegación por semestre, materia, unidad y tema, con menú lateral, acordeones y buscador.
- Fondo blanco fijo, encabezados y acentos en azul, y texto negro. No hay modo oscuro.
- En cada tema: explicación por pasos, ejemplo resuelto, diagrama o fórmula cuando aplica, código con resaltado, resumen, glosario, errores comunes, lecturas con enlaces reales y, cuando hay video, un embed de YouTube.
- Lectura en voz alta con la Web Speech API (`es-MX`) y control de velocidad.
- Una herramienta interactiva por materia (ordenamiento, matrices, SQL en el navegador, subredes, autómatas, planificación de CPU, y otras).
- Ejercicios que cambian de datos en cada intento, con corrección y el procedimiento.
- Preguntas extra de Open Trivia DB (en inglés) y un resumen de Wikipedia en español, cuando la red responde.
- Una capa opcional para pegar tu propia clave de un modelo compatible con la API de chat. Se guarda solo en `localStorage` de ese navegador. Sin clave, los generadores locales siguen funcionando.
- Progreso, racha (hora de Ciudad de México), tarjetas con repetición espaciada y examen de práctica por unidad. Todo queda en el navegador.

Los primeros semestres están escritos con más detalle. Del cuarto en adelante el temario está completo (unidades, temas, ejemplo, glosario, errores y ejercicio), con explicaciones más cortas.

## Requisitos

Node.js 20 o más reciente.

## Correrlo en tu computadora

```bash
npm install
npm run dev
```

Abre la dirección que imprime Vite, normalmente `http://127.0.0.1:5173`.

Para generar la carpeta que se publica:

```bash
npm run build
npm run preview
```

La carpeta `dist/` es el sitio. No hace falta un servidor propio: es HTML, CSS y JavaScript.

## Desplegarlo gratis

El `base` de Vite es `/aula-isc/`, la subruta de GitHub Pages: https://kamuixtreme.github.io/aula-isc/

La navegación usa el hash (`#/semestre/1`), así que no hace falta reescribir rutas en el servidor. El wasm de sql.js y el favicon salen con ese prefijo en el build.

**GitHub Pages.** En el repositorio `aula-isc`, Settings → Pages → Build and deployment → Source: GitHub Actions. Cada push a `main` corre `.github/workflows/deploy.yml`, que ejecuta `npm run build` y publica `dist/`.

**Vercel.** Framework: Vite. Comando: `npm run build`. Salida: `dist`. Si el sitio no vive en `/aula-isc/`, cambia `base` en `vite.config.js` antes de construir.

**Netlify.** Build command: `npm run build`. Publish directory: `dist`. Misma nota sobre `base`.

## Privacidad

El avance, la racha, las tarjetas, el tablero y la clave del modelo viven en `localStorage` de ese navegador. No hay cuenta ni servidor de la aula. La clave solo sale de tu máquina cuando pides un ejercicio al endpoint que tú escribiste. Borrar los datos del sitio borra el progreso.

## Comprobar los datos

```bash
node --check src/data/indice.js
npm run build
```
