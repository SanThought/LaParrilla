# La Parrilla Criolla

Una programación de experiencias web educativas sobre **Next.js 15** y otras
tecnologías, contadas en clave colombiana satírica. Dos autores producen en
paralelo con estéticas distintas y comparten la misma grilla: el canal
**CH.13** (acid/broadcast) y la **libreta** (cream/ledger).

- Sin frameworks. Sin `npm install`. Sin build step.
- Funciona con `file://` en local y en GitHub Pages sin tocar nada.
- Cada experiencia es un HTML autónomo en `experiences/`.
- El único archivo que los devs editan para agregar contenido es `experiences.js`.

---

## Estructura

```
/
├── index.html           ← el contenedor (landing + grid)
├── styles.css           ← tokens y estilos (los dos design systems viven aquí)
├── app.js               ← render, filtros, i18n, deep-link, saldo
├── experiences.js       ← DATA: el array que los devs tocan
├── experiences/
│   ├── _template.html   ← starter para un capítulo nuevo
│   ├── cap01-app-router.html
│   └── entrada04-suspense.html
├── .nojekyll            ← evita que GitHub Pages procese con Jekyll
└── README.md
```

---

## Cómo agregar una experiencia nueva

1. Copiá `experiences/_template.html` a `experiences/<tu-id>.html` (o a
   una subcarpeta, si necesitás assets).
2. Abrí `experiences.js` y empujá un objeto al array:

   ```js
   {
     id: "cap07-middleware",
     episode: "07",
     author: "A",              // "A" = CH.13 · "B" = libreta
     status: "live",           // "live" | "soon" | "repeat"
     file: "experiences/cap07-middleware.html",
     title:    { es: "…", en: "…" },
     subtitle: { es: "…", en: "…" },
     tags: ["middleware.ts", "NextResponse"]
   }
   ```

3. Para cards **libreta (B)** podés agregar opcionalmente una nota al margen
   bilingüe:

   ```js
   margin: { es: "al margen: …", en: "margin: …" }
   ```

4. Commit & push. El index levanta la entrada nueva en el próximo refresh.

### Convenciones de estilo

| Autor | Canal        | Estética                                        |
|-------|--------------|-------------------------------------------------|
| `A`   | CH.13        | Acid/neon, mono, mayúsculas, glitch, industrial |
| `B`   | libreta      | Cream/ruled-paper, serif, margen rojo, serena   |

Cada capítulo puede tener su propia estética dentro del HTML del capítulo —
el contenedor solo impone cómo se ve la **card** en la parrilla.

### Sin conflictos entre devs

- Cada experiencia vive en **su propio archivo**: dos devs no editan el
  mismo HTML.
- `experiences.js` es un array. Merge conflicts al hacer push simultáneo
  son resolubles con un `git pull --rebase` sin drama (cada uno añade un
  objeto distinto al final).

---

## Deep-link por experiencia

Dos formas de compartir una experiencia específica:

1. **URL directa al archivo del capítulo** (más limpia para compartir a
   quien solo quiere ver ese capítulo):

   ```
   https://<usuario>.github.io/<repo>/experiences/cap01-app-router.html
   ```

2. **URL al index con highlight**, útil para llegar a la parrilla filtrada
   en esa card (scroll + outline amarillo):

   ```
   https://<usuario>.github.io/<repo>/?exp=cap01-app-router
   ```

---

## Desarrollo local

No hay servidor que levantar. Abrí `index.html` directo:

```bash
# Opción 1 — file://
xdg-open index.html       # linux
open index.html           # macOS
start index.html          # windows

# Opción 2 — servidor estático liviano si querés (no es obligatorio)
python3 -m http.server 8080
# → http://localhost:8080
```

La única razón para usar un server local es si tu capítulo hace `fetch()` a
otro archivo local — eso `file://` lo bloquea por CORS. Para el index y las
experiencias tal como están, `file://` funciona sin drama.

---

## Deploy en GitHub Pages (desde cero)

Asumiendo el repo ya creado y el código empujado a `main`:

### Opción A — Deploy desde la raíz de `main` (lo más simple)

1. Ir a: **Settings → Pages** del repo.
2. En **Source**, elegir **Deploy from a branch**.
3. En **Branch**, elegir `main` y carpeta `/ (root)`.
4. Save. A los 30–60 segundos Pages publica en:

   ```
   https://<usuario>.github.io/<repo>/
   ```

### Opción B — Deploy desde `/docs` en `main`

Útil si querés separar código de sitio publicable.

1. Mover todo lo publicable a una carpeta `docs/` en el repo.
2. **Settings → Pages → Source → Deploy from a branch**.
3. Branch `main`, carpeta `/docs`. Save.

### Opción C — GitHub Actions (auto-deploy)

Si en algún momento sumás un bundler, conviene un workflow. Hoy no hace
falta. Para el sitio actual, Opción A es suficiente.

### Notas importantes

- El archivo `.nojekyll` **ya está incluido**. Evita que Jekyll procese el
  sitio y se coma archivos que empiezan con `_` (como `_template.html`).
- Si el repo está publicado en un path (`<user>.github.io/<repo>/`), **no
  hace falta cambiar nada**: todas las rutas del proyecto son relativas.
- Si usás un dominio custom, agregá un archivo `CNAME` con el dominio.

---

## Licencia

MIT. Hecho en los Andes con arepa y `npm ~~install~~ none`.
