import type { Locale } from "@/lib/i18n";
import type {
  CaseBlueprint,
  FaqItem,
  ProcessStage,
  ServiceItem,
} from "./content";
import {
  CASE_BLUEPRINTS as CASE_BLUEPRINTS_ES,
  FAQS as FAQS_ES,
  PRINCIPLES as PRINCIPLES_ES,
  PROCESS_STAGES as PROCESS_STAGES_ES,
  SERVICES as SERVICES_ES,
  TECH_STACK as TECH_STACK_ES,
} from "./content";

export const MARQUEE_ITEMS: Record<Locale, readonly string[]> = {
  es: [
    "Software a medida",
    "Automatización e IA",
    "Cloud y APIs",
    "Apps móviles",
    "Diseño UX/UI",
    "Consultoría",
  ],
  en: [
    "Custom software",
    "Automation & AI",
    "Cloud & APIs",
    "Mobile apps",
    "UX/UI design",
    "Consulting",
  ],
};

export interface HomeSectionCopy {
  marqueeLabel: string;
  services: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    description: string;
    catalogLink: string;
    footerPrompt: string;
    footerCta: string;
    footerWhatsappMsg: string;
    deliverablesLabel: string;
    idealForLabel: string;
    bookBtn: string;
    whatsappBtn: string;
    detailLink: string;
  };
  approach: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    titleEnd: string;
    description: string;
  };
  cases: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    description: string;
    viewModeLabel: string;
    carouselBtn: string;
    gridBtn: string;
    prevLabel: string;
    nextLabel: string;
    visibleCount: (n: number) => string;
    dragHint: string;
    goToSlide: (n: number) => string;
    readBlueprint: string;
    empty: string;
    modalCloseLabel: string;
    modalDurationPrefix: string;
    modalChallenge: string;
    modalArchitecture: string;
    modalImpact: string;
    modalBookBtn: string;
    modalWhatsappBtn: string;
    modalWhatsappMsg: (title: string) => string;
  };
  method: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    titleEnd: string;
    description: string;
    stagePrefix: string;
  };
  stack: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    description: string;
  };
  faq: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    titleEnd: string;
    description: string;
  };
  contact: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    titleEnd: string;
    description: string;
    orEmail: string;
    copied: string;
    copyError: string;
    openMail: string;
    copyAria: (email: string) => string;
    calEyebrow: string;
    calTitle: string;
    calDesc: string;
    calCta: string;
    waEyebrow: string;
    waTitle: string;
    waDesc: string;
    waCta: string;
  };
  footer: {
    editionLocation: string;
    taglineStart: string;
    taglineAccent: string;
    taglineEnd: string;
    bookBtn: string;
    servicesHeading: string;
    siteHeading: string;
    contactHeading: string;
    links: {
      home: string;
      catalog: string;
      cases: string;
      method: string;
      faq: string;
    };
    rights: string;
    privacy: string;
    terms: string;
  };
  whatsappFloat: {
    ariaLabel: string;
    label: string;
    defaultMsg: string;
  };
}

export const HOME_COPY: Record<Locale, HomeSectionCopy> = {
  es: {
    marqueeLabel: "Especialidades de nyuk.hub",
    services: {
      eyebrow: "Qué construimos",
      titleStart: "Software y automatización para escalar tus",
      titleAccent: "ventas y operación",
      description:
        "Creamos webs, sistemas internos, apps y flujos con IA listos para usar. Abre cada opción para ver qué entregamos y en cuánto tiempo.",
      catalogLink: "Ver todos los servicios",
      footerPrompt: "¿No sabes qué necesitas primero? Te ayudamos en 30 minutos gratis.",
      footerCta: "Escribir por WhatsApp",
      footerWhatsappMsg:
        "Hola nyuk.hub, quiero que me orienten sobre qué solución conviene más para mi empresa.",
      deliverablesLabel: "Qué te entregamos",
      idealForLabel: "Ideal si tu empresa",
      bookBtn: "Agendar llamada gratis",
      whatsappBtn: "Cotizar por WhatsApp",
      detailLink: "Ver detalle",
    },
    approach: {
      eyebrow: "Enfoque",
      titleStart: "Menos ruido. Más",
      titleAccent: "sistemas",
      titleEnd: "que funcionan.",
      description:
        "Trabajamos directo contigo: estrategia clara, ingeniería limpia y diseño que se entiende a la primera.",
    },
    cases: {
      eyebrow: "Casos de estudio",
      titleStart: "Soluciones listas para tu",
      titleAccent: "industria",
      description:
        "Arquitecturas reales que adaptamos a tu empresa. Desliza o cambia a cuadrícula para revisar cada caso.",
      viewModeLabel: "Vista de casos",
      carouselBtn: "Carrusel",
      gridBtn: "Cuadrícula",
      prevLabel: "Caso anterior",
      nextLabel: "Siguiente caso",
      visibleCount: (n) => `${n} casos`,
      dragHint: "Arrastra o usa las flechas",
      goToSlide: (n) => `Ir al caso ${n}`,
      readBlueprint: "Ver caso",
      empty: "Aún no hay casos publicados.",
      modalCloseLabel: "Cerrar",
      modalDurationPrefix: "Plazo estimado:",
      modalChallenge: "El reto",
      modalArchitecture: "La solución",
      modalImpact: "Resultados esperados",
      modalBookBtn: "Quiero algo similar",
      modalWhatsappBtn: "Hablar por WhatsApp",
      modalWhatsappMsg: (title) =>
        `Hola nyuk.hub, vi el caso "${title}" y quiero evaluar algo similar para mi empresa.`,
    },
    method: {
      eyebrow: "Proceso",
      titleStart: "De la idea a",
      titleAccent: "producción",
      titleEnd: "en cuatro pasos.",
      description:
        "Cada etapa cierra con un entregable concreto validado por tu equipo.",
      stagePrefix: "PASO",
    },
    stack: {
      eyebrow: "Tecnología",
      titleStart: "Herramientas sólidas y",
      titleAccent: "mantenibles",
      description:
        "Usamos tecnologías probadas para que tu proyecto nunca quede atado a un proveedor.",
    },
    faq: {
      eyebrow: "Preguntas frecuentes",
      titleStart: "Todo claro desde el",
      titleAccent: "primer",
      titleEnd: "día.",
      description:
        "Si necesitas revisar seguridad, cumplimiento o integraciones, lo vemos en la primera llamada.",
    },
    contact: {
      eyebrow: "Siguiente paso",
      titleStart: "Reserva tu reunión de 30 min y sal con un",
      titleAccent: "plan claro",
      titleEnd: "",
      description:
        "Revisamos tu idea, te decimos qué conviene construir primero, cuánto tarda y cómo empezar — sin compromiso.",
      orEmail: "O escríbenos directo a",
      copied: "Copiado",
      copyError: "No se pudo copiar",
      openMail: "Abrir correo",
      copyAria: (email) => `Copiar correo ${email}`,
      calEyebrow: "Agenda gratis",
      calTitle: "Reservar videollamada",
      calDesc: "30 minutos para definir alcance, tiempos y presupuesto estimado.",
      calCta: "Elegir día y hora",
      waEyebrow: "Respuesta rápida",
      waTitle: "Escribir por WhatsApp",
      waDesc: "Mándanos un mensaje corto con tu reto y te respondemos directo.",
      waCta: "Abrir chat",
    },
    footer: {
      editionLocation: "LATAM · Remoto Global",
      taglineStart: "Ingeniería y diseño",
      taglineAccent: "con criterio",
      taglineEnd: "para empresas que avanzan.",
      bookBtn: "Reservar llamada",
      servicesHeading: "Servicios",
      siteHeading: "Sitio",
      contactHeading: "Contacto",
      links: {
        home: "Inicio",
        catalog: "Catálogo",
        cases: "Casos",
        method: "Proceso",
        faq: "Preguntas",
      },
      rights: "Todos los derechos reservados.",
      privacy: "Privacidad",
      terms: "Términos",
    },
    whatsappFloat: {
      ariaLabel: "Contactar a nyuk.hub por WhatsApp",
      label: "WhatsApp",
      defaultMsg:
        "Hola equipo de nyuk.hub, quiero conversar sobre un proyecto para mi empresa.",
    },
  },
  en: {
    marqueeLabel: "nyuk.hub specialties",
    services: {
      eyebrow: "What we build",
      titleStart: "Software & automation to grow your",
      titleAccent: "sales and ops",
      description:
        "We build websites, internal systems, mobile apps, and AI workflows ready to launch. Open each option to see deliverables and timelines.",
      catalogLink: "See all services",
      footerPrompt: "Not sure where to start? We'll map it out in 30 free minutes.",
      footerCta: "Chat on WhatsApp",
      footerWhatsappMsg:
        "Hi nyuk.hub, I'd like guidance on which solution fits my company best.",
      deliverablesLabel: "What you get",
      idealForLabel: "Ideal if you",
      bookBtn: "Book a free call",
      whatsappBtn: "Quote on WhatsApp",
      detailLink: "See details",
    },
    approach: {
      eyebrow: "Approach",
      titleStart: "Less noise. More",
      titleAccent: "systems",
      titleEnd: "that work.",
      description:
        "We work directly with you: clear strategy, clean engineering, and intuitive design.",
    },
    cases: {
      eyebrow: "Case studies",
      titleStart: "Solutions built for your",
      titleAccent: "industry",
      description:
        "Real architectures we adapt to your business. Swipe or switch to grid view to inspect each case.",
      viewModeLabel: "Case view",
      carouselBtn: "Carousel",
      gridBtn: "Grid",
      prevLabel: "Previous case",
      nextLabel: "Next case",
      visibleCount: (n) => `${n} cases`,
      dragHint: "Drag or use arrows",
      goToSlide: (n) => `Go to case ${n}`,
      readBlueprint: "View case",
      empty: "No cases published yet.",
      modalCloseLabel: "Close",
      modalDurationPrefix: "Estimated timeline:",
      modalChallenge: "Challenge",
      modalArchitecture: "Solution",
      modalImpact: "Expected impact",
      modalBookBtn: "Build something similar",
      modalWhatsappBtn: "Chat on WhatsApp",
      modalWhatsappMsg: (title) =>
        `Hi nyuk.hub, I saw the "${title}" case and want to explore something similar.`,
    },
    method: {
      eyebrow: "Process",
      titleStart: "From idea to",
      titleAccent: "production",
      titleEnd: "in four steps.",
      description:
        "Every stage closes with a concrete deliverable validated by your team.",
      stagePrefix: "STEP",
    },
    stack: {
      eyebrow: "Tech stack",
      titleStart: "Proven, maintainable",
      titleAccent: "tools",
      description:
        "We choose solid technologies so your product is never locked in.",
    },
    faq: {
      eyebrow: "FAQ",
      titleStart: "Clear from day",
      titleAccent: "one",
      titleEnd: ".",
      description:
        "Security, compliance, or integration requirements? We cover them on the first call.",
    },
    contact: {
      eyebrow: "Next step",
      titleStart: "Book a 30-min call and leave with a",
      titleAccent: "clear plan",
      titleEnd: "",
      description:
        "We review your idea, tell you what to build first, how long it takes, and how to start — no strings attached.",
      orEmail: "Or email us at",
      copied: "Copied",
      copyError: "Could not copy",
      openMail: "Open email",
      copyAria: (email) => `Copy email ${email}`,
      calEyebrow: "Free calendar",
      calTitle: "Book a video call",
      calDesc: "30 minutes to align on scope, timeline, and estimated budget.",
      calCta: "Pick day & time",
      waEyebrow: "Fast reply",
      waTitle: "Message on WhatsApp",
      waDesc: "Send us a quick message about your goal and we'll reply fast.",
      waCta: "Open chat",
    },
    footer: {
      editionLocation: "LATAM · Global Remote",
      taglineStart: "Engineering and design",
      taglineAccent: "built right",
      taglineEnd: "for growing companies.",
      bookBtn: "Book a call",
      servicesHeading: "Services",
      siteHeading: "Site",
      contactHeading: "Contact",
      links: {
        home: "Home",
        catalog: "Catalog",
        cases: "Cases",
        method: "Process",
        faq: "FAQ",
      },
      rights: "All rights reserved.",
      privacy: "Privacy",
      terms: "Terms",
    },
    whatsappFloat: {
      ariaLabel: "Contact nyuk.hub on WhatsApp",
      label: "WhatsApp",
      defaultMsg:
        "Hi nyuk.hub team, I'd like to talk about a project for my company.",
    },
  },
};

const SERVICES_EN: ServiceItem[] = [
  {
    id: "software-web",
    index: "01",
    shortTitle: "Software & Web",
    title: "Custom software & web development",
    category: "Product engineering",
    summary:
      "Web platforms, lightweight ERPs, B2B portals, SaaS products, and internal systems built for real operations.",
    description:
      "We design and build fast, secure, maintainable business applications based on your real workflows — not rigid templates.",
    deliverables: [
      "Multi-role SaaS platforms and B2B portals",
      "Internal systems, executive dashboards, and ops panels",
      "High-performance corporate websites with technical SEO",
      "Technical documentation, automated tests, and clean handover",
    ],
    idealFor:
      "Companies that outgrew spreadsheets or need to digitize a core service.",
    timeline: "4 to 12 weeks",
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
    whatsappPrompt:
      "Hi nyuk.hub, I'm interested in quoting a custom software or web platform project.",
  },
  {
    id: "automatizacion-ia",
    index: "02",
    shortTitle: "Automation & AI",
    title: "Automation & applied AI for business",
    category: "Intelligent efficiency",
    summary:
      "Conversational agents, automated workflows, document processing, and internal assistants connected to your data.",
    description:
      "We integrate AI with an ROI mindset: fewer repetitive manual tasks, faster replies, and decisions grounded in your own data.",
    deliverables: [
      "Support, sales, and internal ops copilots and agents",
      "Process orchestration across CRM, ERP, email, and WhatsApp",
      "Automated extraction and classification of documents & invoices",
      "Private RAG systems with permissions and audit trails",
    ],
    idealFor:
      "Sales, legal, finance, or operations teams handling high volumes of manual work.",
    timeline: "2 to 6 weeks",
    stack: ["OpenAI / Gemini", "Python", "n8n", "Webhooks", "Vector DB"],
    whatsappPrompt:
      "Hi nyuk.hub, I'd like to explore process automation and applied AI for my company.",
  },
  {
    id: "cloud-apis",
    index: "03",
    shortTitle: "Cloud & APIs",
    title: "Cloud, architecture & API integrations",
    category: "Infrastructure & data",
    summary:
      "Scalable cloud architectures, secure APIs, and reliable real-time sync between your platforms.",
    description:
      "We connect your tools so data flows cleanly without duplicates or outages, keeping cloud costs under control.",
    deliverables: [
      "Documented, versioned REST / GraphQL API design",
      "ERP, payment gateway, CRM, and logistics integrations",
      "Cloud migration & optimization (AWS / GCP / Vercel)",
      "CI/CD, monitoring, alerting, and automated backups",
    ],
    idealFor:
      "Organizations with disconnected systems, bottlenecks, or growth plans.",
    timeline: "3 to 8 weeks",
    stack: ["AWS", "Vercel", "Docker", "PostgreSQL", "Redis", "REST / GraphQL"],
    whatsappPrompt:
      "Hi nyuk.hub, I need help with cloud architecture or API integrations.",
  },
  {
    id: "apps-ux-ui",
    index: "04",
    shortTitle: "Apps & UX/UI",
    title: "Mobile apps & digital product (UX/UI)",
    category: "Design & mobility",
    summary:
      "iOS and Android apps, design systems, and crisp digital experiences that convert.",
    description:
      "We turn complex workflows into clear, memorable interfaces. We prototype before writing code so every screen has a purpose.",
    deliverables: [
      "Cross-platform mobile apps (iOS & Android) ready for stores",
      "UX research, information architecture, and interactive prototypes",
      "Scalable design systems (tokens & component library)",
      "Product redesign focused on clarity and conversion",
    ],
    idealFor:
      "Companies launching a new digital product or improving an existing app.",
    timeline: "5 to 12 weeks",
    stack: ["React Native", "Expo", "Figma", "TypeScript", "Design Systems"],
    whatsappPrompt:
      "Hi nyuk.hub, I'd like to discuss a mobile app or UX/UI design project.",
  },
  {
    id: "consultoria-transformacion",
    index: "05",
    shortTitle: "Tech Consulting",
    title: "Technology consulting & strategy",
    category: "Executive strategy",
    summary:
      "Technical audits, roadmap definition, stack selection, and fractional CTO guidance.",
    description:
      "We help leadership make clear technology decisions without noise or over-engineering.",
    deliverables: [
      "Architecture, security, and technical debt audit",
      "Impact-prioritized digital transformation roadmap",
      "Vendor evaluation, cloud FinOps, and target architecture",
      "Executive guidance and mentoring for internal teams",
    ],
    idealFor:
      "CEOs, COOs, and leaders needing senior technical direction before investing.",
    timeline: "2 to 4 weeks (audit) / monthly retainer",
    stack: ["Architecture Review", "Roadmapping", "FinOps", "Security", "Fractional CTO"],
    whatsappPrompt:
      "Hi nyuk.hub, I'd like to schedule a technology consulting session.",
  },
];

const PRINCIPLES_EN = [
  {
    index: "01",
    title: "Business first",
    description:
      "Every module, integration, and automation maps to a real operational or commercial outcome.",
  },
  {
    index: "02",
    title: "Clean architecture",
    description:
      "Clear interfaces and typed, documented code your own team can maintain.",
  },
  {
    index: "03",
    title: "Weekly progress",
    description:
      "Visible builds on staging every week, direct access to engineers, zero surprises.",
  },
] as const;

const CASE_BLUEPRINTS_EN: CaseBlueprint[] = [
  {
    id: "operacion-b2b",
    index: "01",
    sector: "Distribution & Logistics",
    category: "Custom software",
    title: "B2B ordering & real-time inventory portal",
    summary:
      "Unified catalogs, customer pricing, and live dispatch tracking synced to the ERP.",
    challenge:
      "Sales teams handled orders by email and spreadsheets, causing delays and stock errors.",
    architecture:
      "Next.js portal with role-based auth, ERP API middleware, caching, and WhatsApp notifications.",
    impact: [
      "Fewer manual reworks in order capture",
      "24/7 self-service access to invoices and shipping status",
      "End-to-end order traceability",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "ERP API", "WhatsApp API"],
    duration: "8 weeks",
  },
  {
    id: "triaje-ia",
    index: "02",
    sector: "Financial & Legal",
    category: "Automation & AI",
    title: "Document assistant & intake automation",
    summary:
      "Automated request triage, PDF extraction, and draft responses for human review.",
    challenge:
      "Analysts spent hours reading emails and pulling fields from attachments.",
    architecture:
      "Secure ingestion pipeline with structured LLM extraction, private RAG, and CRM sync.",
    impact: [
      "Instant initial response 24/7",
      "Structured extraction with human review",
      "Direct CRM sync and audit log",
    ],
    stack: ["Python", "LLMs / RAG", "n8n", "CRM Sync", "Webhooks"],
    duration: "5 weeks",
  },
  {
    id: "ecosistema-cloud",
    index: "03",
    sector: "Retail & Multi-branch",
    category: "Cloud & APIs",
    title: "Cloud integration layer for omnichannel sales",
    summary:
      "Reliable sync between e-commerce, POS, e-invoicing, and delivery.",
    challenge:
      "Disconnected channels caused overselling and accounting mismatches during peak sales.",
    architecture:
      "Event-driven architecture with retry queues, idempotent APIs, and real-time monitoring.",
    impact: [
      "Consistent inventory across physical and online channels",
      "Eliminated silent drops with queues and alerts",
      "Unified executive reporting",
    ],
    stack: ["Node.js", "AWS / Vercel", "Redis", "Queues", "Observability"],
    duration: "7 weeks",
  },
  {
    id: "app-campo",
    index: "04",
    sector: "Field Operations & Energy",
    category: "Apps & UX/UI",
    title: "Offline-first field inspection mobile app",
    summary:
      "UX/UI and mobile app with photo capture, signatures, and deferred sync.",
    challenge:
      "Paper reports slowed down warranty tracking and job closeouts.",
    architecture:
      "React Native app with encrypted local storage, sync queue, and web console.",
    impact: [
      "Standardized work-order closeouts from the field",
      "Clean one-handed interface for outdoor use",
      "Automated PDF client reports",
    ],
    stack: ["React Native", "Expo", "Figma", "TypeScript", "Cloud Storage"],
    duration: "10 weeks",
  },
];

const PROCESS_STAGES_EN: ProcessStage[] = [
  {
    index: "01",
    title: "Discovery",
    duration: "Week 1",
    description:
      "We align business goals, workflows, and priorities in short sessions.",
    output: "Scope + phased proposal",
  },
  {
    index: "02",
    title: "Architecture & UX",
    duration: "Weeks 2–3",
    description:
      "System design, integrations, and clickable prototypes before coding.",
    output: "Technical plan + prototype",
  },
  {
    index: "03",
    title: "Build",
    duration: "Weeks 3–N",
    description:
      "Weekly sprints with verifiable staging builds and continuous QA.",
    output: "Working software every week",
  },
  {
    index: "04",
    title: "Launch & scale",
    duration: "Go-live",
    description:
      "Safe production rollout, monitoring, documentation, and handover.",
    output: "Live system + full ownership",
  },
];

const TECH_STACK_EN = [
  {
    group: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Figma", "Design Systems"],
  },
  {
    group: "Mobile",
    items: ["React Native", "Expo", "iOS / Android", "Offline-first", "Push"],
  },
  {
    group: "Backend & Data",
    items: ["Node.js", "Python", "PostgreSQL", "Redis", "REST / GraphQL", "Webhooks"],
  },
  {
    group: "AI & Cloud",
    items: ["OpenAI / Gemini", "RAG & Agents", "n8n", "Vercel", "AWS / GCP", "Docker"],
  },
] as const;

const FAQS_EN: FaqItem[] = [
  {
    id: "empezar",
    question: "How do we start a project with nyuk.hub?",
    answer:
      "A 30-minute video call or a quick WhatsApp message. We review your goal and send a clear phased proposal within days.",
  },
  {
    id: "propiedad",
    question: "Does my company own the source code and designs?",
    answer:
      "Yes, 100%. You receive the repository, Figma files, credentials, and documentation to operate independently.",
  },
  {
    id: "integraciones",
    question: "Can you integrate with our ERP, CRM, or current systems?",
    answer:
      "Yes. We build APIs and integration layers connecting modern apps with existing ERPs, CRMs, billing, payments, and WhatsApp Business.",
  },
  {
    id: "modalidades",
    question: "Do you work fixed-scope or on monthly retainers?",
    answer:
      "Both: milestone-based fixed-scope projects and ongoing monthly squads for continuous growth and support.",
  },
  {
    id: "tiempos",
    question: "How soon will we see concrete results?",
    answer:
      "Audits and focused automations deliver value in 2 to 4 weeks. Larger platforms ship weekly so you validate real progress.",
  },
];

export function getLocalizedContent(locale: Locale) {
  return {
    services: locale === "en" ? SERVICES_EN : SERVICES_ES,
    principles: locale === "en" ? PRINCIPLES_EN : PRINCIPLES_ES,
    cases: locale === "en" ? CASE_BLUEPRINTS_EN : CASE_BLUEPRINTS_ES,
    process: locale === "en" ? PROCESS_STAGES_EN : PROCESS_STAGES_ES,
    techStack: locale === "en" ? TECH_STACK_EN : TECH_STACK_ES,
    faqs: locale === "en" ? FAQS_EN : FAQS_ES,
  };
}
