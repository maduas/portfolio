/* =====================================================================
 *  DADOS DO PORTFÓLIO — edite SOMENTE este arquivo para atualizar o site
 *  ---------------------------------------------------------------------
 *  IDIOMAS: todo texto pode ser escrito de duas formas:
 *    • "Texto único"                                → igual nos 3 idiomas
 *    • { pt: "Texto", en: "Text", es: "Texto" }     → um por idioma
 *  Se faltar a tradução (en/es), o site mostra a versão em português.
 *
 *  DATAS: use "AAAA-MM" (ex.: "2026-08"). Use fim: null para "presente".
 *  O mês é escrito automaticamente no idioma escolhido.
 *
 *  • Nova experiência  → adicione um objeto no INÍCIO de `experiencias`
 *  • Nova certificação → adicione em `certificacoes`
 *  • Nova recomendação → adicione em `recomendacoes`
 * ===================================================================== */

const PORTFOLIO = {
  perfil: {
    nome: "Maria Eduarda Alves Santos",
    nomeCurto: "Maria Eduarda",
    iniciais: "ME",
    cargo: {
      pt: "Analista de Modern Work & Segurança",
      en: "Modern Work & Security Analyst",
      es: "Analista de Modern Work y Seguridad"
    },
    subtitulo: "Modern Workplace · Identity & Access Management · Endpoint Management",
    local: { pt: "São Paulo, SP – Brasil", en: "São Paulo, SP – Brazil", es: "São Paulo, SP – Brasil" },
    email: "mariasantos.megs@outlook.com",
    linkedin: "https://www.linkedin.com/in/mariaeasantos/",
    github: "https://github.com/maduas",
    // Coloque sua foto em assets/foto.jpg e preencha: foto: "assets/foto.jpg"
    foto: "",
    idiomas: [
      { pt: "Português — nativo", en: "Portuguese — native", es: "Portugués — nativo" },
      { pt: "Inglês — avançado (Full Professional)", en: "English — advanced (Full Professional)", es: "Inglés — avanzado (Full Professional)" },
      { pt: "Espanhol — básico", en: "Spanish — basic", es: "Español — básico" }
    ],
    resumo: {
      pt: [
        "Analista de TI especializada em Modern Workplace, com atuação em Identity & Access Management, administração de Microsoft 365 e Endpoint Management.",
        "Experiência prática em gestão de dispositivos com Microsoft Intune, onboarding com Windows Autopilot, controle de identidades com Microsoft Entra ID (MFA, Conditional Access, PIM, SSPR) e administração de Exchange Online, Teams e SharePoint — com automação de processos via PowerShell.",
        "Comprometida com evolução contínua em segurança de identidade, governança de acesso e administração de nuvem em escala corporativa. Atualmente expandindo conhecimentos em ambientes multi-cloud, com foco em AWS e GCP."
      ],
      en: [
        "IT Analyst specialized in Modern Workplace, working across Identity & Access Management, Microsoft 365 administration and Endpoint Management.",
        "Hands-on experience managing devices with Microsoft Intune, onboarding with Windows Autopilot, controlling identities with Microsoft Entra ID (MFA, Conditional Access, PIM, SSPR) and administering Exchange Online, Teams and SharePoint — automating processes with PowerShell.",
        "Committed to continuous growth in identity security, access governance and enterprise-scale cloud administration. Currently expanding my knowledge of multi-cloud environments, focusing on AWS and GCP."
      ],
      es: [
        "Analista de TI especializada en Modern Workplace, con experiencia en Identity & Access Management, administración de Microsoft 365 y Endpoint Management.",
        "Experiencia práctica en la gestión de dispositivos con Microsoft Intune, onboarding con Windows Autopilot, control de identidades con Microsoft Entra ID (MFA, Conditional Access, PIM, SSPR) y administración de Exchange Online, Teams y SharePoint, automatizando procesos con PowerShell.",
        "Comprometida con la evolución continua en seguridad de identidades, gobernanza de accesos y administración de nube a escala corporativa. Actualmente ampliando conocimientos en entornos multi-cloud, con foco en AWS y GCP."
      ]
    },
    palavrasChave: ["Modern Workplace", "IAM", "Zero Trust", "Microsoft 365", "Intune", "Defender", "Purview", "PowerShell"]
  },

  // Números exibidos nos cards da página inicial (animados)
  metricas: [
    { valor: 100, sufixo: "+", icone: "building", rotulo: { pt: "Clientes M365 atendidos", en: "M365 clients supported", es: "Clientes M365 atendidos" } },
    { valor: 30, sufixo: "+", icone: "cloud", rotulo: { pt: "Projetos de migração entregues", en: "Migration projects delivered", es: "Proyectos de migración entregados" } },
    { valor: 5, sufixo: "", icone: "badge", rotulo: { pt: "Certificações Microsoft", en: "Microsoft certifications", es: "Certificaciones Microsoft" } },
    { valor: 4, sufixo: "", icone: "globe", rotulo: { pt: "Países com atendimento", en: "Countries served", es: "Países atendidos" } }
  ],

  areas: [
    { icone: "key", cor: "#0f6cbd", titulo: "Identity & Access",
      desc: { pt: "Entra ID, MFA, Conditional Access, PIM, SSPR e Zero Trust.", en: "Entra ID, MFA, Conditional Access, PIM, SSPR and Zero Trust.", es: "Entra ID, MFA, Conditional Access, PIM, SSPR y Zero Trust." } },
    { icone: "grid", cor: "#c43e1c", titulo: "Microsoft 365",
      desc: { pt: "Exchange Online, Teams, SharePoint, OneDrive e licenciamento.", en: "Exchange Online, Teams, SharePoint, OneDrive and licensing.", es: "Exchange Online, Teams, SharePoint, OneDrive y licenciamiento." } },
    { icone: "laptop", cor: "#107c10", titulo: "Endpoint Management",
      desc: { pt: "Intune, Autopilot, compliance e perfis de configuração.", en: "Intune, Autopilot, compliance and configuration profiles.", es: "Intune, Autopilot, cumplimiento y perfiles de configuración." } },
    { icone: "shield", cor: "#5c2e91", titulo: { pt: "Segurança & Compliance", en: "Security & Compliance", es: "Seguridad y Cumplimiento" },
      desc: { pt: "Defender XDR, Purview, DLP e Sensitivity Labels.", en: "Defender XDR, Purview, DLP and Sensitivity Labels.", es: "Defender XDR, Purview, DLP y Sensitivity Labels." } },
    { icone: "terminal", cor: "#038387", titulo: { pt: "Automação", en: "Automation", es: "Automatización" },
      desc: { pt: "Scripts PowerShell para processos administrativos.", en: "PowerShell scripts for administrative processes.", es: "Scripts de PowerShell para procesos administrativos." } }
  ],

  experiencias: [
    {
      cargo: "Junior Service Analyst – Modern Work & Security",
      empresa: "Brasoftware",
      inicio: "2026-08",
      fim: null,
      tags: ["Intune", "Defender", "Purview", { pt: "Migração M365", en: "M365 migration", es: "Migración M365" }, { pt: "Pré-vendas", en: "Pre-sales", es: "Preventa" }],
      itens: {
        pt: [
          "Condução de projetos de Microsoft 365 e Segurança, com foco em implementação, adoção e otimização de ambientes corporativos, incluindo MCIs e VDOs, alinhamento com clientes e execução de entregas.",
          "Implementação e administração do Microsoft Intune: onboarding e gerenciamento de dispositivos, políticas de conformidade, perfis de configuração, distribuição de aplicações e controles de segurança para Windows, macOS, Android e iOS.",
          "Implementação de soluções Microsoft Defender (Endpoint, Office 365, Identity e Cloud Apps), fortalecendo a postura de segurança com proteção, monitoramento e resposta a ameaças.",
          "Compliance e governança de dados com Microsoft Purview: DLP, Information Protection, Sensitivity Labels e Communication Compliance.",
          "Participação em projetos de migração de dados e serviços para o Microsoft 365, com suporte durante a transição e a adoção.",
          "Elaboração de propostas técnicas, levantamento de requisitos, definição de escopo e desenho de soluções alinhadas ao negócio."
        ],
        en: [
          "Lead Microsoft 365 and Security projects focused on implementing, adopting and optimizing corporate environments, including MCIs and VDOs, aligning with clients and executing deliveries.",
          "Implement and manage Microsoft Intune: device onboarding and management, compliance policies, configuration profiles, app deployment and security controls for Windows, macOS, Android and iOS.",
          "Deploy Microsoft Defender solutions (Endpoint, Office 365, Identity and Cloud Apps), strengthening clients' security posture with protection, monitoring and threat response.",
          "Data compliance and governance with Microsoft Purview: DLP, Information Protection, Sensitivity Labels and Communication Compliance.",
          "Take part in data and service migration projects to Microsoft 365, supporting clients through transition and adoption.",
          "Write technical proposals, gather requirements, define scope and design solutions aligned with business needs."
        ],
        es: [
          "Conducción de proyectos de Microsoft 365 y Seguridad, enfocados en la implementación, adopción y optimización de entornos corporativos, incluyendo MCIs y VDOs, alineación con clientes y ejecución de entregas.",
          "Implementación y administración de Microsoft Intune: onboarding y gestión de dispositivos, políticas de cumplimiento, perfiles de configuración, distribución de aplicaciones y controles de seguridad para Windows, macOS, Android e iOS.",
          "Implementación de soluciones Microsoft Defender (Endpoint, Office 365, Identity y Cloud Apps), fortaleciendo la postura de seguridad con protección, monitoreo y respuesta a amenazas.",
          "Cumplimiento y gobernanza de datos con Microsoft Purview: DLP, Information Protection, Sensitivity Labels y Communication Compliance.",
          "Participación en proyectos de migración de datos y servicios a Microsoft 365, con soporte durante la transición y la adopción.",
          "Elaboración de propuestas técnicas, levantamiento de requisitos, definición de alcance y diseño de soluciones alineadas al negocio."
        ]
      }
    },
    {
      cargo: { pt: "Analista de TI Júnior", en: "Junior IT Analyst", es: "Analista de TI Junior" },
      empresa: "Advanced Informática Ltda.",
      inicio: "2026-06",
      fim: "2026-08",
      tags: ["M365", "Exchange Online", "Conditional Access", "Purview"],
      itens: {
        pt: [
          "Administração e otimização de ambientes Microsoft 365 para 100+ clientes, incluindo atendimento presencial em multinacionais e suporte internacional (Chile, Bolívia e EUA).",
          "Condução de 30+ projetos de migração de e-mails e dados para a nuvem, garantindo integridade e continuidade dos serviços.",
          "Gestão de usuários, licenças e recursos — Exchange Online, Teams, SharePoint e OneDrive — com foco em governança e experiência do usuário.",
          "Implementação de políticas de segurança e conformidade: MFA, Conditional Access, proteção de dados e monitoramento no Purview e Defender."
        ],
        en: [
          "Managed and optimized Microsoft 365 environments for 100+ clients, including on-site work at multinationals and international support (Chile, Bolivia and the US).",
          "Led 30+ email and data migration projects to the cloud, ensuring data integrity and service continuity.",
          "Managed users, licenses and resources — Exchange Online, Teams, SharePoint and OneDrive — with a focus on governance and user experience.",
          "Implemented security and compliance policies: MFA, Conditional Access, data protection and monitoring in Purview and Defender."
        ],
        es: [
          "Administración y optimización de entornos Microsoft 365 para más de 100 clientes, incluyendo atención presencial en multinacionales y soporte internacional (Chile, Bolivia y EE. UU.).",
          "Conducción de más de 30 proyectos de migración de correos y datos a la nube, garantizando la integridad y la continuidad de los servicios.",
          "Gestión de usuarios, licencias y recursos — Exchange Online, Teams, SharePoint y OneDrive — con foco en gobernanza y experiencia del usuario.",
          "Implementación de políticas de seguridad y cumplimiento: MFA, Conditional Access, protección de datos y monitoreo en Purview y Defender."
        ]
      }
    },
    {
      cargo: { pt: "Analista de Suporte Técnico Júnior", en: "Junior Technical Support Analyst", es: "Analista de Soporte Técnico Junior" },
      empresa: "Advanced Informática Ltda.",
      inicio: "2025-09",
      fim: "2026-06",
      tags: ["Service Desk", "Entra ID", "Active Directory", { pt: "Treinamentos", en: "Training", es: "Capacitaciones" }],
      itens: {
        pt: [
          "Atendimento de 1º e 2º nível com foco em Microsoft 365 (Outlook, Teams, SharePoint, OneDrive) e Windows 10/11.",
          "Gestão de identidades e acessos no Active Directory e Microsoft Entra ID, aplicando políticas de segurança e permissões.",
          "Registro, priorização e monitoramento de chamados com rastreabilidade, SLA e documentação para auditoria.",
          "Treinamentos a usuários finais sobre boas práticas Microsoft e segurança da informação, reduzindo incidentes recorrentes."
        ],
        en: [
          "Tier 1 and 2 support focused on Microsoft 365 (Outlook, Teams, SharePoint, OneDrive) and Windows 10/11.",
          "Identity and access management in Active Directory and Microsoft Entra ID, applying security policies and permissions.",
          "Logged, prioritized and tracked tickets with traceability, SLA and audit-ready documentation.",
          "Trained end users on Microsoft best practices and information security, reducing recurring incidents."
        ],
        es: [
          "Soporte de 1.er y 2.º nivel enfocado en Microsoft 365 (Outlook, Teams, SharePoint, OneDrive) y Windows 10/11.",
          "Gestión de identidades y accesos en Active Directory y Microsoft Entra ID, aplicando políticas de seguridad y permisos.",
          "Registro, priorización y seguimiento de tickets con trazabilidad, SLA y documentación para auditoría.",
          "Capacitaciones a usuarios finales sobre buenas prácticas de Microsoft y seguridad de la información, reduciendo incidentes recurrentes."
        ]
      }
    },
    {
      cargo: "IT Support Assistant",
      empresa: "Advanced Informática Ltda.",
      inicio: "2024-11",
      fim: "2025-09",
      tags: ["Azure", "PowerShell", "DNS", "Teams Phone"],
      itens: {
        pt: [
          "Administração de ambientes Microsoft 365 e Azure: licenças, usuários, máquinas virtuais, contas de armazenamento e segurança.",
          "Implantação de ambientes Modern Work, com migrações de e-mail e administração de Exchange, Teams e SharePoint.",
          "Gerenciamento de servidores DNS, Active Directory e identidades corporativas.",
          "Criação de scripts PowerShell para automação de processos administrativos.",
          "Monitoramento de telefonia corporativa (Teams) e controle de acesso via Remote Desktop."
        ],
        en: [
          "Administered Microsoft 365 and Azure environments: licenses, users, virtual machines, storage accounts and security settings.",
          "Deployed Modern Work environments, running email migrations and managing Exchange, Teams and SharePoint.",
          "Managed DNS servers, Active Directory and corporate identities.",
          "Wrote PowerShell scripts to automate administrative processes.",
          "Monitored corporate telephony (Teams) and managed access via Remote Desktop."
        ],
        es: [
          "Administración de entornos Microsoft 365 y Azure: licencias, usuarios, máquinas virtuales, cuentas de almacenamiento y seguridad.",
          "Implementación de entornos Modern Work, con migraciones de correo y administración de Exchange, Teams y SharePoint.",
          "Gestión de servidores DNS, Active Directory e identidades corporativas.",
          "Creación de scripts de PowerShell para automatizar procesos administrativos.",
          "Monitoreo de telefonía corporativa (Teams) y control de acceso vía Remote Desktop."
        ]
      }
    }
  ],

  // Os nomes oficiais ficam em inglês. `link`: URL da credencial (Microsoft Learn / Credly).
  certificacoes: [
    { codigo: "MS-102", nome: "Microsoft 365 Administrator Expert", nivel: "Expert", emissor: "Microsoft", data: "", link: "", cor: "#5c2e91",
      desc: { pt: "Implantação e gerenciamento de tenants Microsoft 365, identidade, segurança e compliance.", en: "Deploying and managing Microsoft 365 tenants, identity, security and compliance.", es: "Implementación y gestión de tenants de Microsoft 365, identidad, seguridad y cumplimiento." } },
    { codigo: "SC-300", nome: "Identity and Access Administrator Associate", nivel: "Associate", emissor: "Microsoft", data: "", link: "", cor: "#0f6cbd",
      desc: { pt: "Entra ID, autenticação, Conditional Access, PIM, governança de identidade e acesso a apps.", en: "Entra ID, authentication, Conditional Access, PIM, identity governance and app access.", es: "Entra ID, autenticación, Conditional Access, PIM, gobernanza de identidades y acceso a aplicaciones." } },
    { codigo: "MD-102", nome: "Endpoint Administrator Associate", nivel: "Associate", emissor: "Microsoft", data: "", link: "", cor: "#107c10",
      desc: { pt: "Intune, Autopilot, compliance, perfis de configuração, apps e proteção de endpoints.", en: "Intune, Autopilot, compliance, configuration profiles, apps and endpoint protection.", es: "Intune, Autopilot, cumplimiento, perfiles de configuración, aplicaciones y protección de endpoints." } },
    { codigo: "AZ-900", nome: "Azure Fundamentals", nivel: "Fundamentals", emissor: "Microsoft", data: "", link: "", cor: "#0078d4",
      desc: { pt: "Conceitos de nuvem, serviços principais do Azure, segurança, governança e custos.", en: "Cloud concepts, core Azure services, security, governance and cost management.", es: "Conceptos de nube, servicios principales de Azure, seguridad, gobernanza y costos." } },
    { codigo: "MS-900", nome: "Microsoft 365 Fundamentals", nivel: "Fundamentals", emissor: "Microsoft", data: "", link: "", cor: "#d83b01",
      desc: { pt: "Serviços, licenciamento, segurança e compliance do ecossistema Microsoft 365.", en: "Services, licensing, security and compliance across the Microsoft 365 ecosystem.", es: "Servicios, licenciamiento, seguridad y cumplimiento del ecosistema Microsoft 365." } },
    { codigo: "ACR", nome: "Acronis Cloud Tech Fundamentals", nivel: "Fundamentals", emissor: "Acronis", data: "", link: "", cor: "#4b6584",
      desc: { pt: "Fundamentos da plataforma Acronis Cyber Cloud, backup e proteção de dados.", en: "Acronis Cyber Cloud platform fundamentals, backup and data protection.", es: "Fundamentos de la plataforma Acronis Cyber Cloud, copias de seguridad y protección de datos." } }
  ],

  habilidades: [
    { grupo: { pt: "Cloud & Identidade", en: "Cloud & Identity", es: "Nube e Identidad" },
      itens: ["Microsoft Entra ID", "Active Directory", "MFA", "Conditional Access", "PIM", "SSPR", "Zero Trust", "Azure", "AWS", "GCP"] },
    { grupo: "Microsoft 365",
      itens: ["Exchange Online", "Teams", "SharePoint", "OneDrive", { pt: "Licenciamento", en: "Licensing", es: "Licenciamiento" }, { pt: "Migrações", en: "Migrations", es: "Migraciones" }] },
    { grupo: "Endpoint Management",
      itens: ["Microsoft Intune", "Windows Autopilot", "Compliance Policies", "Device Configuration", "App Deployment"] },
    { grupo: { pt: "Segurança & Compliance", en: "Security & Compliance", es: "Seguridad y Cumplimiento" },
      itens: ["Defender for Endpoint", "Defender for Office 365", "Defender for Identity", "Defender for Cloud Apps", "Purview DLP", "Sensitivity Labels"] },
    { grupo: { pt: "Automação & Dev", en: "Automation & Dev", es: "Automatización y Dev" },
      itens: ["PowerShell", "HTML", "CSS", "JavaScript", "Java", "SQL"] }
  ],

  // Barras de proficiência (0–100). Ajuste à vontade.
  proficiencia: [
    { nivel: 92, nome: { pt: "Administração Microsoft 365", en: "Microsoft 365 Administration", es: "Administración de Microsoft 365" } },
    { nivel: 88, nome: { pt: "Identidade e Acesso (Entra ID)", en: "Identity & Access (Entra ID)", es: "Identidad y Acceso (Entra ID)" } },
    { nivel: 85, nome: { pt: "Gestão de Endpoints (Intune)", en: "Endpoint Management (Intune)", es: "Gestión de Endpoints (Intune)" } },
    { nivel: 78, nome: { pt: "Segurança (Defender / Purview)", en: "Security (Defender / Purview)", es: "Seguridad (Defender / Purview)" } },
    { nivel: 72, nome: "PowerShell" }
  ],

  // status: "andamento" ou "concluido"
  formacao: [
    { status: "andamento", instituicao: "PUC-PR",
      curso: { pt: "Pós-graduação em Arquitetura de Soluções Digitais", en: "Graduate Specialization in Digital Solutions Architecture", es: "Posgrado en Arquitectura de Soluciones Digitales" },
      periodo: { pt: "Previsão de conclusão: jun/2027", en: "Expected completion: Jun 2027", es: "Finalización prevista: jun. 2027" } },
    { status: "andamento", instituicao: "Anhanguera",
      curso: { pt: "Gestão de TI", en: "IT Management", es: "Gestión de TI" },
      periodo: { pt: "jun/2026 – dez/2028 (previsão)", en: "Jun 2026 – Dec 2028 (expected)", es: "jun. 2026 – dic. 2028 (previsto)" } },
    { status: "concluido", instituicao: "Universidade São Judas Tadeu (USJT)",
      curso: { pt: "Bacharelado em Ciência da Computação", en: "Bachelor's Degree in Computer Science", es: "Licenciatura en Ciencias de la Computación" },
      periodo: { pt: "Concluído em jun/2026", en: "Completed Jun 2026", es: "Finalizado en jun. 2026" } }
  ],

  // Destaques da "Central de mensagens" (sino no topo)
  novidades: [
    { titulo: { pt: "Certificação MS-102 conquistada", en: "MS-102 certification earned", es: "Certificación MS-102 obtenida" }, detalhe: "Microsoft 365 Administrator Expert" },
    { titulo: { pt: "Graduação concluída", en: "Bachelor's degree completed", es: "Licenciatura finalizada" }, detalhe: { pt: "Ciência da Computação · USJT", en: "Computer Science · USJT", es: "Ciencias de la Computación · USJT" } },
    { titulo: { pt: "Pós-graduação em andamento", en: "Graduate program in progress", es: "Posgrado en curso" }, detalhe: { pt: "Arquitetura de Soluções Digitais · PUC-PR", en: "Digital Solutions Architecture · PUC-PR", es: "Arquitectura de Soluciones Digitales · PUC-PR" } }
  ],

  /* -------------------------------------------------------------------
   *  RECOMENDAÇÕES DO LINKEDIN
   *  Copie o texto de: linkedin.com/in/mariaeasantos → "Recomendações" → "Recebidas"
   *  O texto pode ficar no idioma original (string) ou traduzido ({ pt, en, es }).
   *  { nome: "Nome", cargo: "Cargo · Empresa",
   *    relacao: { pt: "Trabalhou com Maria na mesma equipe", en: "Worked with Maria on the same team", es: "Trabajó con Maria en el mismo equipo" },
   *    data: "2026-05", texto: "Texto...", linkedin: "https://..." }
   * ----------------------------------------------------------------- */
  recomendacoes: [
  ]
};
