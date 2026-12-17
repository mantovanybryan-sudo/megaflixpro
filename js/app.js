/* ==========================================================================
   MEGA FLIX PRO — Aplicação
   ========================================================================== */

/* ---------- Ícones (SVG inline, sem emojis) ---------- */
const I = {
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v13.72a1 1 0 0 0 1.53.85l10.7-6.86a1 1 0 0 0 0-1.7L9.53 4.29A1 1 0 0 0 8 5.14Z"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 2.9 6.26L21.5 9.2l-4.75 4.4 1.15 6.9L12 17.9l-5.9 3.6L7.25 13.6 2.5 9.2l6.6-.94Z"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
  chevL: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg>',
  chevR: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg>',
  arrowR: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  film: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="2.5"/><path d="M3 8h18M3 16h18M8 3v18M16 3v18"/></svg>',
  tv: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="7" width="19" height="13" rx="2.5"/><path d="m8 3 4 4 4-4"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6Z"/><path d="m9.5 12 1.8 1.8 3.4-3.6"/></svg>',
  warning: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4 3 20h18Z"/><path d="M12 10v4M12 17h.01"/></svg>',
  list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6Z"/><path d="M10.5 20a1.8 1.8 0 0 0 3 0"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4Z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/></svg>',
  logo: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16v12H4z"/><path d="M9 6v12M15 6v12M4 12h16"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
};

/* ---------- Helpers ---------- */
const $ = (s, ctx = document) => ctx.querySelector(s);
const $$ = (s, ctx = document) => [...ctx.querySelectorAll(s)];
const byId = (id) => CATALOG_BY_ID[id];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function typeLabel(m) {
  return m.tipo === "serie" ? "Série" : "Filme";
}
function metaLine(m) {
  const parts = [String(m.ano), typeLabel(m)];
  if (m.temporadas) parts.push(`${m.temporadas} temporada${m.temporadas > 1 ? "s" : ""}`);
  else if (m.duracao) parts.push(m.duracao);
  return parts;
}
function classifLabel(m) {
  if (!m.classificacao || m.classificacao === "L") return "Livre";
  return m.classificacao + "+";
}
function notaHTML(m, cls = "detail__nota") {
  if (!m.nota) return "";
  return `<span class="${cls}">${I.star}${m.nota.toFixed(1)}</span>`;
}
function duracaoLabel(m) {
  if (m.duracao) return m.duracao;
  if (m.temporadas) return `${m.temporadas} temporada${m.temporadas > 1 ? "s" : ""}`;
  return "—";
}
function initials(name) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

/* ---------- Card ---------- */
function cardHTML(m, opts = {}) {
  const rank = opts.rank ? `<div class="card__rank">${opts.rank}</div>` : "";
  const nota = m.nota
    ? `<div class="card__nota">${I.star}${m.nota.toFixed(1)}</div>`
    : "";
  const tag = `<div class="card__tag"><span class="badge ${m.tipo === "serie" ? "" : "badge--grad"}">${typeLabel(m)}</span></div>`;
  return `
  <a class="card ${opts.rank ? "card--rank" : ""}" href="filme.html?id=${m.id}" data-title="${esc(m.titulo)}">
    <div class="card__media">
      ${rank}
      <img src="${m.poster}" alt="Pôster de ${esc(m.titulo)}" loading="lazy">
      ${tag}
      ${nota}
      <div class="card__play">${I.play}</div>
    </div>
    <div class="card__body">
      <div class="card__title">${esc(m.titulo)}</div>
      <div class="card__sub">${m.ano}<span class="dot"></span>${m.generos[0] || ""}</div>
    </div>
  </a>`;
}

/* ---------- Fileira ---------- */
function railHTML(title, items, id, opts = {}) {
  const cards = items.map((m, i) => cardHTML(m, opts.rank ? { rank: i + 1 } : {})).join("");
  return `
  <section class="section">
    <div class="container">
      <div class="section__head">
        <h2 class="section__title">${esc(title)}</h2>
        <a class="section__link" href="catalogo.html?tipo=${opts.tipo || ""}${opts.genero ? "&genero=" + encodeURIComponent(opts.genero) : ""}">Ver tudo ${I.arrowR}</a>
      </div>
      <div class="rail-wrap" data-rail="${id}">
        <button class="rail__btn rail__btn--prev" aria-label="Anterior">${I.chevL}</button>
        <div class="rail" data-scroll="${id}">${cards}</div>
        <button class="rail__btn rail__btn--next" aria-label="Próximo">${I.chevR}</button>
      </div>
    </div>
  </section>`;
}

function bindRails(scope = document) {
  $$(".rail-wrap", scope).forEach((wrap) => {
    const rail = $(".rail", wrap);
    const step = () => Math.round(rail.clientWidth * 0.8);
    $(".rail__btn--prev", wrap)?.addEventListener("click", () => rail.scrollBy({ left: -step(), behavior: "smooth" }));
    $(".rail__btn--next", wrap)?.addEventListener("click", () => rail.scrollBy({ left: step(), behavior: "smooth" }));
  });
}

/* ---------- Injeta ícones nos placeholders ---------- */
function injectIcons() {
  const map = {
    logoMark: I.logo,
    logoMark2: I.logo,
    searchIcon: I.search,
    icoTv: I.tv,
    icoSearch: I.search,
    menuToggle: I.menu,
    socChat: I.chat,
    socMail: I.mail,
    socBell: I.bell,
    backIcon: I.chevL,
    bigPlay: I.play,
    qIcon: I.search,
  };
  Object.entries(map).forEach(([id, svg]) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = svg;
  });
  const st = document.getElementById("statTotal");
  if (st) st.textContent = CATALOG.length;
}

/* ---------- Header / menu ---------- */
function initHeader() {
  const header = $("#header");
  const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const toggle = $("#menuToggle");
  const mobile = $("#mobileNav");
  toggle?.addEventListener("click", () => {
    const open = mobile.classList.toggle("is-open");
    document.body.classList.toggle("nav-open", open);
    toggle.innerHTML = open ? I.close : I.menu;
  });

  $$("#mobileNav a").forEach((a) =>
    a.addEventListener("click", () => {
      mobile.classList.remove("is-open");
      document.body.classList.remove("nav-open");
      toggle.innerHTML = I.menu;
    })
  );

  /* Busca do header */
  $("#searchForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = $("#searchInput").value.trim();
    location.href = "busca.html" + (q ? "?q=" + encodeURIComponent(q) : "");
  });

  /* Marca link ativo */
  const page = document.body.dataset.page;
  $$(".nav a").forEach((a) => a.classList.toggle("is-active", a.dataset.nav === page));
}

/* ---------- Página: HOME ---------- */
function initHome() {
  const destaques = CATALOG.filter((m) => m.destaque);
  const hero = $("#heroSlides");
  const dots = $("#heroDots");

  hero.innerHTML = destaques
    .map(
      (m, i) => `
    <div class="hero__slide ${i === 0 ? "is-active" : ""}" data-i="${i}">
      <img class="hero__bg" src="${m.backdrop}" alt="">
      <div class="hero__overlay"></div>
      <div class="container"><div class="hero__content">
        <div class="hero__eyebrow">
          <span class="badge badge--grad">Em destaque</span>
          <span class="hero__chip">${classifLabel(m)}</span>
        </div>
        <h1 class="hero__title">${esc(m.titulo)}</h1>
        <div class="hero__meta">
          ${notaHTML(m)}
          ${metaLine(m).map((p) => `<span>${p}</span>`).join('<span class="dot"></span>')}
        </div>
        <p class="hero__sinopse">${esc(m.sinopse)}</p>
        <div class="hero__actions">
          <a class="btn btn--primary" href="assistir.html?id=${m.id}">${I.play} Assistir agora</a>
          <a class="btn btn--ghost" href="filme.html?id=${m.id}">${I.info} Mais informações</a>
        </div>
      </div></div>
    </div>`
    )
    .join("");

  dots.innerHTML = destaques
    .map((_, i) => `<button class="hero__dot ${i === 0 ? "is-active" : ""}" data-i="${i}" aria-label="Slide ${i + 1}"></button>`)
    .join("");

  let cur = 0;
  const slides = $$(".hero__slide");
  const dotEls = $$(".hero__dot");
  const go = (n) => {
    cur = (n + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("is-active", i === cur));
    dotEls.forEach((d, i) => d.classList.toggle("is-active", i === cur));
  };
  dotEls.forEach((d) => d.addEventListener("click", () => go(+d.dataset.i)));

  let timer = setInterval(() => go(cur + 1), 6500);
  $("#hero")?.addEventListener("mouseenter", () => clearInterval(timer));
  $("#hero")?.addEventListener("mouseleave", () => (timer = setInterval(() => go(cur + 1), 6500)));

  /* Fileiras */
  const wrapEl = $("#rows");
  const emAlta = [...CATALOG].sort((a, b) => (b.nota || 0) - (a.nota || 0)).slice(0, 10);
  wrapEl.innerHTML = [
    railHTML("Em Alta no Mega Flix", emAlta, "top", { rank: true }),
    railHTML("Lançamentos", CATALOG.filter((m) => m.ano >= 2025), "lanc", {}),
    railHTML("Filmes", CATALOG.filter((m) => m.tipo === "filme"), "filmes", { tipo: "filme" }),
    railHTML("Séries", CATALOG.filter((m) => m.tipo === "serie"), "series", { tipo: "serie" }),
    railHTML("Ação & Aventura", CATALOG.filter((m) => m.generos.some((g) => /Ação|Aventura/.test(g))), "acao", { genero: "Ação" }),
    railHTML("Ficção & Mistério", CATALOG.filter((m) => m.generos.some((g) => /Ficção|Mistério/.test(g))), "fic", { genero: "Ficção Científica" }),
  ].join("");

  /* Chips de gênero */
  $("#genreChips").innerHTML = GENEROS.map(
    (g) => `<a class="chip" href="catalogo.html?genero=${encodeURIComponent(g)}">${esc(g)}</a>`
  ).join("");

  bindRails();
}

/* ---------- Página: CATÁLOGO / BUSCA ---------- */
function initList() {
  const params = new URLSearchParams(location.search);
  const isSearch = document.body.dataset.page === "busca";
  const state = {
    q: params.get("q") || "",
    tipo: params.get("tipo") || "",
    genero: params.get("genero") || "",
    ord: params.get("ord") || "relevancia",
  };

  /* Preenche controles */
  $("#filterTipos").innerHTML = [
    ["", "Todos"],
    ["filme", "Filmes"],
    ["serie", "Séries"],
  ]
    .map(([v, l]) => `<button class="chip ${state.tipo === v ? "is-active" : ""}" data-tipo="${v}">${l}</button>`)
    .join("");

  $("#filterGeneros").innerHTML =
    `<button class="chip ${!state.genero ? "is-active" : ""}" data-genero="">Todos</button>` +
    GENEROS.map(
      (g) => `<button class="chip ${state.genero === g ? "is-active" : ""}" data-genero="${esc(g)}">${esc(g)}</button>`
    ).join("");

  if (isSearch) {
    $("#qInput").value = state.q;
  }

  function render() {
    let list = CATALOG.slice();
    if (state.tipo) list = list.filter((m) => m.tipo === state.tipo);
    if (state.genero) list = list.filter((m) => m.generos.includes(state.genero));
    if (state.q) {
      const q = state.q.toLowerCase();
      list = list.filter(
        (m) =>
          m.titulo.toLowerCase().includes(q) ||
          m.generos.join(" ").toLowerCase().includes(q) ||
          m.elenco.join(" ").toLowerCase().includes(q) ||
          m.sinopse.toLowerCase().includes(q)
      );
    }
    if (state.ord === "nota") list.sort((a, b) => (b.nota || 0) - (a.nota || 0));
    else if (state.ord === "ano") list.sort((a, b) => b.ano - a.ano);
    else if (state.ord === "az") list.sort((a, b) => a.titulo.localeCompare(b.titulo, "pt-BR"));

    $("#count").innerHTML = `<b>${list.length}</b> ${list.length === 1 ? "título encontrado" : "títulos encontrados"}${
      state.q ? ` para “${esc(state.q)}”` : ""
    }`;

    $("#grid").innerHTML = list.length
      ? list.map((m) => cardHTML(m)).join("")
      : `<div class="empty" style="grid-column:1/-1">${I.search}<h3>Nada por aqui</h3><p>Tente outro termo ou remova os filtros.</p></div>`;
  }

  $("#filterTipos").addEventListener("click", (e) => {
    const b = e.target.closest("[data-tipo]");
    if (!b) return;
    state.tipo = b.dataset.tipo;
    $$("#filterTipos .chip").forEach((c) => c.classList.toggle("is-active", c === b));
    render();
  });
  $("#filterGeneros").addEventListener("click", (e) => {
    const b = e.target.closest("[data-genero]");
    if (!b) return;
    state.genero = b.dataset.genero;
    $$("#filterGeneros .chip").forEach((c) => c.classList.toggle("is-active", c === b));
    render();
  });
  $("#ordSelect").addEventListener("change", (e) => {
    state.ord = e.target.value;
    render();
  });
  $("#qForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    state.q = $("#qInput").value.trim();
    render();
  });

  render();
}

/* ---------- Página: DETALHE ---------- */
function initDetail() {
  const id = new URLSearchParams(location.search).get("id");
  const m = byId(id) || CATALOG[0];
  document.title = `${m.titulo} — MEGA FLIX PRO`;

  $("#detailHero").innerHTML = `
    <img class="detail-hero__bg" src="${m.backdrop}" alt="">
    <div class="detail-hero__scrim"></div>
    <div class="container">
      <div class="detail">
        <div class="detail__poster"><img src="${m.poster}" alt="Pôster de ${esc(m.titulo)}"></div>
        <div class="detail__info">
          <div class="hero__eyebrow">
            <span class="badge ${m.tipo === "serie" ? "" : "badge--grad"}">${typeLabel(m)}</span>
            ${m.generos.map((g) => `<span class="hero__chip">${esc(g)}</span>`).join("")}
          </div>
          <h1 class="detail__title">${esc(m.titulo)}</h1>
          <div class="detail__meta">
            ${m.nota ? `<span class="detail__nota">${I.star}${m.nota.toFixed(1)} <small style="color:var(--muted-2);font-weight:500">/10</small></span>` : ""}
            ${metaLine(m).map((p) => `<span>${p}</span>`).join('<span class="dot"></span>')}
            <span class="dot"></span>
            <span>${classifLabel(m)}</span>
          </div>
          <p class="detail__sinopse">${esc(m.sinopse)}</p>
          <div class="detail__actions">
            <a class="btn btn--primary" href="assistir.html?id=${m.id}">${I.play} Assistir agora</a>
            <button class="btn btn--ghost" id="addListBtn">${I.plus} Minha Lista</button>
            <button class="btn btn--ghost" id="shareBtn">${I.arrowR} Compartilhar</button>
          </div>
        </div>
      </div>
    </div>`;

  $("#detailBody").innerHTML = `
    <div class="container">
      <div class="info-grid">
        <div>
          <h3 class="block-title">Elenco principal</h3>
          <div class="cast">
            ${m.elenco
              .map((n) => `<div class="cast__item"><span class="cast__avatar">${initials(n)}</span>${esc(n)}</div>`)
              .join("")}
          </div>
          <h3 class="block-title" style="margin-top:2.2rem">Sobre o título</h3>
          <p style="color:var(--muted)">${esc(m.sinopse)} Nesta página você encontra sinopse, avaliação e detalhes técnicos. O player oferece opções de áudio e seleção de servidor.</p>
        </div>
        <aside class="specs">
          <div class="specs__row"><span>Título</span><span>${esc(m.titulo)}</span></div>
          <div class="specs__row"><span>Tipo</span><span>${typeLabel(m)}</span></div>
          <div class="specs__row"><span>Ano</span><span>${m.ano}</span></div>
          <div class="specs__row"><span>Duração</span><span>${duracaoLabel(m)}</span></div>
          <div class="specs__row"><span>Avaliação</span><span>${m.nota ? m.nota.toFixed(1) + " / 10" : "—"}</span></div>
          <div class="specs__row"><span>Gêneros</span><span>${m.generos.join(", ")}</span></div>
          <div class="specs__row"><span>Áudio</span><span>Dublado · Legendado</span></div>
          <div class="specs__row"><span>Qualidade</span><span>Full HD · 4K</span></div>
        </aside>
      </div>
    </div>`;

  /* Relacionados */
  const rel = CATALOG.filter((x) => x.id !== m.id && x.generos.some((g) => m.generos.includes(g))).slice(0, 12);
  $("#related").innerHTML = railHTML("Você também pode gostar", rel.length ? rel : CATALOG.filter((x) => x.id !== m.id), "rel");
  bindRails($("#related"));

  $("#addListBtn").addEventListener("click", (e) => {
    e.currentTarget.classList.toggle("btn--primary");
    e.currentTarget.classList.toggle("btn--ghost");
    e.currentTarget.innerHTML = e.currentTarget.classList.contains("btn--primary") ? I.plus + " Na sua lista" : I.plus + " Minha Lista";
  });
  $("#shareBtn").addEventListener("click", async () => {
    const url = location.href;
    try {
      if (navigator.share) await navigator.share({ title: m.titulo, url });
      else {
        await navigator.clipboard.writeText(url);
        $("#shareBtn").innerHTML = I.shield + " Link copiado!";
        setTimeout(() => ($("#shareBtn").innerHTML = I.arrowR + " Compartilhar"), 1800);
      }
    } catch {}
  });
}

/* ---------- Página: PLAYER ---------- */
function initPlayer() {
  const id = new URLSearchParams(location.search).get("id");
  const m = byId(id) || CATALOG[0];
  document.title = `Assistir ${m.titulo} — MEGA FLIX PRO`;

  $("#watchTitle").innerHTML = `
    <h1>${esc(m.titulo)} <span style="color:var(--muted);font-weight:500">(${m.ano})</span></h1>
    <div class="detail__meta">
      ${notaHTML(m)}
      ${metaLine(m).map((p) => `<span>${p}</span>`).join('<span class="dot"></span>')}
      <span class="dot"></span><span>${m.generos.join(" · ")}</span>
    </div>`;
  $("#watchDesc").textContent = m.sinopse;
  $("#watchPoster").src = m.poster;
  $("#watchPoster").alt = `Pôster de ${m.titulo}`;

  const video = $("#video");
  const overlay = $("#playerOverlay");
  const notice = $("#playerNotice");

  notice.innerHTML = I.warning + "<span>Selecione o áudio, o servidor e a qualidade desejados. Toque em reproduzir para iniciar.</span>";

  const startPlay = () => {
    overlay.classList.add("is-hidden");
    video.play().catch(() => {});
  };
  overlay.addEventListener("click", startPlay);
  video.addEventListener("pause", () => overlay.classList.remove("is-hidden"));
  video.addEventListener("ended", () => overlay.classList.remove("is-hidden"));
  video.addEventListener("play", () => {
    overlay.classList.add("is-hidden");
    notice.style.opacity = "0.55";
  });

  /* Áudio (dublado/legendado) */
  $$("#audioSeg button").forEach((b) =>
    b.addEventListener("click", () => {
      $$("#audioSeg button").forEach((x) => x.classList.remove("is-active"));
      b.classList.add("is-active");
      flashNotice(`Áudio alterado para <b>${b.textContent}</b>.`);
    })
  );

  /* Servidores */
  $$("#serverSeg button").forEach((b) =>
    b.addEventListener("click", () => {
      $$("#serverSeg button").forEach((x) => x.classList.remove("is-active"));
      b.classList.add("is-active");
      flashNotice(`Conectando ao servidor <b>${b.textContent}</b>...`);
    })
  );

  $("#qualitySeg") &&
    $$("#qualitySeg button").forEach((b) =>
      b.addEventListener("click", () => {
        $$("#qualitySeg button").forEach((x) => x.classList.remove("is-active"));
        b.classList.add("is-active");
        flashNotice(`Qualidade ajustada para <b>${b.textContent}</b>.`);
      })
    );

  function flashNotice(html) {
    notice.style.opacity = "1";
    notice.innerHTML = I.warning + `<span>${html}</span>`;
    clearTimeout(notice._t);
    notice._t = setTimeout(() => (notice.style.opacity = "0.55"), 2600);
  }

  /* Relacionados */
  const rel = CATALOG.filter((x) => x.id !== m.id).slice(0, 12);
  $("#watchRelated").innerHTML = railHTML(`Mais como ${m.titulo}`, rel, "wrel");
  bindRails($("#watchRelated"));
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  injectIcons();
  initHeader();
  const page = document.body.dataset.page;
  if (page === "home") initHome();
  else if (page === "catalogo" || page === "busca") initList();
  else if (page === "filme") initDetail();
  else if (page === "assistir") initPlayer();
});
