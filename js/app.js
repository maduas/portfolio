/* =====================================================================
 *  Portfolio Admin Center — lógica da interface
 *  Conteúdo: js/data.js · Textos da interface: js/i18n.js
 * ===================================================================== */
(() => {
  const D = PORTFOLIO;
  const LANGS = Object.keys(I18N);
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Idioma ---------- */
  let lang = detectLang();
  let L = I18N[lang];
  function detectLang() {
    const q = new URLSearchParams(location.search).get("lang");
    if (LANGS.includes(q)) return q;
    const saved = localStorage.getItem("lang");
    if (LANGS.includes(saved)) return saved;
    const nav = (navigator.language || "pt").slice(0, 2).toLowerCase();
    return LANGS.includes(nav) ? nav : "pt";
  }
  // Texto do data.js: string simples ou { pt, en, es }
  const tr = v => (v && typeof v === "object" && !Array.isArray(v) && ("pt" in v || "en" in v || "es" in v)) ? (v[lang] ?? v.pt) : v;
  const fmtDate = ym => {
    if (!ym) return L.present;
    const [y, m] = String(ym).split("-");
    return m ? L.dateFmt(L.months[+m - 1], y) : y;
  };
  const period = x => `${fmtDate(x.inicio)} – ${fmtDate(x.fim)}`;

  /* ---------- Ícones ---------- */
  const P = {
    home: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
    badge: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
    cap: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5M22 9v6"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    pin: '<path d="M12 21s-7-6.3-7-12a7 7 0 0 1 14 0c0 5.7-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    building: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3"/>',
    cloud: '<path d="M7 18a5 5 0 0 1-.6-10A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l2 2M15 8l2 2"/>',
    grid: '<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/>',
    laptop: '<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M13 15h4"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    tick: '<path d="m5 12 5 5 9-10"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    print: '<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    github: '<path d="M9 19c-4 1.5-4-2-6-2.5m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.8 2.3 5.8 2.6 5.8 2.6a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.4 9c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2v3.5"/>',
    lang: '<path d="M4 5h8M8 3v2M5 11c2-1 4-3.5 5-6M6 7c1 2 3 4 5 4"/><path d="m12 21 4-9 4 9M13.5 18h5"/>'
  };
  const ic = (n, cls = "") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ""}</svg>`;

  /* ---------- Rotas ---------- */
  const ROUTES = [
    { id: "home", icon: "home", color: "#0f6cbd" },
    { id: "sobre", icon: "user", color: "#8764b8" },
    { id: "experiencia", icon: "briefcase", color: "#c43e1c", count: () => D.experiencias.length },
    { id: "certificacoes", icon: "badge", color: "#5c2e91", count: () => D.certificacoes.length },
    { id: "habilidades", icon: "spark", color: "#107c10" },
    { id: "formacao", icon: "cap", color: "#038387" },
    { id: "recomendacoes", icon: "chat", color: "#d83b01", count: () => D.recomendacoes.length || null },
    { id: "contato", icon: "mail", color: "#0078d4", sep: true }
  ];
  const label = id => L.nav[id];

  const initials = n => n.split(/\s+/).filter(Boolean).map(w => w[0]).filter((_, i, a) => i === 0 || i === a.length - 1).join("").toUpperCase();
  const avatarHTML = () => D.perfil.foto
    ? `<span class="avatar" style="background-image:url('${esc(D.perfil.foto)}')" role="img" aria-label="${esc(D.perfil.nome)}"></span>`
    : `<span class="avatar">${esc(D.perfil.iniciais)}</span>`;

  /* ---------- Textos estáticos do index.html ---------- */
  function applyStatic() {
    document.documentElement.lang = L._html;
    $$("[data-i18n]").forEach(el => (el.textContent = L[el.dataset.i18n]));
    $$("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", L[el.dataset.i18nAria]));
    $$("[data-i18n-ph]").forEach(el => el.setAttribute("placeholder", L[el.dataset.i18nPh]));
    $("#langShort").textContent = L._short;
    $("#langPanel").innerHTML = LANGS.map(k => `
      <button role="menuitemradio" aria-checked="${k === lang}" data-lang="${k}" lang="${I18N[k]._html}">
        <span class="code">${I18N[k]._short}</span>${I18N[k]._name}${ic("tick", "tick")}
      </button>`).join("");
  }

  /* ---------- Chrome (nav, waffle, perfil) ---------- */
  function buildChrome() {
    $("#navList").innerHTML = ROUTES.map(r => {
      const c = r.count && r.count();
      return `${r.sep ? '<li class="nav-sep" role="separator"></li>' : ""}
        <li><a href="#${r.id}" data-route="${r.id}" title="${label(r.id)}" class="${r.id === current ? "active" : ""}">${ic(r.icon)}<span class="label">${label(r.id)}</span>${c ? `<span class="count">${c}</span>` : ""}</a></li>`;
    }).join("");

    $("#appGrid").innerHTML = ROUTES.map(r =>
      `<a href="#${r.id}"><span class="app-ic" style="background:${r.color}">${ic(r.icon)}</span>${label(r.id)}</a>`).join("");

    const av = $("#avatarBtn");
    if (D.perfil.foto) av.style.backgroundImage = `url('${D.perfil.foto}')`;
    else av.textContent = D.perfil.iniciais;

    $("#profileCard").innerHTML = `
      <div class="pc-head">${avatarHTML()}<div><h3>${esc(D.perfil.nome)}</h3><p>${esc(tr(D.perfil.cargo))}</p><p>${esc(tr(D.perfil.local))}</p></div></div>
      <div class="pc-links">
        <a href="${esc(D.perfil.linkedin)}" target="_blank" rel="noopener">${ic("link")}${L.linkedinProfile}</a>
        <button data-copy="${esc(D.perfil.email)}">${ic("copy")}${L.copyEmail}</button>
        ${D.perfil.github ? `<a href="${esc(D.perfil.github)}" target="_blank" rel="noopener">${ic("github")}GitHub</a>` : ""}
        <a href="#contato">${ic("mail")}${L.getInTouch}</a>
      </div>`;
    $("#year").textContent = new Date().getFullYear();
  }

  /* ---------- Views ---------- */
  const head = (title, sub) => `<h1 class="page-title">${title}</h1>${sub ? `<p class="page-sub">${sub}</p>` : ""}`;
  const greeting = () => { const h = new Date().getHours(); return L.greet[h < 12 ? 0 : h < 18 ? 1 : 2]; };
  const areaCards = () => D.areas.map(a => `<div class="card hover area reveal"><div class="ic" style="background:${a.cor}">${ic(a.icone)}</div><h3>${esc(tr(a.titulo))}</h3><p>${esc(tr(a.desc))}</p></div>`).join("");
  const lvlClass = n => n.toLowerCase();

  const views = {
    home() {
      const p = D.perfil;
      return `
      ${head(`${greeting()}, ${L.visitor} 👋`, L.homeSub)}
      <div class="card hero reveal">
        ${avatarHTML()}
        <div>
          <h2>${esc(p.nome)}</h2>
          <div class="role">${esc(tr(p.cargo))}</div>
          <div class="meta">
            <span>${ic("pin")}${esc(tr(p.local))}</span>
            <span>${ic("briefcase")}${esc(D.experiencias[0].empresa)}</span>
            <span>${ic("lang")}PT · EN · ES</span>
          </div>
          <div class="hero-actions">
            <a class="btn primary" href="#contato">${ic("mail")}${L.contact}</a>
            <a class="btn" href="${esc(p.linkedin)}" target="_blank" rel="noopener">${ic("link")}LinkedIn</a>
            <a class="btn" href="#certificacoes">${ic("badge")}${L.nav.certificacoes}</a>
          </div>
        </div>
      </div>

      <div class="grid g-4" style="margin-top:16px">
        ${D.metricas.map(m => `
          <div class="card hover metric reveal">
            <div class="ic">${ic(m.icone)}</div>
            <div><div class="num" data-count="${m.valor}" data-suffix="${esc(m.sufixo)}">0</div><div class="lbl">${esc(tr(m.rotulo))}</div></div>
          </div>`).join("")}
      </div>

      <div class="grid g-3" style="margin-top:16px">
        <div class="card reveal">
          <div class="card-head"><h3>${L.serviceHealth}</h3><span class="status-ok"><i></i>${L.allHealthy}</span></div>
          <ul class="health">
            ${D.areas.map(a => `<li><span class="svc-ic" style="background:${a.cor}">${ic(a.icone)}</span>${esc(tr(a.titulo))}<span class="state">${ic("check")}${L.operational}</span></li>`).join("")}
          </ul>
        </div>
        <div class="card reveal">
          <div class="card-head"><h3>${L.nav.certificacoes}</h3><a class="card-more" href="#certificacoes">${L.seeAll} ${ic("arrow")}</a></div>
          <div class="mini-certs">
            ${D.certificacoes.map((c, i) => `<div class="badge-hex" style="background:${c.cor}" data-cert="${i}" title="${esc(c.codigo)} · ${esc(c.nome)}" tabindex="0" role="button"><span>${esc(c.codigo)}</span></div>`).join("")}
          </div>
          <div class="bar" style="margin-top:18px">
            <div class="bar-top"><span>${L.trackExpert}</span><span>${L.completed}</span></div>
            <div class="bar-track"><div class="bar-fill" data-w="100"></div></div>
          </div>
          <div class="bar">
            <div class="bar-top"><span>${L.nextGoal}</span><span>${L.inProgress}</span></div>
            <div class="bar-track"><div class="bar-fill" data-w="35"></div></div>
          </div>
        </div>
        <div class="card reveal">
          <div class="card-head"><h3>${L.recentActivity}</h3><a class="card-more" href="#experiencia">${L.history} ${ic("arrow")}</a></div>
          <ul class="activity">
            ${D.experiencias.slice(0, 4).map(x => `<li><b>${esc(tr(x.cargo))}</b><small>${esc(x.empresa)} · ${period(x)}</small></li>`).join("")}
          </ul>
        </div>
      </div>

      <h2 class="sec">${L.areas}</h2>
      <div class="grid g-auto">${areaCards()}</div>`;
    },

    sobre() {
      const p = D.perfil;
      const dd = (k, v) => `<div><dt style="color:var(--text-2)">${k}</dt><dd>${v}</dd></div>`;
      return `${head(L.aboutTitle, esc(tr(p.subtitulo)))}
      <div class="grid g-3">
        <div class="card span-2 reveal">
          <div class="card-head"><h3>${ic("user")}${L.summary}</h3></div>
          ${tr(p.resumo).map(t => `<p style="margin-bottom:12px;color:var(--text-2)">${esc(t)}</p>`).join("")}
          <div class="chips">${p.palavrasChave.map(t => `<span class="chip">${esc(tr(t))}</span>`).join("")}</div>
        </div>
        <div class="card reveal">
          <div class="card-head"><h3>${L.properties}</h3></div>
          <dl style="display:grid;gap:10px;font-size:13px">
            ${dd(L.currentRole, esc(tr(D.experiencias[0].cargo)))}
            ${dd(L.organization, esc(D.experiencias[0].empresa))}
            ${dd(L.location, esc(tr(p.local)))}
            ${dd(L.languages, p.idiomas.map(i => esc(tr(i))).join("<br>"))}
            ${dd(L.status, `<span class="status-ok"><i></i>${L.openToWork}</span>`)}
          </dl>
        </div>
      </div>
      <h2 class="sec">${L.whatIDo}</h2>
      <div class="grid g-auto">${areaCards()}</div>`;
    },

    experiencia() {
      const color = n => ["#0f6cbd", "#c43e1c", "#107c10", "#5c2e91", "#038387"][n % 5];
      return `${head(L.nav.experiencia, L.xpSub)}
      <div class="cmdbar">
        <button class="cmd" id="expandAll">${ic("expand")}<span>${L.expandAll}</span></button>
        <button class="cmd" onclick="window.print()">${ic("print")}${L.print}</button>
        <span class="spacer"></span>
        <input class="filter-input" id="xpFilter" type="search" placeholder="${L.xpFilter}" />
      </div>
      <div class="card xp-list reveal">
        ${D.experiencias.map((x, i) => {
          const tags = x.tags.map(tr), itens = tr(x.itens), cargo = tr(x.cargo);
          return `
          <div class="xp ${i === 0 ? "open" : ""}" data-text="${esc((cargo + " " + x.empresa + " " + tags.join(" ") + " " + itens.join(" ")).toLowerCase())}">
            <button class="xp-row" aria-expanded="${i === 0}">
              <span class="co-ic" style="background:${color(i)}">${esc(initials(x.empresa))}</span>
              <span class="t">${esc(cargo)}<small>${esc(x.empresa)} · ${period(x)}</small></span>
              <span class="c">${esc(x.empresa)}</span>
              <span class="d">${!x.fim ? `<span class="status-ok"><i></i>${L.current}</span> · ` : ""}${period(x)}</span>
              ${ic("chev", "chev")}
            </button>
            <div class="xp-body"><div><div class="xp-inner">
              <ul>${itens.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
              <div class="chips">${tags.map(t => `<span class="chip">${esc(t)}</span>`).join("")}</div>
            </div></div></div>
          </div>`;
        }).join("")}
      </div>`;
    },

    certificacoes() {
      const niveis = [...new Set(D.certificacoes.map(c => c.nivel))];
      return `${head(L.nav.certificacoes, L.certSub)}
      <div class="pivots" role="tablist">
        <button class="pivot active" data-level="*" role="tab">${L.all}</button>
        ${niveis.map(n => `<button class="pivot" data-level="${esc(n)}" role="tab">${esc(n)}</button>`).join("")}
      </div>
      <div class="grid g-auto" id="certGrid">
        ${D.certificacoes.map((c, i) => `
          <div class="card hover cert reveal" data-cert="${i}" data-level="${esc(c.nivel)}" tabindex="0" role="button">
            <div class="badge-hex" style="background:${c.cor}"><span>${esc(c.codigo)}</span></div>
            <div>
              <div class="code">${esc(c.emissor)} · ${esc(c.codigo)}</div>
              <h3>${esc(tr(c.nome))}</h3>
              <p>${esc(tr(c.desc))}</p>
              <span class="tag ${lvlClass(c.nivel)}">${esc(c.nivel)}</span>
            </div>
          </div>`).join("")}
      </div>`;
    },

    habilidades() {
      return `${head(L.nav.habilidades, L.skillsSub)}
      <div class="grid g-3">
        <div class="card reveal">
          <div class="card-head"><h3>${L.proficiency}</h3></div>
          ${D.proficiencia.map(s => `<div class="bar"><div class="bar-top"><span>${esc(tr(s.nome))}</span><span>${s.nivel}%</span></div><div class="bar-track"><div class="bar-fill" data-w="${s.nivel}"></div></div></div>`).join("")}
        </div>
        <div class="card span-2 reveal">
          <div class="cmdbar"><h3 style="font-size:16px;font-weight:600">${L.technologies}</h3><span class="spacer"></span><input class="filter-input" id="skillFilter" type="search" placeholder="${L.skillFilter}" /></div>
          ${D.habilidades.map(g => `<div style="margin-bottom:16px"><div style="font-weight:600;font-size:13px;color:var(--text-2)">${esc(tr(g.grupo))}</div><div class="chips">${g.itens.map(t => `<span class="chip skill">${esc(tr(t))}</span>`).join("")}</div></div>`).join("")}
        </div>
      </div>
      <h2 class="sec">${L.languages}</h2>
      <div class="grid g-3">${D.perfil.idiomas.map(l => `<div class="card hover reveal metric"><div class="ic">${ic("lang")}</div><div>${esc(tr(l))}</div></div>`).join("")}</div>`;
    },

    formacao() {
      return `${head(L.eduTitle, L.eduSub)}
      <div class="grid g-auto">
        ${D.formacao.map(f => {
          const done = f.status === "concluido";
          return `
          <div class="card hover reveal">
            <div class="metric" style="align-items:flex-start">
              <div class="ic">${ic("cap")}</div>
              <div>
                <h3>${esc(tr(f.curso))}</h3>
                ${tr(f.instituicao) ? `<div style="color:var(--text-2);font-size:13px">${esc(tr(f.instituicao))}</div>` : ""}
                <div style="color:var(--text-3);font-size:12px;margin-top:4px">${esc(tr(f.periodo))}</div>
                <span class="tag ${done ? "fundamentals" : ""}">${done ? L.eduDone : L.eduProgress}</span>
              </div>
            </div>
          </div>`;
        }).join("")}
      </div>`;
    },

    recomendacoes() {
      const recUrl = `${esc(D.perfil.linkedin)}details/recommendations/`;
      if (!D.recomendacoes.length) {
        return `${head(L.nav.recomendacoes, L.recSub)}
        <div class="card empty-state reveal">
          <div class="big">${ic("chat")}</div>
          <h3 style="justify-content:center">${L.recEmptyTitle}</h3>
          <p>${L.recEmpty}</p>
          <a class="btn primary" href="${recUrl}" target="_blank" rel="noopener">${ic("external")}${L.seeOnLinkedIn}</a>
        </div>`;
      }
      return `${head(L.nav.recomendacoes, L.recSub)}
      <div class="grid g-2">
        ${D.recomendacoes.map(r => `
          <div class="card hover rec reveal">
            <span class="quote">“</span>
            <div class="who"><span class="avatar">${esc(initials(r.nome))}</span><div><b>${r.linkedin ? `<a href="${esc(r.linkedin)}" target="_blank" rel="noopener">${esc(r.nome)}</a>` : esc(r.nome)}</b><small>${esc(tr(r.cargo))}</small></div></div>
            <p>${esc(tr(r.texto))}</p>
            <small style="color:var(--text-3)">${esc(tr(r.relacao) || "")}${r.data ? " · " + fmtDate(r.data) : ""}</small>
          </div>`).join("")}
      </div>
      <p style="margin-top:16px"><a href="${recUrl}" target="_blank" rel="noopener">${L.seeAllLinkedIn} ${ic("external")}</a></p>`;
    },

    contato() {
      const p = D.perfil;
      return `${head(L.nav.contato, L.contactSub)}
      <div class="grid g-3">
        <div class="card hover reveal">
          <div class="metric"><div class="ic">${ic("mail")}</div><div><div class="lbl">${L.email}</div><b style="word-break:break-all">${esc(p.email)}</b></div></div>
          <div class="hero-actions"><a class="btn primary" href="mailto:${esc(p.email)}">${ic("mail")}${L.sendEmail}</a><button class="btn" data-copy="${esc(p.email)}">${ic("copy")}${L.copy}</button></div>
        </div>
        <div class="card hover reveal">
          <div class="metric"><div class="ic">${ic("link")}</div><div><div class="lbl">LinkedIn</div><b>/in/mariaeasantos</b></div></div>
          <div class="hero-actions"><a class="btn primary" href="${esc(p.linkedin)}" target="_blank" rel="noopener">${ic("external")}${L.openProfile}</a></div>
        </div>
        <div class="card hover reveal">
          <div class="metric"><div class="ic">${ic("pin")}</div><div><div class="lbl">${L.location}</div><b>${esc(tr(p.local))}</b></div></div>
          <div class="hero-actions"><span class="status-ok"><i></i>${L.availability}</span></div>
        </div>
      </div>
      <div class="card reveal" style="margin-top:16px">
        <div class="card-head"><h3>${ic("chat")}${L.quickMsg}</h3></div>
        <form id="contactForm" class="grid g-2">
          <input class="filter-input" name="nome" placeholder="${L.yourName}" required />
          <input class="filter-input" name="assunto" placeholder="${L.subject}" required />
          <textarea class="filter-input span-2" name="msg" rows="4" placeholder="${L.message}" style="padding:8px 10px;resize:vertical" required></textarea>
          <div><button class="btn primary" type="submit">${ic("arrow")}${L.openInEmail}</button></div>
        </form>
      </div>`;
    }
  };

  /* ---------- Router ---------- */
  let current = null;
  function route(force = false) {
    const id = (location.hash.slice(1) || "home").split("?")[0];
    const r = ROUTES.find(x => x.id === id) || ROUTES[0];
    if (current === r.id && !force) return;
    const view = $("#view");
    const render = () => {
      current = r.id;
      view.className = "view";
      view.innerHTML = views[r.id]();
      $("#breadcrumb").innerHTML = r.id === "home" ? "" : `<a href="#home">${label("home")}</a> › <span>${label(r.id)}</span>`;
      $$("#navList a").forEach(a => a.classList.toggle("active", a.dataset.route === r.id));
      document.title = `${label(r.id)} · ${D.perfil.nomeCurto} · Modern Work & Security`;
      document.body.classList.remove("nav-open");
      if (!force) window.scrollTo(0, 0);
      afterRender();
    };
    if (current) { view.classList.add("leaving"); setTimeout(render, 140); } else render();
  }

  /* ---------- Pós-render ---------- */
  function afterRender() {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      el.classList.add("in");
      $$("[data-count]", el).forEach(countUp);
      $$(".bar-fill", el).forEach(b => (b.style.width = b.dataset.w + "%"));
      io.unobserve(el);
    }), { threshold: 0.12 });
    $$(".reveal").forEach((el, i) => { el.style.transitionDelay = Math.min(i * 50, 400) + "ms"; io.observe(el); });

    $$(".xp-row").forEach(b => b.addEventListener("click", () => {
      const xp = b.parentElement; xp.classList.toggle("open");
      b.setAttribute("aria-expanded", xp.classList.contains("open"));
    }));
    $("#expandAll")?.addEventListener("click", e => {
      const all = $$(".xp"); const open = !all.every(x => x.classList.contains("open"));
      all.forEach(x => x.classList.toggle("open", open));
      $("span", e.currentTarget).textContent = open ? L.collapseAll : L.expandAll;
    });
    $("#xpFilter")?.addEventListener("input", e => {
      const q = e.target.value.toLowerCase().trim();
      $$(".xp").forEach(x => { const m = !q || x.dataset.text.includes(q); x.style.display = m ? "" : "none"; if (q && m) x.classList.add("open"); });
    });

    $$(".pivot").forEach(p => p.addEventListener("click", () => {
      $$(".pivot").forEach(x => x.classList.remove("active")); p.classList.add("active");
      const lv = p.dataset.level;
      $$("#certGrid .cert").forEach(c => {
        const show = lv === "*" || c.dataset.level === lv;
        c.style.display = show ? "" : "none";
        if (show) { c.classList.remove("in"); requestAnimationFrame(() => requestAnimationFrame(() => c.classList.add("in"))); }
      });
    }));
    $$("[data-cert]").forEach(el => {
      const open = () => openCert(+el.dataset.cert);
      el.addEventListener("click", open);
      el.addEventListener("keydown", e => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), open()));
    });

    $("#skillFilter")?.addEventListener("input", e => {
      const q = e.target.value.toLowerCase().trim();
      $$(".chip.skill").forEach(c => c.classList.toggle("hl", !!q && c.textContent.toLowerCase().includes(q)));
    });

    $("#contactForm")?.addEventListener("submit", e => {
      e.preventDefault();
      const f = new FormData(e.target);
      const body = `${f.get("msg")}\n\n— ${f.get("nome")}`;
      location.href = `mailto:${D.perfil.email}?subject=${encodeURIComponent(f.get("assunto"))}&body=${encodeURIComponent(body)}`;
      toast(L.openingEmail);
    });
  }

  function countUp(el) {
    const end = +el.dataset.count, suf = el.dataset.suffix || "", dur = 1200, t0 = performance.now();
    const step = t => {
      const k = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(end * e) + suf;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- Painel lateral ---------- */
  let lastFocus = null, panelKind = null;
  function openPanel(html, kind) {
    if (!$("#panel").classList.contains("open")) lastFocus = document.activeElement;
    panelKind = kind;
    $("#panelBody").innerHTML = html;
    $("#overlay").hidden = false;
    $("#panel").classList.add("open");
    $("#panel").setAttribute("aria-hidden", "false");
    $("#panelClose").focus();
  }
  function closePanel() {
    if (!$("#panel").classList.contains("open")) return;
    $("#panel").classList.remove("open");
    $("#panel").setAttribute("aria-hidden", "true");
    $("#overlay").hidden = true;
    panelKind = null;
    lastFocus?.focus?.();
  }
  function openCert(i) {
    const c = D.certificacoes[i];
    openPanel(`
      <div class="badge-hex" style="background:${c.cor}"><span>${esc(c.codigo)}</span></div>
      <h2>${esc(tr(c.nome))}</h2>
      <span class="tag ${lvlClass(c.nivel)}">${esc(c.nivel)}</span>
      <dl>
        <dt>${L.code}</dt><dd>${esc(c.codigo)}</dd>
        <dt>${L.issuer}</dt><dd>${esc(c.emissor)}</dd>
        ${c.data ? `<dt>${L.issued}</dt><dd>${fmtDate(c.data)}</dd>` : ""}
        <dt>${L.status}</dt><dd><span class="status-ok"><i></i>${L.active}</span></dd>
        <dt>${L.scope}</dt><dd>${esc(tr(c.desc))}</dd>
      </dl>
      <div class="hero-actions">
        ${c.link ? `<a class="btn primary" href="${esc(c.link)}" target="_blank" rel="noopener">${ic("external")}${L.verify}</a>` : ""}
        <a class="btn" href="${esc(D.perfil.linkedin)}details/certifications/" target="_blank" rel="noopener">${ic("link")}${L.seeOnLinkedIn}</a>
      </div>`, { cert: i });
  }
  function openMessages() {
    const x = D.experiencias[0];
    openPanel(`
      <h2>${L.messages}</h2>
      <p style="color:var(--text-2);margin-bottom:16px">${L.msgSub}</p>
      <ul class="activity">
        <li><b>${L.newRole}: ${esc(tr(x.cargo))}</b><small>${esc(x.empresa)} · ${fmtDate(x.inicio)}</small></li>
        ${(D.novidades || []).map(n => `<li><b>${esc(tr(n.titulo))}</b><small>${esc(tr(n.detalhe))}</small></li>`).join("")}
      </ul>
      <div class="hero-actions"><a class="btn primary" href="#experiencia" data-close>${ic("arrow")}${L.seeXp}</a></div>`, { msgs: true });
  }

  /* ---------- Busca global ---------- */
  let searchIdx = [];
  function buildSearchIndex() {
    const idx = [];
    const goSkill = t => () => { location.hash = "habilidades"; setTimeout(() => { const f = $("#skillFilter"); if (f) { f.value = t; f.dispatchEvent(new Event("input")); } }, 250); };
    D.certificacoes.forEach((c, i) => idx.push({ t: `${c.codigo} · ${tr(c.nome)}`, s: L.certification, k: tr(c.desc), go: () => { location.hash = "certificacoes"; setTimeout(() => openCert(i), 250); } }));
    D.experiencias.forEach(x => idx.push({ t: `${tr(x.cargo)} — ${x.empresa}`, s: L.nav.experiencia, k: x.tags.map(tr).join(" ") + " " + tr(x.itens).join(" "), go: () => (location.hash = "experiencia") }));
    D.habilidades.forEach(g => g.itens.forEach(it => { const t = tr(it); idx.push({ t, s: tr(g.grupo), go: goSkill(t) }); }));
    D.formacao.forEach(f => idx.push({ t: tr(f.curso), s: L.education, go: () => (location.hash = "formacao") }));
    ROUTES.forEach(r => idx.push({ t: label(r.id), s: L.page, go: () => (location.hash = r.id) }));
    searchIdx = idx;
  }
  function setupSearch() {
    const input = $("#searchInput"), list = $("#searchResults");
    let items = [], sel = 0;
    const hl = (t, q) => esc(t).replace(new RegExp(`(${esc(q).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "ig"), "<mark>$1</mark>");
    const draw = () => {
      const q = input.value.trim();
      if (!q) { list.classList.remove("open"); return; }
      const ql = q.toLowerCase();
      items = searchIdx.filter(x => (x.t + " " + (x.k || "")).toLowerCase().includes(ql)).slice(0, 8);
      sel = 0;
      list.innerHTML = items.length
        ? items.map((x, i) => `<li role="option" aria-selected="${i === sel}" data-i="${i}">${hl(x.t, q)}<small>${esc(x.s)}</small></li>`).join("")
        : `<li class="empty">${L.noResults} “${esc(q)}”</li>`;
      list.classList.add("open");
    };
    const pick = i => { const it = items[i]; if (!it) return; it.go(); input.value = ""; list.classList.remove("open"); input.blur(); };
    input.addEventListener("input", draw);
    input.addEventListener("focus", draw);
    input.addEventListener("keydown", e => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault(); sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + items.length) % (items.length || 1);
        $$("li", list).forEach((li, i) => li.setAttribute("aria-selected", i === sel));
      } else if (e.key === "Enter") pick(sel);
      else if (e.key === "Escape") { list.classList.remove("open"); input.blur(); }
    });
    list.addEventListener("mousedown", e => { const li = e.target.closest("li[data-i]"); if (li) { e.preventDefault(); pick(+li.dataset.i); } });
    input.addEventListener("blur", () => setTimeout(() => list.classList.remove("open"), 120));
  }

  /* ---------- Troca de idioma ---------- */
  function setLang(next, announce = true) {
    if (!LANGS.includes(next)) return;
    lang = next; L = I18N[lang];
    localStorage.setItem("lang", lang);
    const url = new URL(location.href);
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url);
    applyStatic();
    buildChrome();
    buildSearchIndex();
    if (current) route(true);
    // Atualiza painel aberto no novo idioma
    if (panelKind?.cert !== undefined) openCert(panelKind.cert);
    else if (panelKind?.msgs) openMessages();
    if (announce) toast(L.langChanged);
  }

  /* ---------- Utilidades ---------- */
  let toastT;
  function toast(msg) {
    const t = $("#toast"); t.innerHTML = ic("check") + esc(msg); t.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2400);
  }
  function toggleFlyout(id, btn) {
    const el = $(id), willOpen = el.hidden;
    $$(".flyout").forEach(f => (f.hidden = true));
    $$("[aria-expanded]", $(".topbar")).forEach(b => b.setAttribute("aria-expanded", "false"));
    el.hidden = !willOpen;
    btn?.setAttribute("aria-expanded", willOpen);
  }
  const closeFlyouts = () => $$(".flyout").forEach(f => (f.hidden = true));

  function setupTheme() {
    const saved = localStorage.getItem("theme");
    document.documentElement.dataset.theme = saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    $("#themeBtn").addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      localStorage.setItem("theme", next);
      toast(next === "dark" ? L.darkOn : L.lightOn);
    });
  }

  /* ---------- Init ---------- */
  function init() {
    applyStatic();
    buildChrome();
    buildSearchIndex();
    setupTheme();
    setupSearch();
    if (localStorage.getItem("nav") === "collapsed" && innerWidth > 860) document.body.classList.add("nav-collapsed");

    $("#navToggle").addEventListener("click", () => {
      if (innerWidth <= 860) return document.body.classList.toggle("nav-open");
      document.body.classList.toggle("nav-collapsed");
      localStorage.setItem("nav", document.body.classList.contains("nav-collapsed") ? "collapsed" : "open");
    });
    $("#waffleBtn").addEventListener("click", e => { e.stopPropagation(); if (innerWidth <= 860) document.body.classList.toggle("nav-open"); else toggleFlyout("#wafflePanel", e.currentTarget); });
    $("#langBtn").addEventListener("click", e => { e.stopPropagation(); toggleFlyout("#langPanel", e.currentTarget); });
    $("#langPanel").addEventListener("click", e => { const b = e.target.closest("[data-lang]"); if (b) { closeFlyouts(); if (b.dataset.lang !== lang) setLang(b.dataset.lang); } });
    $("#avatarBtn").addEventListener("click", e => { e.stopPropagation(); toggleFlyout("#profileCard"); });
    $("#bellBtn").addEventListener("click", () => { $("#bellBtn .dot")?.remove(); openMessages(); });
    $("#panelClose").addEventListener("click", closePanel);
    $("#overlay").addEventListener("click", closePanel);

    document.addEventListener("click", e => {
      if (!e.target.closest(".flyout") || e.target.closest(".flyout a")) closeFlyouts();
      if (e.target.closest("[data-close]")) closePanel();
      if (document.body.classList.contains("nav-open") && !e.target.closest(".sidenav, #waffleBtn")) document.body.classList.remove("nav-open");
      const cp = e.target.closest("[data-copy]");
      if (cp) navigator.clipboard?.writeText(cp.dataset.copy).then(() => toast(L.emailCopied), () => toast(cp.dataset.copy));
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") { closePanel(); closeFlyouts(); }
      if (e.key === "/" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); $("#searchInput").focus(); }
    });

    window.addEventListener("hashchange", () => route());
    route();
  }
  init();
})();
