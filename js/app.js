/* =====================================================================
 *  Portfolio Admin Center — lógica da interface
 *  Os dados ficam em js/data.js. Normalmente não é preciso editar aqui.
 * ===================================================================== */
(() => {
  const D = PORTFOLIO;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Ícones (estilo traço) ---------- */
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
    chev: '<path d="m6 9 6 6 6-6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    print: '<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    github: '<path d="M9 19c-4 1.5-4-2-6-2.5m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.8 2.3 5.8 2.6 5.8 2.6a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.4 9c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2v3.5"/>',
    lang: '<path d="M4 5h8M8 3v2M5 11c2-1 4-3.5 5-6M6 7c1 2 3 4 5 4"/><path d="m12 21 4-9 4 9M13.5 18h5"/>'
  };
  const ic = (n, cls = "") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ""}</svg>`;

  /* ---------- Rotas ---------- */
  const ROUTES = [
    { id: "home", label: "Página inicial", icon: "home", color: "#0f6cbd" },
    { id: "sobre", label: "Sobre mim", icon: "user", color: "#8764b8" },
    { id: "experiencia", label: "Experiência", icon: "briefcase", color: "#c43e1c", count: () => D.experiencias.length },
    { id: "certificacoes", label: "Certificações", icon: "badge", color: "#5c2e91", count: () => D.certificacoes.length },
    { id: "habilidades", label: "Habilidades", icon: "spark", color: "#107c10" },
    { id: "formacao", label: "Formação", icon: "cap", color: "#038387" },
    { id: "recomendacoes", label: "Recomendações", icon: "chat", color: "#d83b01", count: () => D.recomendacoes.length || null },
    { id: "contato", label: "Contato", icon: "mail", color: "#0078d4", sep: true }
  ];

  const initials = n => n.split(/\s+/).filter(Boolean).map(w => w[0]).filter((_, i, a) => i === 0 || i === a.length - 1).join("").toUpperCase();
  const avatarHTML = (extra = "") => D.perfil.foto
    ? `<span class="avatar ${extra}" style="background-image:url('${esc(D.perfil.foto)}')" role="img" aria-label="${esc(D.perfil.nome)}"></span>`
    : `<span class="avatar ${extra}">${esc(D.perfil.iniciais)}</span>`;

  /* ---------- Chrome (nav, waffle, perfil) ---------- */
  function buildChrome() {
    $("#navList").innerHTML = ROUTES.map(r => {
      const c = r.count && r.count();
      return `${r.sep ? '<li class="nav-sep" role="separator"></li>' : ""}
        <li><a href="#${r.id}" data-route="${r.id}" title="${r.label}">${ic(r.icon)}<span class="label">${r.label}</span>${c ? `<span class="count">${c}</span>` : ""}</a></li>`;
    }).join("");

    $("#appGrid").innerHTML = ROUTES.map(r =>
      `<a href="#${r.id}"><span class="app-ic" style="background:${r.color}">${ic(r.icon)}</span>${r.label}</a>`).join("");

    const av = $("#avatarBtn");
    if (D.perfil.foto) av.style.backgroundImage = `url('${D.perfil.foto}')`;
    else av.textContent = D.perfil.iniciais;

    $("#profileCard").innerHTML = `
      <div class="pc-head">${avatarHTML()}<div><h3>${esc(D.perfil.nome)}</h3><p>${esc(D.perfil.cargo)}</p><p>${esc(D.perfil.local)}</p></div></div>
      <div class="pc-links">
        <a href="${esc(D.perfil.linkedin)}" target="_blank" rel="noopener">${ic("link")}Perfil no LinkedIn</a>
        <button data-copy="${esc(D.perfil.email)}">${ic("copy")}Copiar e-mail</button>
        ${D.perfil.github ? `<a href="${esc(D.perfil.github)}" target="_blank" rel="noopener">${ic("github")}GitHub</a>` : ""}
        <a href="#contato">${ic("mail")}Entrar em contato</a>
      </div>`;
    $("#year").textContent = new Date().getFullYear();
  }

  /* ---------- Views ---------- */
  const head = (title, sub) => `<h1 class="page-title">${title}</h1>${sub ? `<p class="page-sub">${sub}</p>` : ""}`;

  function greeting() {
    const h = new Date().getHours();
    return h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite";
  }

  const views = {
    home() {
      const p = D.perfil;
      const lastXp = D.experiencias.slice(0, 4);
      return `
      ${head(`${greeting()}, visitante 👋`, "Bem-vindo(a) ao meu centro de administração profissional. Explore minha experiência, certificações e habilidades no ecossistema Microsoft.")}
      <div class="card hero reveal">
        ${avatarHTML()}
        <div>
          <h2>${esc(p.nome)}</h2>
          <div class="role">${esc(p.cargo)}</div>
          <div class="meta">
            <span>${ic("pin")}${esc(p.local)}</span>
            <span>${ic("briefcase")}${esc(D.experiencias[0].empresa)}</span>
            <span>${ic("lang")}PT · EN · ES</span>
          </div>
          <div class="hero-actions">
            <a class="btn primary" href="#contato">${ic("mail")}Contato</a>
            <a class="btn" href="${esc(p.linkedin)}" target="_blank" rel="noopener">${ic("link")}LinkedIn</a>
            <a class="btn" href="#certificacoes">${ic("badge")}Certificações</a>
          </div>
        </div>
      </div>

      <div class="grid g-4" style="margin-top:16px">
        ${D.metricas.map(m => `
          <div class="card hover metric reveal">
            <div class="ic">${ic(m.icone)}</div>
            <div><div class="num" data-count="${m.valor}" data-suffix="${esc(m.sufixo)}">0</div><div class="lbl">${esc(m.rotulo)}</div></div>
          </div>`).join("")}
      </div>

      <div class="grid g-3" style="margin-top:16px">
        <div class="card reveal">
          <div class="card-head"><h3>Integridade dos serviços</h3><span class="status-ok"><i></i>Todos saudáveis</span></div>
          <ul class="health">
            ${D.areas.map(a => `<li><span class="svc-ic" style="background:${a.cor}">${ic(a.icone)}</span>${esc(a.titulo)}<span class="state">${ic("check")}Operacional</span></li>`).join("")}
          </ul>
        </div>
        <div class="card reveal">
          <div class="card-head"><h3>Certificações</h3><a class="card-more" href="#certificacoes">Ver todas ${ic("arrow")}</a></div>
          <div class="mini-certs">
            ${D.certificacoes.map((c, i) => `<div class="badge-hex" style="background:${c.cor}" data-cert="${i}" title="${esc(c.codigo)} · ${esc(c.nome)}" tabindex="0" role="button"><span>${esc(c.codigo)}</span></div>`).join("")}
          </div>
          <div class="bar" style="margin-top:18px">
            <div class="bar-top"><span>Trilha Microsoft 365 Expert</span><span>Concluída</span></div>
            <div class="bar-track"><div class="bar-fill" data-w="100"></div></div>
          </div>
          <div class="bar">
            <div class="bar-top"><span>Próximo objetivo: Multi-cloud (AWS · GCP)</span><span>Em andamento</span></div>
            <div class="bar-track"><div class="bar-fill" data-w="35"></div></div>
          </div>
        </div>
        <div class="card reveal">
          <div class="card-head"><h3>Atividade recente</h3><a class="card-more" href="#experiencia">Histórico ${ic("arrow")}</a></div>
          <ul class="activity">
            ${lastXp.map(x => `<li><b>${esc(x.cargo)}</b><small>${esc(x.empresa)} · ${esc(x.inicio)} – ${esc(x.fim)}</small></li>`).join("")}
          </ul>
        </div>
      </div>

      <h2 class="sec">Áreas de atuação</h2>
      <div class="grid g-auto">
        ${D.areas.map(a => `<div class="card hover area reveal"><div class="ic" style="background:${a.cor}">${ic(a.icone)}</div><h3>${esc(a.titulo)}</h3><p>${esc(a.desc)}</p></div>`).join("")}
      </div>`;
    },

    sobre() {
      const p = D.perfil;
      return `${head("Sobre mim", p.subtitulo)}
      <div class="grid g-3">
        <div class="card span-2 reveal">
          <div class="card-head"><h3>${ic("user")}Resumo profissional</h3></div>
          ${p.resumo.map(t => `<p style="margin-bottom:12px;color:var(--text-2)">${esc(t)}</p>`).join("")}
          <div class="chips">${["Modern Workplace", "IAM", "Zero Trust", "Microsoft 365", "Intune", "Defender", "Purview", "PowerShell"].map(t => `<span class="chip">${t}</span>`).join("")}</div>
        </div>
        <div class="card reveal">
          <div class="card-head"><h3>Propriedades</h3></div>
          <dl style="display:grid;gap:10px;font-size:13px">
            <div><dt style="color:var(--text-2)">Cargo atual</dt><dd>${esc(D.experiencias[0].cargo)}</dd></div>
            <div><dt style="color:var(--text-2)">Organização</dt><dd>${esc(D.experiencias[0].empresa)}</dd></div>
            <div><dt style="color:var(--text-2)">Localização</dt><dd>${esc(p.local)}</dd></div>
            <div><dt style="color:var(--text-2)">Idiomas</dt><dd>${p.idiomas.map(esc).join("<br>")}</dd></div>
            <div><dt style="color:var(--text-2)">Status</dt><dd><span class="status-ok"><i></i>Aberta a oportunidades</span></dd></div>
          </dl>
        </div>
      </div>
      <h2 class="sec">O que eu faço</h2>
      <div class="grid g-auto">
        ${D.areas.map(a => `<div class="card hover area reveal"><div class="ic" style="background:${a.cor}">${ic(a.icone)}</div><h3>${esc(a.titulo)}</h3><p>${esc(a.desc)}</p></div>`).join("")}
      </div>`;
    },

    experiencia() {
      const color = n => ["#0f6cbd", "#c43e1c", "#107c10", "#5c2e91", "#038387"][n % 5];
      return `${head("Experiência", "Histórico profissional. Clique em uma linha para ver os detalhes.")}
      <div class="cmdbar">
        <button class="cmd" id="expandAll">${ic("expand")}Expandir tudo</button>
        <button class="cmd" onclick="window.print()">${ic("print")}Imprimir</button>
        <span class="spacer"></span>
        <input class="filter-input" id="xpFilter" type="search" placeholder="Filtrar por tecnologia ou cargo…" />
      </div>
      <div class="card xp-list reveal">
        ${D.experiencias.map((x, i) => `
          <div class="xp ${i === 0 ? "open" : ""}" data-text="${esc((x.cargo + " " + x.empresa + " " + x.tags.join(" ") + " " + x.itens.join(" ")).toLowerCase())}">
            <button class="xp-row" aria-expanded="${i === 0}">
              <span class="co-ic" style="background:${color(i)}">${esc(initials(x.empresa))}</span>
              <span class="t">${esc(x.cargo)}<small>${esc(x.empresa)} · ${esc(x.inicio)} – ${esc(x.fim)}</small></span>
              <span class="c">${esc(x.empresa)}</span>
              <span class="d">${x.atual ? '<span class="status-ok"><i></i>Atual</span> · ' : ""}${esc(x.inicio)} – ${esc(x.fim)}</span>
              ${ic("chev", "chev")}
            </button>
            <div class="xp-body"><div><div class="xp-inner">
              <ul>${x.itens.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
              <div class="chips">${x.tags.map(t => `<span class="chip">${esc(t)}</span>`).join("")}</div>
            </div></div></div>
          </div>`).join("")}
      </div>`;
    },

    certificacoes() {
      const niveis = ["Todas", ...new Set(D.certificacoes.map(c => c.nivel))];
      return `${head("Certificações", "Credenciais oficiais. Clique em um card para ver os detalhes da certificação.")}
      <div class="pivots" role="tablist">${niveis.map((n, i) => `<button class="pivot ${i ? "" : "active"}" data-level="${esc(n)}" role="tab">${esc(n)}</button>`).join("")}</div>
      <div class="grid g-auto" id="certGrid">
        ${D.certificacoes.map((c, i) => `
          <div class="card hover cert reveal" data-cert="${i}" data-level="${esc(c.nivel)}" tabindex="0" role="button">
            <div class="badge-hex" style="background:${c.cor}"><span>${esc(c.codigo)}</span></div>
            <div>
              <div class="code">${esc(c.emissor)} · ${esc(c.codigo)}</div>
              <h3>${esc(c.nome)}</h3>
              <p>${esc(c.desc)}</p>
              <span class="tag ${c.nivel.toLowerCase()}">${esc(c.nivel)}</span>
            </div>
          </div>`).join("")}
      </div>`;
    },

    habilidades() {
      return `${head("Habilidades", "Stack técnica organizada por área. Use o filtro para destacar uma tecnologia.")}
      <div class="grid g-3">
        <div class="card reveal">
          <div class="card-head"><h3>Proficiência</h3></div>
          ${D.proficiencia.map(s => `<div class="bar"><div class="bar-top"><span>${esc(s.nome)}</span><span>${s.nivel}%</span></div><div class="bar-track"><div class="bar-fill" data-w="${s.nivel}"></div></div></div>`).join("")}
        </div>
        <div class="card span-2 reveal">
          <div class="cmdbar"><h3 style="font-size:16px;font-weight:600">Tecnologias</h3><span class="spacer"></span><input class="filter-input" id="skillFilter" type="search" placeholder="Destacar tecnologia… ex.: Intune" /></div>
          ${D.habilidades.map(g => `<div style="margin-bottom:16px"><div style="font-weight:600;font-size:13px;color:var(--text-2)">${esc(g.grupo)}</div><div class="chips">${g.itens.map(t => `<span class="chip skill">${esc(t)}</span>`).join("")}</div></div>`).join("")}
        </div>
      </div>
      <h2 class="sec">Idiomas</h2>
      <div class="grid g-3">${D.perfil.idiomas.map(l => `<div class="card hover reveal metric"><div class="ic">${ic("lang")}</div><div>${esc(l)}</div></div>`).join("")}</div>`;
    },

    formacao() {
      return `${head("Formação acadêmica", "Educação formal e especializações.")}
      <div class="grid g-auto">
        ${D.formacao.map(f => `
          <div class="card hover reveal">
            <div class="metric" style="align-items:flex-start">
              <div class="ic">${ic("cap")}</div>
              <div>
                <h3>${esc(f.curso)}</h3>
                <div style="color:var(--text-2);font-size:13px">${esc(f.instituicao)}</div>
                <div style="color:var(--text-3);font-size:12px;margin-top:4px">${esc(f.periodo)}</div>
                <span class="tag ${f.status === "Concluído" ? "fundamentals" : ""}">${esc(f.status)}</span>
              </div>
            </div>
          </div>`).join("")}
      </div>`;
    },

    recomendacoes() {
      if (!D.recomendacoes.length) {
        return `${head("Recomendações", "O que colegas e gestores dizem sobre o meu trabalho.")}
        <div class="card empty-state reveal">
          <div class="big">${ic("chat")}</div>
          <h3 style="justify-content:center">Recomendações disponíveis no LinkedIn</h3>
          <p>As recomendações que recebi estão publicadas no meu perfil do LinkedIn. Em breve também estarão aqui.</p>
          <a class="btn primary" href="${esc(D.perfil.linkedin)}details/recommendations/" target="_blank" rel="noopener">${ic("external")}Ver no LinkedIn</a>
        </div>`;
      }
      return `${head("Recomendações", "O que colegas e gestores dizem sobre o meu trabalho.")}
      <div class="grid g-2">
        ${D.recomendacoes.map(r => `
          <div class="card hover rec reveal">
            <span class="quote">“</span>
            <div class="who"><span class="avatar">${esc(initials(r.nome))}</span><div><b>${r.linkedin ? `<a href="${esc(r.linkedin)}" target="_blank" rel="noopener">${esc(r.nome)}</a>` : esc(r.nome)}</b><small>${esc(r.cargo)}</small></div></div>
            <p>${esc(r.texto)}</p>
            <small style="color:var(--text-3)">${esc(r.relacao || "")}${r.data ? " · " + esc(r.data) : ""}</small>
          </div>`).join("")}
      </div>
      <p style="margin-top:16px"><a href="${esc(D.perfil.linkedin)}details/recommendations/" target="_blank" rel="noopener">Ver todas no LinkedIn ${ic("external")}</a></p>`;
    },

    contato() {
      const p = D.perfil;
      return `${head("Contato", "Vamos conversar sobre Microsoft 365, identidade e segurança.")}
      <div class="grid g-3">
        <div class="card hover reveal">
          <div class="metric"><div class="ic">${ic("mail")}</div><div><div class="lbl">E-mail</div><b style="word-break:break-all">${esc(p.email)}</b></div></div>
          <div class="hero-actions"><a class="btn primary" href="mailto:${esc(p.email)}">${ic("mail")}Enviar e-mail</a><button class="btn" data-copy="${esc(p.email)}">${ic("copy")}Copiar</button></div>
        </div>
        <div class="card hover reveal">
          <div class="metric"><div class="ic">${ic("link")}</div><div><div class="lbl">LinkedIn</div><b>/in/mariaeasantos</b></div></div>
          <div class="hero-actions"><a class="btn primary" href="${esc(p.linkedin)}" target="_blank" rel="noopener">${ic("external")}Abrir perfil</a></div>
        </div>
        <div class="card hover reveal">
          <div class="metric"><div class="ic">${ic("pin")}</div><div><div class="lbl">Localização</div><b>${esc(p.local)}</b></div></div>
          <div class="hero-actions"><span class="status-ok"><i></i>Disponível para remoto, híbrido e presencial</span></div>
        </div>
      </div>
      <div class="card reveal" style="margin-top:16px">
        <div class="card-head"><h3>${ic("chat")}Envie uma mensagem rápida</h3></div>
        <form id="contactForm" class="grid g-2">
          <input class="filter-input" name="nome" placeholder="Seu nome" required />
          <input class="filter-input" name="assunto" placeholder="Assunto" required />
          <textarea class="filter-input span-2" name="msg" rows="4" placeholder="Mensagem" style="padding:8px 10px;resize:vertical" required></textarea>
          <div><button class="btn primary" type="submit">${ic("arrow")}Abrir no e-mail</button></div>
        </form>
      </div>`;
    }
  };

  /* ---------- Router ---------- */
  let current = null;
  function route() {
    const id = (location.hash.slice(1) || "home").split("?")[0];
    const r = ROUTES.find(x => x.id === id) || ROUTES[0];
    if (current === r.id) return;
    const view = $("#view");
    const render = () => {
      current = r.id;
      view.className = "view";
      view.innerHTML = views[r.id]();
      void view.offsetWidth; // reinicia a animação
      $("#breadcrumb").innerHTML = r.id === "home" ? "" : `<a href="#home">Página inicial</a> › <span>${r.label}</span>`;
      $$("#navList a").forEach(a => a.classList.toggle("active", a.dataset.route === r.id));
      document.title = `${r.label} · ${D.perfil.nomeCurto} · Modern Work & Security`;
      document.body.classList.remove("nav-open");
      window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
      afterRender();
    };
    if (current) { view.classList.add("leaving"); setTimeout(render, 140); } else render();
  }

  /* ---------- Pós-render: animações e interações ---------- */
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

    // Experiência
    $$(".xp-row").forEach(b => b.addEventListener("click", () => {
      const xp = b.parentElement; xp.classList.toggle("open");
      b.setAttribute("aria-expanded", xp.classList.contains("open"));
    }));
    $("#expandAll")?.addEventListener("click", e => {
      const all = $$(".xp"); const open = !all.every(x => x.classList.contains("open"));
      all.forEach(x => x.classList.toggle("open", open));
      e.currentTarget.lastChild.textContent = open ? "Recolher tudo" : "Expandir tudo";
    });
    $("#xpFilter")?.addEventListener("input", e => {
      const q = e.target.value.toLowerCase().trim();
      $$(".xp").forEach(x => { const m = !q || x.dataset.text.includes(q); x.style.display = m ? "" : "none"; if (q && m) x.classList.add("open"); });
    });

    // Certificações
    $$(".pivot").forEach(p => p.addEventListener("click", () => {
      $$(".pivot").forEach(x => x.classList.remove("active")); p.classList.add("active");
      const lv = p.dataset.level;
      $$("#certGrid .cert").forEach(c => {
        const show = lv === "Todas" || c.dataset.level === lv;
        c.style.display = show ? "" : "none";
        if (show) { c.classList.remove("in"); requestAnimationFrame(() => requestAnimationFrame(() => c.classList.add("in"))); }
      });
    }));
    $$("[data-cert]").forEach(el => {
      const open = () => openCert(+el.dataset.cert);
      el.addEventListener("click", open);
      el.addEventListener("keydown", e => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), open()));
    });

    // Habilidades
    $("#skillFilter")?.addEventListener("input", e => {
      const q = e.target.value.toLowerCase().trim();
      $$(".chip.skill").forEach(c => c.classList.toggle("hl", !!q && c.textContent.toLowerCase().includes(q)));
    });

    // Contato
    $("#contactForm")?.addEventListener("submit", e => {
      e.preventDefault();
      const f = new FormData(e.target);
      const body = `${f.get("msg")}\n\n— ${f.get("nome")}`;
      location.href = `mailto:${D.perfil.email}?subject=${encodeURIComponent(f.get("assunto"))}&body=${encodeURIComponent(body)}`;
      toast("Abrindo seu aplicativo de e-mail…");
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
  let lastFocus = null;
  function openPanel(html) {
    lastFocus = document.activeElement;
    $("#panelBody").innerHTML = html;
    $("#overlay").hidden = false;
    $("#panel").classList.add("open");
    $("#panel").setAttribute("aria-hidden", "false");
    $("#panelClose").focus();
  }
  function closePanel() {
    $("#panel").classList.remove("open");
    $("#panel").setAttribute("aria-hidden", "true");
    $("#overlay").hidden = true;
    lastFocus?.focus?.();
  }
  function openCert(i) {
    const c = D.certificacoes[i];
    const related = D.experiencias.filter(x => x.tags.some(t => c.desc.toLowerCase().includes(t.toLowerCase().split(" ")[0]))).slice(0, 3);
    openPanel(`
      <div class="badge-hex" style="background:${c.cor}"><span>${esc(c.codigo)}</span></div>
      <h2>${esc(c.nome)}</h2>
      <span class="tag ${c.nivel.toLowerCase()}">${esc(c.nivel)}</span>
      <dl>
        <dt>Código</dt><dd>${esc(c.codigo)}</dd>
        <dt>Emissor</dt><dd>${esc(c.emissor)}</dd>
        ${c.data ? `<dt>Emitida em</dt><dd>${esc(c.data)}</dd>` : ""}
        <dt>Status</dt><dd><span class="status-ok"><i></i>Ativa</span></dd>
        <dt>Escopo</dt><dd>${esc(c.desc)}</dd>
        ${related.length ? `<dt>Aplicada em</dt><dd>${related.map(r => esc(r.empresa)).filter((v, k, a) => a.indexOf(v) === k).join(", ")}</dd>` : ""}
      </dl>
      <div class="hero-actions">
        ${c.link ? `<a class="btn primary" href="${esc(c.link)}" target="_blank" rel="noopener">${ic("external")}Verificar credencial</a>` : ""}
        <a class="btn" href="${esc(D.perfil.linkedin)}details/certifications/" target="_blank" rel="noopener">${ic("link")}Ver no LinkedIn</a>
      </div>`);
  }
  function openMessages() {
    openPanel(`
      <h2>Central de mensagens</h2>
      <p style="color:var(--text-2);margin-bottom:16px">Novidades e destaques recentes.</p>
      <ul class="activity">
        <li><b>Nova posição: ${esc(D.experiencias[0].cargo)}</b><small>${esc(D.experiencias[0].empresa)} · ${esc(D.experiencias[0].inicio)}</small></li>
        <li><b>Certificação MS-102 conquistada</b><small>Microsoft 365 Administrator Expert</small></li>
        <li><b>Graduação concluída</b><small>Ciência da Computação · USJT</small></li>
        <li><b>Em andamento</b><small>Pós em Arquitetura de Soluções Digitais · PUC-PR</small></li>
      </ul>
      <div class="hero-actions"><a class="btn primary" href="#experiencia" data-close>${ic("arrow")}Ver experiência</a></div>`);
  }

  /* ---------- Busca global ---------- */
  function searchIndex() {
    const idx = [];
    D.certificacoes.forEach((c, i) => idx.push({ t: `${c.codigo} · ${c.nome}`, s: "Certificação", go: () => { location.hash = "certificacoes"; setTimeout(() => openCert(i), 250); } }));
    D.experiencias.forEach(x => idx.push({ t: `${x.cargo} — ${x.empresa}`, s: "Experiência", k: x.tags.join(" ") + " " + x.itens.join(" "), go: () => (location.hash = "experiencia") }));
    D.habilidades.forEach(g => g.itens.forEach(t => idx.push({ t, s: g.grupo, go: () => { location.hash = "habilidades"; setTimeout(() => { const f = $("#skillFilter"); if (f) { f.value = t; f.dispatchEvent(new Event("input")); } }, 250); } })));
    D.formacao.forEach(f => idx.push({ t: f.curso, s: "Formação", go: () => (location.hash = "formacao") }));
    ROUTES.forEach(r => idx.push({ t: r.label, s: "Página", go: () => (location.hash = r.id) }));
    return idx;
  }
  function setupSearch() {
    const input = $("#searchInput"), list = $("#searchResults"), idx = searchIndex();
    let items = [], sel = 0;
    const hl = (t, q) => esc(t).replace(new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "ig"), "<mark>$1</mark>");
    const draw = () => {
      const q = input.value.trim();
      if (!q) { list.classList.remove("open"); return; }
      const ql = q.toLowerCase();
      items = idx.filter(x => (x.t + " " + (x.k || "")).toLowerCase().includes(ql)).slice(0, 8);
      sel = 0;
      list.innerHTML = items.length
        ? items.map((x, i) => `<li role="option" aria-selected="${i === sel}" data-i="${i}">${hl(x.t, q)}<small>${esc(x.s)}</small></li>`).join("")
        : `<li class="empty">Nenhum resultado para “${esc(q)}”</li>`;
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

  /* ---------- Utilidades ---------- */
  let toastT;
  function toast(msg) {
    const t = $("#toast"); t.innerHTML = ic("check") + esc(msg); t.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2400);
  }
  function toggleFlyout(id, btn) {
    const el = $(id), willOpen = el.hidden;
    $$(".flyout").forEach(f => (f.hidden = true));
    el.hidden = !willOpen;
    btn?.setAttribute("aria-expanded", willOpen);
  }

  /* ---------- Tema ---------- */
  function setupTheme() {
    const saved = localStorage.getItem("theme");
    const pref = saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.dataset.theme = pref;
    $("#themeBtn").addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      localStorage.setItem("theme", next);
      toast(next === "dark" ? "Tema escuro ativado" : "Tema claro ativado");
    });
  }

  /* ---------- Init ---------- */
  function init() {
    buildChrome();
    setupTheme();
    setupSearch();
    if (localStorage.getItem("nav") === "collapsed" && innerWidth > 860) document.body.classList.add("nav-collapsed");

    $("#navToggle").addEventListener("click", () => {
      if (innerWidth <= 860) return document.body.classList.toggle("nav-open");
      document.body.classList.toggle("nav-collapsed");
      localStorage.setItem("nav", document.body.classList.contains("nav-collapsed") ? "collapsed" : "open");
    });
    $("#waffleBtn").addEventListener("click", e => { e.stopPropagation(); if (innerWidth <= 860) document.body.classList.toggle("nav-open"); else toggleFlyout("#wafflePanel", e.currentTarget); });
    $("#avatarBtn").addEventListener("click", e => { e.stopPropagation(); toggleFlyout("#profileCard"); });
    $("#bellBtn").addEventListener("click", () => { $("#bellBtn .dot")?.remove(); openMessages(); });
    $("#panelClose").addEventListener("click", closePanel);
    $("#overlay").addEventListener("click", closePanel);

    document.addEventListener("click", e => {
      if (!e.target.closest(".flyout")) $$(".flyout").forEach(f => (f.hidden = true));
      if (e.target.closest(".flyout a")) $$(".flyout").forEach(f => (f.hidden = true));
      if (e.target.closest("[data-close]")) closePanel();
      if (document.body.classList.contains("nav-open") && !e.target.closest(".sidenav, #waffleBtn")) document.body.classList.remove("nav-open");
      const cp = e.target.closest("[data-copy]");
      if (cp) navigator.clipboard?.writeText(cp.dataset.copy).then(() => toast("E-mail copiado para a área de transferência"), () => toast(cp.dataset.copy));
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") { closePanel(); $$(".flyout").forEach(f => (f.hidden = true)); }
      if (e.key === "/" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); $("#searchInput").focus(); }
    });

    window.addEventListener("hashchange", route);
    route();
  }
  init();
})();
