/* =====================================================================
 *  DADOS DO PORTFÓLIO — edite SOMENTE este arquivo para atualizar o site
 *  ---------------------------------------------------------------------
 *  • Nova experiência  → adicione um objeto no INÍCIO de `experiencias`
 *  • Nova certificação → adicione em `certificacoes`
 *  • Nova recomendação → adicione em `recomendacoes`
 *  Tudo é renderizado automaticamente por js/app.js.
 * ===================================================================== */

const PORTFOLIO = {
  perfil: {
    nome: "Maria Eduarda Alves Santos",
    nomeCurto: "Maria Eduarda",
    iniciais: "ME",
    cargo: "Analista de Modern Work & Segurança",
    subtitulo: "Modern Workplace · Identity & Access Management · Endpoint Management",
    local: "São Paulo, SP – Brasil",
    email: "mariasantos.megs@outlook.com",
    linkedin: "https://www.linkedin.com/in/mariaeasantos/",
    github: "", // ex.: "https://github.com/seu-usuario"
    // Coloque sua foto em assets/foto.jpg e descomente a linha abaixo
    foto: "", // "assets/foto.jpg"
    disponivel: true,
    idiomas: ["Português (nativo)", "Inglês avançado (Full Professional)", "Espanhol básico"],
    resumo: [
      "Analista de TI especializada em Modern Workplace, com atuação em Identity & Access Management, administração de Microsoft 365 e Endpoint Management.",
      "Experiência prática em gestão de dispositivos com Microsoft Intune, onboarding com Windows Autopilot, controle de identidades com Microsoft Entra ID (MFA, Conditional Access, PIM, SSPR) e administração de Exchange Online, Teams e SharePoint — com automação de processos via PowerShell.",
      "Comprometida com evolução contínua em segurança de identidade, governança de acesso e administração de nuvem em escala corporativa. Atualmente expandindo conhecimentos em ambientes multi-cloud, com foco em AWS e GCP."
    ]
  },

  // Números exibidos nos cards da Home (animados)
  metricas: [
    { valor: 100, sufixo: "+", rotulo: "Clientes M365 atendidos", icone: "building" },
    { valor: 30,  sufixo: "+", rotulo: "Projetos de migração entregues", icone: "cloud" },
    { valor: 5,   sufixo: "",  rotulo: "Certificações Microsoft", icone: "badge" },
    { valor: 4,   sufixo: "",  rotulo: "Países com atendimento", icone: "globe" }
  ],

  areas: [
    { titulo: "Identity & Access", desc: "Entra ID, MFA, Conditional Access, PIM, SSPR e Zero Trust.", icone: "key", cor: "#0f6cbd" },
    { titulo: "Microsoft 365", desc: "Exchange Online, Teams, SharePoint, OneDrive e licenciamento.", icone: "grid", cor: "#c43e1c" },
    { titulo: "Endpoint Management", desc: "Intune, Autopilot, compliance e perfis de configuração.", icone: "laptop", cor: "#107c10" },
    { titulo: "Segurança & Compliance", desc: "Defender XDR, Purview, DLP e Sensitivity Labels.", icone: "shield", cor: "#5c2e91" },
    { titulo: "Automação", desc: "Scripts PowerShell para processos administrativos.", icone: "terminal", cor: "#038387" }
  ],

  experiencias: [
    {
      cargo: "Junior Service Analyst – Modern Work & Security",
      empresa: "Brasoftware",
      inicio: "ago/2026",
      fim: "presente",
      atual: true,
      tags: ["Intune", "Defender", "Purview", "Migração M365", "Pré-vendas"],
      itens: [
        "Condução de projetos de Microsoft 365 e Segurança, com foco em implementação, adoção e otimização de ambientes corporativos, incluindo MCIs e VDOs, alinhamento com clientes e execução de entregas.",
        "Implementação e administração do Microsoft Intune: onboarding e gerenciamento de dispositivos, políticas de conformidade, perfis de configuração, distribuição de aplicações e controles de segurança para Windows, macOS, Android e iOS.",
        "Implementação de soluções Microsoft Defender (Endpoint, Office 365, Identity e Cloud Apps), fortalecendo a postura de segurança com proteção, monitoramento e resposta a ameaças.",
        "Compliance e governança de dados com Microsoft Purview: DLP, Information Protection, Sensitivity Labels e Communication Compliance.",
        "Participação em projetos de migração de dados e serviços para o Microsoft 365, com suporte durante a transição e a adoção.",
        "Elaboração de propostas técnicas, levantamento de requisitos, definição de escopo e desenho de soluções alinhadas ao negócio."
      ]
    },
    {
      cargo: "Analista de TI Júnior",
      empresa: "Advanced Informática Ltda.",
      inicio: "jun/2026",
      fim: "ago/2026",
      tags: ["M365", "Exchange Online", "Conditional Access", "Purview"],
      itens: [
        "Administração e otimização de ambientes Microsoft 365 para 100+ clientes, incluindo atendimento presencial em multinacionais e suporte internacional (Chile, Bolívia e EUA).",
        "Condução de 30+ projetos de migração de e-mails e dados para a nuvem, garantindo integridade e continuidade dos serviços.",
        "Gestão de usuários, licenças e recursos — Exchange Online, Teams, SharePoint e OneDrive — com foco em governança e experiência do usuário.",
        "Implementação de políticas de segurança e conformidade: MFA, Conditional Access, proteção de dados e monitoramento no Purview e Defender."
      ]
    },
    {
      cargo: "Analista de Suporte Técnico Júnior",
      empresa: "Advanced Informática Ltda.",
      inicio: "set/2025",
      fim: "jun/2026",
      tags: ["Service Desk", "Entra ID", "Active Directory", "Treinamentos"],
      itens: [
        "Atendimento de 1º e 2º nível com foco em Microsoft 365 (Outlook, Teams, SharePoint, OneDrive) e Windows 10/11.",
        "Gestão de identidades e acessos no Active Directory e Microsoft Entra ID, aplicando políticas de segurança e permissões.",
        "Registro, priorização e monitoramento de chamados com rastreabilidade, SLA e documentação para auditoria.",
        "Treinamentos a usuários finais sobre boas práticas Microsoft e segurança da informação, reduzindo incidentes recorrentes."
      ]
    },
    {
      cargo: "IT Support Assistant",
      empresa: "Advanced Informática Ltda.",
      inicio: "nov/2024",
      fim: "set/2025",
      tags: ["Azure", "PowerShell", "DNS", "Teams Phone"],
      itens: [
        "Administração de ambientes Microsoft 365 e Azure: licenças, usuários, máquinas virtuais, contas de armazenamento e segurança.",
        "Implantação de ambientes Modern Work, com migrações de e-mail e administração de Exchange, Teams e SharePoint.",
        "Gerenciamento de servidores DNS, Active Directory e identidades corporativas.",
        "Criação de scripts PowerShell para automação de processos administrativos.",
        "Monitoramento de telefonia corporativa (Teams) e controle de acesso via Remote Desktop."
      ]
    }
  ],

  // `link`: URL da credencial (Microsoft Learn / Credly). Deixe "" se não tiver.
  certificacoes: [
    {
      codigo: "MS-102", nome: "Microsoft 365 Administrator Expert", nivel: "Expert",
      emissor: "Microsoft", data: "", link: "", cor: "#5c2e91",
      desc: "Implantação e gerenciamento de tenants Microsoft 365, identidade, segurança e compliance."
    },
    {
      codigo: "SC-300", nome: "Identity and Access Administrator Associate", nivel: "Associate",
      emissor: "Microsoft", data: "", link: "", cor: "#0f6cbd",
      desc: "Entra ID, autenticação, Conditional Access, PIM, governança de identidade e acesso a apps."
    },
    {
      codigo: "MD-102", nome: "Endpoint Administrator Associate", nivel: "Associate",
      emissor: "Microsoft", data: "", link: "", cor: "#107c10",
      desc: "Intune, Autopilot, compliance, perfis de configuração, apps e proteção de endpoints."
    },
    {
      codigo: "AZ-900", nome: "Azure Fundamentals", nivel: "Fundamentals",
      emissor: "Microsoft", data: "", link: "", cor: "#0078d4",
      desc: "Conceitos de nuvem, serviços principais do Azure, segurança, governança e custos."
    },
    {
      codigo: "MS-900", nome: "Microsoft 365 Fundamentals", nivel: "Fundamentals",
      emissor: "Microsoft", data: "", link: "", cor: "#d83b01",
      desc: "Serviços, licenciamento, segurança e compliance do ecossistema Microsoft 365."
    },
    {
      codigo: "ACR", nome: "Acronis Cloud Tech Fundamentals", nivel: "Fundamentals",
      emissor: "Acronis", data: "", link: "", cor: "#4b6584",
      desc: "Fundamentos da plataforma Acronis Cyber Cloud, backup e proteção de dados."
    }
  ],

  habilidades: [
    { grupo: "Cloud & Identity", itens: ["Microsoft Entra ID", "Active Directory", "MFA", "Conditional Access", "PIM", "SSPR", "Zero Trust", "Azure", "AWS", "GCP"] },
    { grupo: "Microsoft 365", itens: ["Exchange Online", "Teams", "SharePoint", "OneDrive", "Licenciamento", "Migrações"] },
    { grupo: "Endpoint Management", itens: ["Microsoft Intune", "Windows Autopilot", "Compliance Policies", "Device Configuration", "App Deployment"] },
    { grupo: "Segurança & Compliance", itens: ["Defender for Endpoint", "Defender for Office 365", "Defender for Identity", "Defender for Cloud Apps", "Purview DLP", "Sensitivity Labels"] },
    { grupo: "Automação & Dev", itens: ["PowerShell", "HTML", "CSS", "JavaScript", "Java", "SQL"] }
  ],

  // Barra de proficiência exibida em "Habilidades" (0–100). Ajuste à vontade.
  proficiencia: [
    { nome: "Microsoft 365 Administration", nivel: 92 },
    { nome: "Identity & Access (Entra ID)", nivel: 88 },
    { nome: "Endpoint Management (Intune)", nivel: 85 },
    { nome: "Segurança (Defender / Purview)", nivel: 78 },
    { nome: "PowerShell", nivel: 72 }
  ],

  formacao: [
    { curso: "Pós-graduação em Arquitetura de Soluções Digitais", instituicao: "PUC-PR", periodo: "Previsão: jun/2027", status: "Em andamento" },
    { curso: "Gestão de TI", instituicao: "Em andamento", periodo: "jun/2026 – dez/2028", status: "Em andamento" },
    { curso: "Bacharelado em Ciência da Computação", instituicao: "Universidade São Judas Tadeu (USJT)", periodo: "Concluído em jun/2026", status: "Concluído" }
  ],

  /* -------------------------------------------------------------------
   *  RECOMENDAÇÕES DO LINKEDIN
   *  Copie o texto de cada recomendação de:
   *  linkedin.com/in/mariaeasantos → seção "Recomendações" → "Recebidas"
   *  Formato:
   *  { nome: "Nome", cargo: "Cargo · Empresa", relacao: "Gerenciou Maria diretamente",
   *    data: "mês/ano", texto: "Texto da recomendação...", linkedin: "https://..." }
   *  Enquanto a lista estiver vazia, a seção mostra um aviso amigável.
   * ----------------------------------------------------------------- */
  recomendacoes: [
  ]
};
