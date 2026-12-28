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
    "Automatización & IA",
    "Cloud & APIs",
    "Apps móviles & UX/UI",
    "Consultoría tecnológica",
    "Entregas semanales",
  ],
  en: [
    "Custom software",
    "Automation & AI",
    "Cloud & APIs",
    "Mobile apps & UX/UI",
    "Tech consulting",
    "Weekly deliveries",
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
    marqueeLabel: "Especialidades y ritmo de trabajo",
    services: {
      eyebrow: "01 / CAPACIDADES & SERVICIOS",
      titleStart: "Cinco disciplinas para construir, automatizar y escalar tu",
      titleAccent: "operación",
      description:
        "Desde una automatización puntual hasta la arquitectura completa de tu plataforma empresarial. Explora cada línea o solicita un diagnóstico directo.",
      catalogLink: "Ver catálogo detallado",
      footerPrompt:
        "¿No sabes por cuál línea empezar? Te orientamos en 30 minutos.",
      footerCta: "Conversar por WhatsApp",
      footerWhatsappMsg:
        "Hola nyuk.hub, quiero que me orienten sobre qué solución tecnológica conviene más para mi empresa.",
      deliverablesLabel: "Entregables clave",
      idealForLabel: "Ideal para",
      bookBtn: "Agendar este servicio",
      whatsappBtn: "Consultar por WhatsApp",
      detailLink: "Ver detalle",
    },
    approach: {
      eyebrow: "02 / ENFOQUE EDITORIAL",
      titleStart: "Menos ruido técnico. Más",
      titleAccent: "sistemas",
      titleEnd: "que hacen crecer el negocio.",
      description:
        "Muchas agencias entregan código que nadie entiende o promesas difíciles de medir. En nyuk.hub trabajamos como tu socio técnico: claridad en la estrategia, rigor en la ingeniería y diseño que eleva la percepción de tu empresa.",
    },
    cases: {
      eyebrow: "03 / MODELOS DE IMPLEMENTACIÓN",
      titleStart: "Blueprints listos para adaptar a tu",
      titleAccent: "industria",
      description:
        "Ejemplos representativos de las arquitecturas y soluciones que construimos. Desliza el carrusel o cambia a cuadrícula para inspeccionar cada blueprint.",
      viewModeLabel: "Modo de visualización de casos",
      carouselBtn: "Carrusel",
      gridBtn: "Cuadrícula",
      prevLabel: "Caso anterior",
      nextLabel: "Siguiente caso",
      visibleCount: (n) => `${n} blueprints visibles`,
      dragHint: "Arrastra o usa las flechas para explorar",
      goToSlide: (n) => `Ir al slide ${n}`,
      readBlueprint: "Leer blueprint",
      empty: "Aún no hay modelos de implementación publicados.",
      modalCloseLabel: "Cerrar caso de estudio",
      modalDurationPrefix: "Modelo de implementación · Duración típica:",
      modalChallenge: "El reto operativo",
      modalArchitecture: "Arquitectura propuesta",
      modalImpact: "Impacto esperado en negocio",
      modalBookBtn: "Agendar un caso similar",
      modalWhatsappBtn: "Hablar por WhatsApp",
      modalWhatsappMsg: (title) =>
        `Hola nyuk.hub, vi el blueprint "${title}" y quiero evaluar algo similar para mi empresa.`,
    },
    method: {
      eyebrow: "04 / CÓMO TRABAJAMOS",
      titleStart: "De la conversación a",
      titleAccent: "producción",
      titleEnd: "en cuatro fases claras.",
      description:
        "Sin procesos eternos ni sorpresas de alcance. Cada etapa cierra con un entregable concreto y validado por tu equipo.",
      stagePrefix: "FASE",
    },
    stack: {
      eyebrow: "05 / ECOSISTEMA TÉCNICO",
      titleStart: "Tecnología probada, moderna y",
      titleAccent: "mantenible",
      description:
        "Elegimos herramientas sólidas con gran ecosistema para que tu producto no quede atado a tecnologías oscuras.",
    },
    faq: {
      eyebrow: "06 / PREGUNTAS FRECUENTES",
      titleStart: "Todo claro desde el",
      titleAccent: "primer",
      titleEnd: "día.",
      description:
        "Si tu empresa tiene requerimientos específicos de seguridad, cumplimiento o integración, lo revisamos directo en la sesión de diagnóstico.",
    },
    contact: {
      eyebrow: "07 / SIGUIENTE PASO",
      titleStart: "Construyamos la próxima",
      titleAccent: "ventaja",
      titleEnd: "tecnológica de tu empresa.",
      description:
        "Elige el canal que prefieras: agenda una videollamada de 30 minutos directamente en nuestro calendario o escríbenos por WhatsApp para una conversación ágil.",
      orEmail: "O escríbenos a",
      copied: "Copiado",
      copyError: "No se pudo copiar",
      openMail: "Abrir correo",
      copyAria: (email) => `Copiar correo electrónico ${email}`,
      calEyebrow: "Canal 01 · Agenda",
      calTitle: "Agendar en calendario",
      calDesc:
        "Sesión estratégica de 30 min para revisar alcance, tiempos y enfoque técnico recomendado.",
      calCta: "Elegir horario",
      waEyebrow: "Canal 02 · Directo",
      waTitle: "Escribir por WhatsApp",
      waDesc:
        "Cuéntanos en dos líneas qué necesitas resolver y te respondemos con los siguientes pasos.",
      waCta: "Abrir chat",
    },
    footer: {
      editionLocation: "EDICIÓN 2026 · LATAM · Remoto Global",
      taglineStart: "Tecnología con",
      taglineAccent: "claridad editorial",
      taglineEnd: "para empresas que deciden avanzar.",
      bookBtn: "Reservar agenda",
      servicesHeading: "Servicios",
      siteHeading: "Sitio",
      contactHeading: "Contacto directo",
      links: {
        home: "Inicio",
        catalog: "Catálogo completo",
        cases: "Casos representativos",
        method: "Metodología",
        faq: "Preguntas frecuentes",
      },
      rights: "Todos los derechos reservados.",
      privacy: "Privacidad",
      terms: "Términos",
    },
    whatsappFloat: {
      ariaLabel: "Contactar a nyuk.hub por WhatsApp",
      label: "WhatsApp",
      defaultMsg:
        "Hola equipo de nyuk.hub, me gustaría conversar sobre una solución tecnológica para mi empresa.",
    },
  },
  en: {
    marqueeLabel: "Specialties and delivery cadence",
    services: {
      eyebrow: "01 / CAPABILITIES & SERVICES",
      titleStart: "Five disciplines to build, automate, and scale your",
      titleAccent: "operations",
      description:
        "From a focused automation to the full architecture of your business platform. Explore each line or request a direct diagnosis.",
      catalogLink: "View detailed catalog",
      footerPrompt:
        "Not sure where to start? We'll point you in the right direction in 30 minutes.",
      footerCta: "Chat on WhatsApp",
      footerWhatsappMsg:
        "Hi nyuk.hub, I'd like guidance on which tech solution makes the most sense for my company.",
      deliverablesLabel: "Key deliverables",
      idealForLabel: "Best suited for",
      bookBtn: "Book this service",
      whatsappBtn: "Ask on WhatsApp",
      detailLink: "See details",
    },
    approach: {
      eyebrow: "02 / EDITORIAL APPROACH",
      titleStart: "Less technical noise. More",
      titleAccent: "systems",
      titleEnd: "that grow the business.",
      description:
        "Too many agencies ship code nobody understands or promises that are hard to measure. At nyuk.hub we work as your technical partner: clear strategy, rigorous engineering, and design that elevates your brand.",
    },
    cases: {
      eyebrow: "03 / IMPLEMENTATION MODELS",
      titleStart: "Blueprints ready to adapt to your",
      titleAccent: "industry",
      description:
        "Representative examples of the architectures and systems we build. Swipe the carousel or switch to grid view to inspect each blueprint.",
      viewModeLabel: "Case studies view mode",
      carouselBtn: "Carousel",
      gridBtn: "Grid",
      prevLabel: "Previous case",
      nextLabel: "Next case",
      visibleCount: (n) => `${n} blueprints visible`,
      dragHint: "Drag or use arrows to explore",
      goToSlide: (n) => `Go to slide ${n}`,
      readBlueprint: "Read blueprint",
      empty: "No implementation blueprints published yet.",
      modalCloseLabel: "Close case study",
      modalDurationPrefix: "Implementation model · Typical timeline:",
      modalChallenge: "The operational challenge",
      modalArchitecture: "Proposed architecture",
      modalImpact: "Expected business impact",
      modalBookBtn: "Book a similar case",
      modalWhatsappBtn: "Chat on WhatsApp",
      modalWhatsappMsg: (title) =>
        `Hi nyuk.hub, I saw the blueprint "${title}" and want to explore something similar for my company.`,
    },
    method: {
      eyebrow: "04 / HOW WE WORK",
      titleStart: "From conversation to",
      titleAccent: "production",
      titleEnd: "in four clear phases.",
      description:
        "No endless cycles or scope surprises. Every stage closes with a concrete deliverable validated by your team.",
      stagePrefix: "PHASE",
    },
    stack: {
      eyebrow: "05 / TECH ECOSYSTEM",
      titleStart: "Proven, modern, and",
      titleAccent: "maintainable",
      description:
        "We pick rock-solid tools with strong ecosystems so your product is never locked into obscure tech.",
    },
    faq: {
      eyebrow: "06 / FREQUENTLY ASKED QUESTIONS",
      titleStart: "Everything clear from day",
      titleAccent: "one",
      titleEnd: ".",
      description:
        "If your company has specific security, compliance, or integration requirements, we review them directly in the discovery session.",
    },
    contact: {
      eyebrow: "07 / NEXT STEP",
      titleStart: "Let's build your company's next",
      titleAccent: "technical",
      titleEnd: "advantage.",
      description:
        "Pick the channel that works best for you: book a 30-minute video call on our calendar or message us on WhatsApp for a quick conversation.",
      orEmail: "Or email us at",
      copied: "Copied",
      copyError: "Could not copy",
      openMail: "Open email",
      copyAria: (email) => `Copy email address ${email}`,
      calEyebrow: "Channel 01 · Calendar",
      calTitle: "Book a call",
      calDesc:
        "30-minute strategy session to review scope, timeline, and recommended technical approach.",
      calCta: "Pick a time",
      waEyebrow: "Channel 02 · Direct",
      waTitle: "Message on WhatsApp",
      waDesc:
        "Tell us in two lines what you need to solve and we'll reply with the next steps.",
      waCta: "Open chat",
    },
    footer: {
      editionLocation: "2026 EDITION · LATAM · Global Remote",
      taglineStart: "Technology with",
      taglineAccent: "editorial clarity",
      taglineEnd: "for companies ready to move forward.",
      bookBtn: "Book a call",
      servicesHeading: "Services",
      siteHeading: "Site",
      contactHeading: "Direct contact",
      links: {
        home: "Home",
        catalog: "Full catalog",
        cases: "Case blueprints",
        method: "Methodology",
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
        "Hi nyuk.hub team, I'd like to talk about a technology solution for my company.",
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
      "Web platforms, lightweight ERPs, B2B portals, SaaS products, and internal systems built to sustain real operations.",
    description:
      "We design and build fast, secure, maintainable business applications. We start from your real workflows — not rigid templates — to cut manual work and shorten sales cycles.",
    deliverables: [
      "Multi-role SaaS platforms and B2B portals",
      "Internal systems, executive dashboards, and ops panels",
      "High-performance corporate websites with technical SEO",
      "Technical documentation, automated tests, and clean handover",
    ],
    idealFor:
      "Companies that outgrew spreadsheets or need to digitize a core service with proprietary software.",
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
      "We integrate AI with an ROI mindset: fewer repetitive manual tasks, faster customer replies, and decisions grounded in your own documents and databases.",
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
      "Scalable cloud architectures, microservices, secure APIs, and reliable real-time sync between your platforms.",
    description:
      "We connect your tech stack so data flows cleanly without duplicates or silent outages. We design infrastructure built to scale with observability, security, and controlled spend.",
    deliverables: [
      "Documented, versioned REST / GraphQL API design",
      "ERP, payment gateway, CRM, and logistics integrations",
      "Cloud migration & optimization (AWS / GCP / Vercel)",
      "CI/CD, monitoring, alerting, and automated backups",
    ],
    idealFor:
      "Organizations with disconnected systems, performance bottlenecks, or expansion plans.",
    timeline: "3 to 8 weeks",
    stack: ["AWS", "Vercel", "Docker", "PostgreSQL", "Redis", "REST / GraphQL"],
    whatsappPrompt:
      "Hi nyuk.hub, I need help with cloud architecture or API integrations across our systems.",
  },
  {
    id: "apps-ux-ui",
    index: "04",
    shortTitle: "Apps & UX/UI",
    title: "Mobile apps & digital product (UX/UI)",
    category: "Design & mobility",
    summary:
      "iOS and Android apps, design systems, and crisp digital experiences that convert and retain users.",
    description:
      "We turn complex workflows into clear, refined, memorable interfaces. We prototype and validate before writing code so every screen solves a real user need.",
    deliverables: [
      "Cross-platform mobile apps (iOS & Android) ready for stores",
      "UX research, information architecture, and interactive prototypes",
      "Scalable design systems (tokens & component library)",
      "Product redesign focused on clarity and conversion",
    ],
    idealFor:
      "Companies launching a new digital product or elevating their existing app experience.",
    timeline: "5 to 12 weeks",
    stack: ["React Native", "Expo", "Figma", "TypeScript", "Design Systems"],
    whatsappPrompt:
      "Hi nyuk.hub, I'd like to discuss a mobile app or UX/UI product design project.",
  },
  {
    id: "consultoria-transformacion",
    index: "05",
    shortTitle: "Tech Consulting",
    title: "Technology consulting & digital strategy",
    category: "Executive strategy",
    summary:
      "Technical audits, roadmap definition, stack selection, and fractional CTO guidance.",
    description:
      "We partner with leadership to make smart technology decisions without noise or over-engineering. We define what to build, what to integrate, and how to sequence investment for early value.",
    deliverables: [
      "Architecture, security, and technical debt audit",
      "Impact-prioritized digital transformation roadmap",
      "Vendor evaluation, cloud FinOps, and target architecture",
      "Executive guidance and mentoring for internal teams",
    ],
    idealFor:
      "CEOs, COOs, and business leaders needing senior technical direction before investing.",
    timeline: "2 to 4 weeks (audit) / monthly retainer",
    stack: ["Architecture Review", "Roadmapping", "FinOps", "Security", "Fractional CTO"],
    whatsappPrompt:
      "Hi nyuk.hub, I'd like to schedule a technology consulting or audit session.",
  },
];

const PRINCIPLES_EN = [
  {
    index: "01",
    title: "Business judgment first",
    description:
      "We never write code just to write it. Every module, integration, and automation maps to a real operational, commercial, or cost-saving outcome.",
  },
  {
    index: "02",
    title: "Clean, readable architecture",
    description:
      "Interfaces that make sense at first glance and codebases that are typed, documented, and easy for your own team to maintain.",
  },
  {
    index: "03",
    title: "Iterative delivery, no black box",
    description:
      "Weekly visible progress on real staging environments, direct access to the engineers building your product, and zero launch-day surprises.",
  },
] as const;

const CASE_BLUEPRINTS_EN: CaseBlueprint[] = [
  {
    id: "operacion-b2b",
    index: "CASE 01",
    sector: "Distribution & Logistics",
    category: "Custom software",
    title: "B2B ordering & real-time inventory portal",
    summary:
      "Unified catalogs, customer-specific pricing, and live dispatch tracking synced to the core ERP.",
    challenge:
      "Sales teams handled orders through email and spreadsheets, causing delays, stock errors, and poor visibility for wholesale buyers.",
    architecture:
      "Next.js web portal with role-based auth, an API middleware layer to the ERP, distributed catalog caching, and automated WhatsApp updates.",
    impact: [
      "Fewer manual reworks in order capture and validation",
      "24/7 self-service access to balances, invoices, and shipping status",
      "End-to-end order traceability from quote to delivery",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "ERP API", "WhatsApp API"],
    duration: "8 weeks",
  },
  {
    id: "triaje-ia",
    index: "CASE 02",
    sector: "Financial & Legal Services",
    category: "Automation & AI",
    title: "Document assistant & intake automation",
    summary:
      "Automated request triage, PDF extraction, and draft responses ready for human review.",
    challenge:
      "Analysts spent hours every day reading emails, pulling fields from attachments, and answering repetitive intake questions.",
    architecture:
      "Secure ingestion pipeline with structured LLM extraction, private RAG knowledge base, and smart escalation into the CRM.",
    impact: [
      "Instant initial response inside and outside business hours",
      "Structured key-data extraction with human-in-the-loop review",
      "Direct CRM sync and auditable log of every action",
    ],
    stack: ["Python", "LLMs / RAG", "n8n", "CRM Sync", "Webhooks"],
    duration: "5 weeks",
  },
  {
    id: "ecosistema-cloud",
    index: "CASE 03",
    sector: "Retail & Multi-branch",
    category: "Cloud & APIs",
    title: "Cloud integration layer for omnichannel sales",
    summary:
      "Reliable synchronization between e-commerce, POS, e-invoicing, and last-mile logistics.",
    challenge:
      "Each channel operated as a silo, causing overselling, accounting mismatches, and outages during peak promotions.",
    architecture:
      "Event-driven architecture with retry queues, idempotent APIs, real-time monitoring, and automated cloud deployment.",
    impact: [
      "Consistent inventory sync across physical and online channels",
      "Eliminated silent drops with dead-letter queues and alerts",
      "Consolidated financial visibility in a single executive view",
    ],
    stack: ["Node.js", "AWS / Vercel", "Redis", "Queues", "Observability"],
    duration: "7 weeks",
  },
  {
    id: "app-campo",
    index: "CASE 04",
    sector: "Field Operations & Energy",
    category: "Apps & UX/UI",
    title: "Offline-first field inspection mobile app",
    summary:
      "UX/UI design and mobile app for field crews with photo capture, signatures, and deferred sync.",
    challenge:
      "Maintenance reports arrived on paper or loose photos, making warranty tracking and job closeout slow and error-prone.",
    architecture:
      "Cross-platform React Native app with encrypted local storage, background sync queue on reconnect, and web supervisor console.",
    impact: [
      "Standardized work-order closeouts right from the field",
      "Clean one-handed interface built for outdoor conditions",
      "Automated PDF client reports generated immediately",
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
      "We align business goals, current workflows, technical constraints, and ROI priorities in concise executive sessions.",
    output: "Clear scope + phased proposal",
  },
  {
    index: "02",
    title: "Architecture & UX",
    duration: "Weeks 2–3",
    description:
      "We define system architecture, data model, integrations, and interactive prototypes before committing build effort.",
    output: "Technical blueprint + clickable prototype",
  },
  {
    index: "03",
    title: "Iterative build",
    duration: "Weeks 3–N",
    description:
      "Weekly sprints with verifiable staging builds, continuous QA, and full visibility into progress.",
    output: "Working software in staging every week",
  },
  {
    index: "04",
    title: "Launch & scale",
    duration: "Go-live + support",
    description:
      "Safe production rollout, monitoring, team training, documentation, and continuous iteration guided by real metrics.",
    output: "Live system + full handover",
  },
];

const TECH_STACK_EN = [
  {
    group: "Frontend & Experience",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Figma", "Design Systems"],
  },
  {
    group: "Mobile & Product",
    items: ["React Native", "Expo", "iOS / Android", "Offline-first", "Push & Biometrics"],
  },
  {
    group: "Backend, APIs & Data",
    items: ["Node.js", "Python", "PostgreSQL", "Redis", "REST / GraphQL", "Webhooks"],
  },
  {
    group: "AI, Cloud & DevOps",
    items: ["OpenAI / Gemini", "RAG & Agents", "n8n", "Vercel", "AWS / GCP", "Docker / CI-CD"],
  },
] as const;

const FAQS_EN: FaqItem[] = [
  {
    id: "empezar",
    question: "How do we start a project with nyuk.hub?",
    answer:
      "The first step is a 30-minute strategy call or a quick WhatsApp message. We review your goal, give you an honest recommendation on approach, and send a phased proposal within days.",
  },
  {
    id: "propiedad",
    question: "Does my company own the source code and designs?",
    answer:
      "Yes, 100%. At the end of each phase your company receives the source repository, Figma files, infrastructure credentials, and technical documentation to operate independently.",
  },
  {
    id: "integraciones",
    question: "Can you integrate with our ERP, CRM, or current systems?",
    answer:
      "Yes. We design integration layers and APIs specifically to connect modern apps with existing business software (ERPs, CRMs, e-invoicing, payment gateways, email, and WhatsApp Business).",
  },
  {
    id: "modalidades",
    question: "Do you work fixed-scope or on monthly retainers?",
    answer:
      "Both: milestone-based fixed-scope projects (ideal for MVPs, portals, apps, or targeted automations) and ongoing monthly squads for teams needing continuous evolution, priority support, or tech leadership.",
  },
  {
    id: "tiempos",
    question: "How soon will we see concrete results?",
    answer:
      "Audits and focused automations typically deliver value within 2 to 4 weeks. Custom web platforms, cloud architectures, and mobile apps ship incrementally so you validate progress every week.",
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
