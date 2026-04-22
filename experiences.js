/* ══════════════════════════════════════════════════════════════════
   LA PARRILLA CRIOLLA — data source
   ──────────────────────────────────────────────────────────────────
   Este es el UNICO archivo que los devs tocan para agregar un
   capítulo nuevo. Empujar un objeto al array → recargar el index.

   Convenciones:
     id            — slug único, sin espacios (usado en URL y deep link)
     episode       — string de 2-3 chars; libre ("01", "04", "A1")
     author        — "A" (acid channel) | "B" (libreta)
     status        — "live" | "soon" | "repeat"
     file          — ruta relativa desde el index al HTML del capítulo
     title,
     subtitle,
     margin (opt.) — objetos { es, en }; ambos idiomas requeridos
                     para que el toggle funcione en esa entrada.
                     Si solo tienes un idioma, duplícalo.
     tags          — array de strings cortos (mono-font chips)
     margin        — SOLO cards Dev B; nota al margen bilingüe
                     (acepta argumentar con / contradecir al título).

   Para agregar un capítulo nuevo:
     1. Crear `experiences/<id>.html` (o copiar `_template.html`).
     2. Agregar el objeto abajo.
     3. Commit & push. Listo.
   ══════════════════════════════════════════════════════════════ */

window.EXPERIENCES = [

  /* ──────── DEV A · ACID CHANNEL ──────── */

  {
    id: "cap01-app-router",
    episode: "01",
    author: "A",
    status: "live",
    file: "experiences/cap01-app-router.html",
    title: {
      es: "La Casa Donde Vive la App",
      en: "The House Where the App Lives"
    },
    subtitle: {
      es: "App Router, layouts, routing básico",
      en: "App Router, layouts, basic routing"
    },
    tags: ["app/", "layout.tsx", "page.tsx", "<Link>"]
  },

  {
    id: "cap02-server-components",
    episode: "02",
    author: "A",
    status: "soon",
    file: "experiences/cap02-server-components.html",
    title: {
      es: "La Cocina Oculta",
      en: "The Hidden Kitchen"
    },
    subtitle: {
      es: "React Server Components: qué se cocina del lado del servidor",
      en: "React Server Components: what gets cooked server-side"
    },
    tags: ["RSC", "'use client'", "serialización", "streaming"]
  },

  {
    id: "cap03-server-actions",
    episode: "03",
    author: "A",
    status: "soon",
    file: "experiences/cap03-server-actions.html",
    title: {
      es: "El Correo del Viernes",
      en: "Friday's Mail Run"
    },
    subtitle: {
      es: "Server Actions, mutaciones, revalidación",
      en: "Server Actions, mutations, revalidation"
    },
    tags: ["'use server'", "form", "revalidatePath", "useFormState"]
  },

  /* ──────── DEV B · LIBRETA ──────── */

  {
    id: "entrada04-suspense",
    episode: "04",
    author: "B",
    status: "live",
    file: "experiences/entrada04-suspense.html",
    title: {
      es: "Entrada cuarta: sobre el tiempo de recarga",
      en: "Entry four: on loading time"
    },
    subtitle: {
      es: "suspense, streaming, datos que gotean",
      en: "suspense, streaming, data that drips"
    },
    margin: {
      es: "al margen: lo que carga tarde enseña a esperar; lo que nunca carga enseña otra cosa.",
      en: "margin: what loads late teaches patience; what never loads teaches something else."
    },
    tags: ["Suspense", "loading.tsx", "streaming", "fallback"]
  },

  {
    id: "entrada05-rutas",
    episode: "05",
    author: "B",
    status: "soon",
    file: "experiences/entrada05-rutas.html",
    title: {
      es: "Bitácora de rutas y aduanas",
      en: "Logbook of routes and checkpoints"
    },
    subtitle: {
      es: "route handlers, middleware, el portero del edificio",
      en: "route handlers, middleware, the building's doorman"
    },
    margin: {
      es: "al margen: todo edificio tiene un portero; la pregunta no es si existe, es a quién deja pasar.",
      en: "margin: every building has a doorman; the question isn't whether one exists, it's who gets through."
    },
    tags: ["route.ts", "middleware.ts", "NextResponse", "matcher"]
  },

  {
    id: "entrada06-caching",
    episode: "06",
    author: "B",
    status: "repeat",
    file: "experiences/entrada06-caching.html",
    title: {
      es: "Contabilidad de lo que recordamos",
      en: "Bookkeeping of what we remember"
    },
    subtitle: {
      es: "fetch cache, revalidate, tags",
      en: "fetch cache, revalidate, tags"
    },
    margin: {
      es: "al margen: la memoria también tiene saldo. guarda de más, olvidas. guarda de menos, pagas.",
      en: "margin: memory has a balance too. save too much, you forget. save too little, you pay."
    },
    tags: ["fetch", "revalidateTag", "cache: 'force-cache'", "ISR"]
  }

];
