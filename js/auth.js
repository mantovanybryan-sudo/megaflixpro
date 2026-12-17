/* ==========================================================================
   MEGA FLIX PRO — Autenticação (sessão + proteção de páginas + menu usuário)
   ========================================================================== */

const MFP_AUTH = {
  KEY: "mfp_session",
  get() {
    try {
      const raw = localStorage.getItem(this.KEY) || sessionStorage.getItem(this.KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  },
  set(user, remember) {
    const data = JSON.stringify(user);
    if (remember) localStorage.setItem(this.KEY, data);
    else sessionStorage.setItem(this.KEY, data);
  },
  clear() {
    localStorage.removeItem(this.KEY);
    sessionStorage.removeItem(this.KEY);
  },
};

/* -------- Ícones locais (auth.js roda antes de app.js) -------- */
const MFP_ICON = {
  logo: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16v12H4z"/><path d="M9 6v12M15 6v12M4 12h16"/></svg>',
  chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
  logout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><path d="M10 17l5-5-5-5M15 12H3"/></svg>',
  compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/></svg>',
  list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/></svg>',
};

function mfpInitials(name) {
  if (!name) return "?";
  return name
    .trim()
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

/* -------- GUARD: protege as páginas do app (roda imediatamente) -------- */
(function guard() {
  const onLogin = /(^|\/)login\.html$/.test(location.pathname);
  if (onLogin) return;
  if (!MFP_AUTH.get()) {
    try {
      sessionStorage.setItem("mfp_redirect", location.pathname + location.search);
    } catch (e) {}
    location.replace("login.html");
  }
})();

/* -------- Menu de usuário no header -------- */
function mfpBuildUserMenu() {
  const actions = document.querySelector(".header__actions");
  const user = MFP_AUTH.get();
  if (!actions || !user) return;

  const wrap = document.createElement("div");
  wrap.className = "user-menu";
  wrap.innerHTML = `
    <button class="user-menu__btn" id="userBtn" aria-haspopup="true" aria-expanded="false">
      <span class="user-menu__avatar">${mfpInitials(user.name)}</span>
      <span class="user-menu__name">${(user.name || "Usuário").split(" ")[0]}</span>
      <span class="user-menu__chev">${MFP_ICON.chevron}</span>
    </button>
    <div class="user-menu__drop" id="userDrop" role="menu">
      <div class="user-menu__head">
        <span class="user-menu__avatar user-menu__avatar--lg">${mfpInitials(user.name)}</span>
        <div class="user-menu__meta">
          <strong>${user.name || "Usuário"}</strong>
          <small>${user.email || ""}</small>
        </div>
      </div>
      <a class="user-menu__item" href="catalogo.html" role="menuitem">${MFP_ICON.compass} Explorar catálogo</a>
      <a class="user-menu__item" href="catalogo.html?genero=A%C3%A7%C3%A3o" role="menuitem">${MFP_ICON.list} Minha lista</a>
      <div class="user-menu__sep"></div>
      <button class="user-menu__item user-menu__item--danger" id="logoutBtn" role="menuitem">${MFP_ICON.logout} Sair</button>
    </div>`;

  actions.insertBefore(wrap, actions.firstChild);

  const btn = wrap.querySelector("#userBtn");
  const toggle = (open) => {
    wrap.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", String(open));
  };
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggle(!wrap.classList.contains("is-open"));
  });
  document.addEventListener("click", (e) => {
    if (!wrap.contains(e.target)) toggle(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") toggle(false);
  });
  wrap.querySelector("#logoutBtn").addEventListener("click", () => {
    MFP_AUTH.clear();
    location.href = "login.html";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const logo = document.getElementById("logoMark") || document.getElementById("loginLogo");
  if (logo && !logo.innerHTML.trim()) logo.innerHTML = MFP_ICON.logo;
  mfpBuildUserMenu();
});
