/* ══════════════════════════════════════════════════════════════════
   LA PARRILLA CRIOLLA — runtime
   ──────────────────────────────────────────────────────────────────
   Responsabilidades:
     1. Render del grid desde window.EXPERIENCES
     2. Filtros (TODO / CH.13 / LIBRETA / EN VIVO)
     3. Toggle ES/EN global (persiste en localStorage)
     4. Deep-link via ?exp=<id> (scroll + highlight)
     5. Saldo (contadores por autor, estado, etc.)
     6. Reloj HH:MM en la signal bar
   ══════════════════════════════════════════════════════════════ */

(function () {
  "use strict";

  const data = Array.isArray(window.EXPERIENCES) ? window.EXPERIENCES : [];

  const STATUS_LABELS = {
    live:   { es: "EN VIVO",       en: "LIVE" },
    soon:   { es: "PRÓXIMAMENTE",  en: "COMING SOON" },
    repeat: { es: "REPETICIÓN",    en: "REPEAT" }
  };

  const AUTHOR_LABELS = {
    A: "CH.13 · DEV A",
    B: "libreta · dev b"
  };

  /* ───────────────── DOM helpers ───────────────── */

  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /** Escape strings destined for textContent is unnecessary, but
   *  we still guard HTML-unsafe chars for attribute interpolations. */
  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ───────────────── render ───────────────── */

  /** Build the HTML for one experience card. */
  function renderCard(exp, index) {
    const lang = document.documentElement.dataset.lang || "es";
    const title = (exp.title && (exp.title[lang] || exp.title.es)) || exp.id;
    const sub   = (exp.subtitle && (exp.subtitle[lang] || exp.subtitle.es)) || "";
    const status = exp.status || "soon";
    const statusLabel = (STATUS_LABELS[status] || STATUS_LABELS.soon)[lang];
    const authorClass = exp.author === "B" ? "card--dev-b" : "card--dev-a";
    const authorLabel = AUTHOR_LABELS[exp.author] || AUTHOR_LABELS.A;
    const tags = Array.isArray(exp.tags) ? exp.tags : [];

    const epPrefix = exp.author === "B" ? "Nº" : "EP.";

    // margin note only for Dev B and only if author provided one
    let marginHtml = "";
    if (exp.author === "B" && exp.margin) {
      const mText = exp.margin[lang] || exp.margin.es || "";
      if (mText) {
        marginHtml = `<aside class="card__margin">${esc(mText)}</aside>`;
      }
    }

    const tagsHtml = tags
      .map(t => `<li>${esc(t)}</li>`)
      .join("");

    const ctaLabel = exp.author === "B"
      ? (lang === "es" ? "abrir →" : "open →")
      : (lang === "es" ? "ABRIR →" : "OPEN →");

    const href = status === "soon" ? "#" : exp.file;
    const target = status === "soon" ? "_self" : "_blank";
    const rel = status === "soon" ? "" : 'rel="noopener noreferrer"';

    return `
      <article
        class="card ${authorClass}"
        role="listitem"
        data-status="${esc(status)}"
        data-author="${esc(exp.author || 'A')}"
        data-id="${esc(exp.id)}"
        id="exp-${esc(exp.id)}"
        style="--i: ${index}"
      >
        <header class="card__head">
          <span class="card__ep">${esc(epPrefix + exp.episode)}</span>
          <span class="card__author">${esc(authorLabel)}</span>
        </header>

        <h3 class="card__title">${esc(title)}</h3>
        <p class="card__sub">${esc(sub)}</p>

        ${marginHtml}

        ${tagsHtml ? `<ul class="card__tags">${tagsHtml}</ul>` : ""}

        <footer class="card__foot">
          <span class="card__status card__status--${esc(status)}">
            <span class="dot ${status === 'live' ? 'dot--pulse' : ''}"></span>
            ${esc(statusLabel)}
          </span>
          <a
            class="card__cta"
            href="${esc(href)}"
            ${target === '_blank' ? 'target="_blank"' : ''}
            ${rel}
            aria-label="${esc(title)} — ${esc(statusLabel)}"
          >${esc(ctaLabel)}</a>
        </footer>
      </article>
    `;
  }

  /** Apply current filter to the already-rendered DOM. */
  function applyFilter(filter) {
    const cards = $$("#grid .card");
    let visible = 0;
    cards.forEach(card => {
      let show = true;
      if (filter === "A" || filter === "B") {
        show = card.dataset.author === filter;
      } else if (filter === "live") {
        show = card.dataset.status === "live";
      }
      card.hidden = !show;
      if (show) visible++;
    });
    const empty = $("#grid-empty");
    if (empty) empty.hidden = visible !== 0;
  }

  /** Full render: re-draw grid and then re-apply the current filter. */
  function renderAll() {
    const grid = $("#grid");
    if (!grid) return;

    if (!data.length) {
      grid.innerHTML = "";
      const empty = $("#grid-empty");
      if (empty) empty.hidden = false;
      return;
    }

    // episodes: natural order as declared in experiences.js
    grid.innerHTML = data.map(renderCard).join("");

    // counts
    const counts = {
      all: data.length,
      A: data.filter(x => x.author === "A").length,
      B: data.filter(x => x.author === "B").length,
      live: data.filter(x => x.status === "live").length
    };
    $$("[data-count]").forEach(el => {
      const key = el.dataset.count;
      el.textContent = counts[key] ?? 0;
    });

    const filter = document.documentElement.dataset.filter || "all";
    applyFilter(filter);
  }

  /* ───────────────── filters ───────────────── */

  function bindFilters() {
    $$("[data-filter-btn]").forEach(btn => {
      btn.addEventListener("click", () => {
        const f = btn.dataset.filterBtn;
        document.documentElement.dataset.filter = f;
        $$("[data-filter-btn]").forEach(b => b.classList.toggle("is-active", b === btn));
        applyFilter(f);
      });
    });
  }

  /* ───────────────── language toggle ───────────────── */

  const LS_KEY = "parrilla.lang";

  function setLang(lang) {
    const next = lang === "en" ? "en" : "es";
    document.documentElement.lang = next;
    document.documentElement.dataset.lang = next;
    try { localStorage.setItem(LS_KEY, next); } catch (_) { /* file:// or privacy: silent */ }
    // re-render cards so dynamic strings (status, CTA, titles) switch
    renderAll();
    // update toggle UI
    $$(".toggle--lang [data-lang-es], .toggle--lang [data-lang-en]").forEach(s => {
      const isEs = s.hasAttribute("data-lang-es");
      s.classList.toggle("is-active", (isEs && next === "es") || (!isEs && next === "en"));
    });
  }

  function bindLangToggle() {
    const initial = (() => {
      try { return localStorage.getItem(LS_KEY); } catch (_) { return null; }
    })();
    if (initial === "es" || initial === "en") setLang(initial);

    const btn = $('[data-action="toggle-lang"]');
    if (!btn) return;
    btn.addEventListener("click", () => {
      const cur = document.documentElement.dataset.lang || "es";
      setLang(cur === "es" ? "en" : "es");
    });
  }

  /* ───────────────── deep link ?exp=<id> ───────────────── */

  function handleDeepLink() {
    const params = new URLSearchParams(location.search);
    const id = params.get("exp");
    if (!id) return;
    const target = document.getElementById(`exp-${id}`);
    if (!target) return;
    // ensure visible regardless of current filter
    document.documentElement.dataset.filter = "all";
    $$("[data-filter-btn]").forEach(b => b.classList.toggle("is-active", b.dataset.filterBtn === "all"));
    applyFilter("all");

    requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      target.classList.add("is-highlighted");
      setTimeout(() => target.classList.remove("is-highlighted"), 2400);
    });
  }

  /* ───────────────── saldo (stats) ───────────────── */

  function renderSaldo() {
    const list = $("#saldo-list");
    if (!list) return;
    const lang = document.documentElement.dataset.lang || "es";

    const items = [
      {
        es: "capítulos emitidos",       en: "chapters on air",
        value: data.filter(x => x.status === "live" || x.status === "repeat").length
      },
      {
        es: "en producción",             en: "in production",
        value: data.filter(x => x.status === "soon").length
      },
      {
        es: "ch.13 · dev a",             en: "ch.13 · dev a",
        value: data.filter(x => x.author === "A").length
      },
      {
        es: "libreta · dev b",           en: "libreta · dev b",
        value: data.filter(x => x.author === "B").length
      },
      {
        es: "design systems",            en: "design systems",
        value: 2
      },
      {
        es: "build step",                en: "build step",
        value: "0"
      }
    ];

    list.innerHTML = items.map(it => `
      <dt>${esc(it[lang])}</dt>
      <dd>${esc(it.value)}</dd>
    `).join("");
  }

  /* ───────────────── clock ───────────────── */

  function tickClock() {
    const el = $("#js-clock");
    if (!el) return;
    const d = new Date();
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    el.textContent = `${hh}:${mm}`;
  }

  /* ───────────────── init ───────────────── */

  function init() {
    bindLangToggle();
    bindFilters();
    renderAll();
    renderSaldo();
    handleDeepLink();
    tickClock();
    setInterval(tickClock, 30 * 1000);

    // re-render saldo when lang changes: setLang() already re-renders cards,
    // but saldo is independent. Observe data-lang changes.
    new MutationObserver(renderSaldo).observe(
      document.documentElement, { attributes: true, attributeFilter: ["data-lang"] }
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
