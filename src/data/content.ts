export interface ServiceItem {
  id: string;
  index: string;
  shortTitle: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  deliverables: string[];
  idealFor: string;
  timeline: string;
  stack: string[];
  whatsappPrompt: string;
}

export interface CaseBlueprint {
  id: string;
  index: string;
  sector: string;
  category: string;
  title: string;
  summary: string;
  challenge: string;
  architecture: string;
  impact: string[];
  stack: string[];
  duration: string;
}

export interface ProcessStage {
  index: string;
  title: string;
  duration: string;
  description: string;
  output: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const METRICS = [
  { value: "05", label: "Líneas de especialidad tecnológica" },
  { value: "100%", label: "Código fuente propietario del cliente" },
  { value: "2–4 sem", label: "Primer entregable funcional en producción" },
  { value: "LATAM", label: "Cobertura ejecutiva y operación global" },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "software-web",
    index: "01",
    shortTitle: "Software & Web",
    title: "Desarrollo de software y web a medida",
    category: "Ingeniería de producto",
    summary:
      "Plataformas web, ERPs ligeros, portales B2B, SaaS y sistemas internos construidos para sostener operaciones reales.",
    description:
      "Diseñamos y desarrollamos aplicaciones empresariales rápidas, seguras y mantenibles. Partimos de tus flujos de negocio reales — no de plantillas rígidas — para reducir trabajo manual y acortar el ciclo comercial.",
    deliverables: [
      "Plataformas SaaS y portales B2B multi-rol",
      "Sistemas internos, dashboards ejecutivos y paneles operativos",
      "Sitios web corporativos de alto rendimiento y SEO técnico",
      "Documentación técnica, pruebas automatizadas y entrega limpia",
    ],
    idealFor:
      "Empresas que superaron las hojas de cálculo o necesitan digitalizar un servicio clave con software propio.",
    timeline: "4 a 12 semanas",
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
    whatsappPrompt:
      "Hola nyuk.hub, me interesa cotizar un desarrollo de software o plataforma web a medida.",
  },
  {
    id: "automatizacion-ia",
    index: "02",
    shortTitle: "Automatización & IA",
    title: "Automatización e IA aplicada a empresas",
    category: "Eficiencia inteligente",
    summary:
      "Agentes conversacionales, flujos automáticos, procesamiento documental y asistentes internos conectados a tus datos.",
    description:
      "Integramos inteligencia artificial con criterio de retorno de inversión: menos tareas manuales repetitivas, respuestas más rápidas a clientes y decisiones respaldadas por tus propios documentos y bases de datos.",
    deliverables: [
      "Agentes y copilotos de atención, ventas y soporte interno",
      "Orquestación de procesos entre CRM, ERP, correo y WhatsApp",
      "Extracción y clasificación automática de documentos e invoices",
      "Sistemas RAG privados con control de permisos y trazabilidad",
    ],
    idealFor:
      "Equipos comerciales, legales, financieros u operativos con alto volumen de tareas manuales.",
    timeline: "2 a 6 semanas",
    stack: ["OpenAI / Gemini", "Python", "n8n", "Webhooks", "Vector DB"],
    whatsappPrompt:
      "Hola nyuk.hub, quiero explorar automatización de procesos e IA aplicada para mi empresa.",
  },
  {
    id: "cloud-apis",
    index: "03",
    shortTitle: "Cloud & APIs",
    title: "Cloud, arquitectura e integraciones / APIs",
    category: "Infraestructura & datos",
    summary:
      "Arquitecturas escalables en la nube, microservicios, APIs seguras y sincronización confiable entre tus plataformas.",
    description:
      "Conectamos tu ecosistema tecnológico para que la información fluya en tiempo real sin duplicidades ni caídas. Diseñamos infraestructura preparada para crecer con observabilidad, seguridad y costos controlados.",
    deliverables: [
      "Diseño de APIs REST / GraphQL documentadas y versionadas",
      "Integraciones con ERPs, pasarelas de pago, CRMs y logística",
      "Migración y optimización de infraestructura cloud (AWS / GCP / Vercel)",
      "CI/CD, monitoreo, alertas y respaldo automatizado",
    ],
    idealFor:
      "Organizaciones con sistemas desconectados, cuellos de botella de rendimiento o planes de expansión.",
    timeline: "3 a 8 semanas",
    stack: ["AWS", "Vercel", "Docker", "PostgreSQL", "Redis", "REST / GraphQL"],
    whatsappPrompt:
      "Hola nyuk.hub, necesito asesoría en arquitectura cloud o integración de APIs para mis sistemas.",
  },
  {
    id: "apps-ux-ui",
    index: "04",
    shortTitle: "Apps & UX/UI",
    title: "Apps móviles y producto digital (UX/UI)",
    category: "Diseño & movilidad",
    summary:
      "Aplicaciones iOS y Android, sistemas de diseño y experiencias digitales claras que convierten y fidelizan usuarios.",
    description:
      "Traducimos procesos complejos en interfaces claras, editoriales y memorables. Prototipamos y validamos antes de escribir código para que cada pantalla responda a una necesidad concreta del usuario.",
    deliverables: [
      "Apps móviles multiplataforma (iOS y Android) listas para tiendas",
      "Investigación UX, arquitectura de información y prototipos interactivos",
      "Sistemas de diseño escalables (tokens y librería de componentes)",
      "Rediseño de productos existentes enfocado en conversión y claridad",
    ],
    idealFor:
      "Compañías que lanzan un nuevo producto digital o buscan elevar la experiencia de su app actual.",
    timeline: "5 a 12 semanas",
    stack: ["React Native", "Expo", "Figma", "TypeScript", "Design Systems"],
    whatsappPrompt:
      "Hola nyuk.hub, me gustaría hablar sobre una app móvil o diseño de producto UX/UI.",
  },
  {
    id: "consultoria-transformacion",
    index: "05",
    shortTitle: "Consultoría Tech",
    title: "Consultoría tecnológica y transformación digital",
    category: "Estrategia ejecutiva",
    summary:
      "Auditorías técnicas, definición de hoja de ruta, selección de stack y acompañamiento de CTO fraccional.",
    description:
      "Acompañamos a dirección y gerencias para tomar decisiones tecnológicas sin ruido ni sobre-ingeniería. Definimos qué construir, qué integrar y cómo priorizar la inversión para capturar valor desde el primer trimestre.",
    deliverables: [
      "Diagnóstico de arquitectura, seguridad y deuda técnica",
      "Roadmap de transformación digital priorizado por impacto",
      "Evaluación de proveedores, costos cloud y arquitectura objetivo",
      "Acompañamiento ejecutivo y mentoría a equipos internos",
    ],
    idealFor:
      "CEOs, COOs y líderes de negocio que necesitan dirección técnica senior antes de invertir en desarrollo.",
    timeline: "2 a 4 semanas (diagnóstico) / retainer mensual",
    stack: ["Architecture Review", "Roadmapping", "FinOps", "Security", "Fractional CTO"],
    whatsappPrompt:
      "Hola nyuk.hub, quisiera agendar una consultoría tecnológica o diagnóstico para mi organización.",
  },
];

export const PRINCIPLES = [
  {
    index: "01",
    title: "Criterio de negocio primero",
    description:
      "No escribimos código por escribirlo. Cada módulo, integración o automatización responde a una métrica operativa, comercial o de ahorro real.",
  },
  {
    index: "02",
    title: "Arquitectura editorial y limpia",
    description:
      "Interfaces que se entienden al primer vistazo y bases de código documentadas, tipadas y fáciles de mantener por tu propio equipo en el futuro.",
  },
  {
    index: "03",
    title: "Entrega iterativa sin caja negra",
    description:
      "Avances semanales visibles en entornos reales de prueba, comunicación directa con quienes construyen y cero sorpresas al desplegar.",
  },
] as const;

export const CASE_BLUEPRINTS: CaseBlueprint[] = [
  {
    id: "operacion-b2b",
    index: "CASO 01",
    sector: "Distribución & Logística",
    category: "Software a medida",
    title: "Portal B2B de pedidos e inventario en tiempo real",
    summary:
      "Unificación de catálogos, precios por cliente y seguimiento de despachos conectado al ERP central.",
    challenge:
      "Los equipos comerciales tomaban pedidos por correo y hojas de cálculo, generando retrasos, errores de stock y poca visibilidad para los clientes mayoristas.",
    architecture:
      "Portal web en Next.js con autenticación por rol, capa intermedia de APIs hacia el ERP, caché distribuida para catálogos y notificaciones automáticas por WhatsApp.",
    impact: [
      "Reducción de reprocesos en captura y validación de pedidos",
      "Consulta autónoma de cartera, facturas y estado de envío 24/7",
      "Trazabilidad completa de cada orden desde la cotización hasta entrega",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "API ERP", "WhatsApp API"],
    duration: "8 semanas",
  },
  {
    id: "triaje-ia",
    index: "CASO 02",
    sector: "Servicios Financieros & Legales",
    category: "Automatización & IA",
    title: "Asistente documental y automatización de atención inicial",
    summary:
      "Clasificación automática de solicitudes, lectura de PDFs y generación de borradores listos para revisión humana.",
    challenge:
      "Analistas invertían horas diarias revisando correos, extrayendo datos de soportes y respondiendo preguntas frecuentes repetitivas.",
    architecture:
      "Pipeline de ingesta segura con extracción estructurada mediante LLMs, base de conocimiento privada (RAG) y escalamiento inteligente al equipo en CRM.",
    impact: [
      "Atención inicial en segundos fuera y dentro del horario laboral",
      "Extracción estructurada de información clave con revisión humana",
      "Integración directa con CRM y registro auditable de cada acción",
    ],
    stack: ["Python", "LLMs / RAG", "n8n", "CRM Sync", "Webhooks"],
    duration: "5 semanas",
  },
  {
    id: "ecosistema-cloud",
    index: "CASO 03",
    sector: "Retail & Multi-sucursal",
    category: "Cloud & APIs",
    title: "Capa de integración cloud para ventas omnicanal",
    summary:
      "Sincronización confiable entre e-commerce, punto de venta, facturación electrónica y logística de última milla.",
    challenge:
      "Cada canal operaba como un silo independiente, provocando sobreventa, diferencias contables y caídas durante picos comerciales.",
    architecture:
      "Arquitectura orientada a eventos con colas de reintento, APIs idempotentes, monitoreo en tiempo real y despliegue automatizado en la nube.",
    impact: [
      "Sincronización consistente de inventario entre canales físicos y digitales",
      "Eliminación de caídas silenciosas mediante colas y alertas automáticas",
      "Visibilidad financiera consolidada desde un único tablero ejecutivo",
    ],
    stack: ["Node.js", "AWS / Vercel", "Redis", "Queues", "Observabilidad"],
    duration: "7 semanas",
  },
  {
    id: "app-campo",
    index: "CASO 04",
    sector: "Operaciones & Energía",
    category: "Apps & UX/UI",
    title: "App móvil de inspección técnica en campo con modo offline",
    summary:
      "Diseño UX/UI y aplicación móvil para cuadrillas técnicas con captura fotográfica, firmas y sincronización diferida.",
    challenge:
      "Los reportes de mantenimiento llegaban en papel o fotos sueltas, dificultando el seguimiento de garantías y el cierre operativo.",
    architecture:
      "App multiplataforma en React Native con almacenamiento local cifrado, cola de sincronización al recuperar señal y panel web de supervisión.",
    impact: [
      "Cierres de orden de trabajo estandarizados desde terreno",
      "Sistema de diseño limpio y usable con una mano en exteriores",
      "Reportes PDF automáticos listos para el cliente final al instante",
    ],
    stack: ["React Native", "Expo", "Figma", "TypeScript", "Cloud Storage"],
    duration: "10 semanas",
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    index: "01",
    title: "Diagnóstico",
    duration: "Semana 1",
    description:
      "Alineamos objetivos de negocio, flujos actuales, restricciones técnicas y prioridades de retorno en sesiones ejecutivas cortas.",
    output: "Alcance claro + propuesta por fases",
  },
  {
    index: "02",
    title: "Arquitectura & UX",
    duration: "Semanas 2–3",
    description:
      "Definimos la arquitectura técnica, modelo de datos, integraciones y prototipos visuales interactivos antes de comprometer desarrollo.",
    output: "Blueprint técnico + prototipo navegable",
  },
  {
    index: "03",
    title: "Construcción iterativa",
    duration: "Semanas 3–N",
    description:
      "Sprints semanales con entregas verificables en staging, control de calidad continuo y visibilidad total del avance.",
    output: "Software funcional en pruebas cada semana",
  },
  {
    index: "04",
    title: "Despliegue y escala",
    duration: "Lanzamiento + soporte",
    description:
      "Puesta en producción segura, monitoreo, capacitación a tu equipo, documentación y evolución continua según métricas reales.",
    output: "Sistema en vivo + transferencia completa",
  },
];

export const TECH_STACK = [
  {
    group: "Frontend & Experiencia",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Figma", "Design Systems"],
  },
  {
    group: "Mobile & Producto",
    items: ["React Native", "Expo", "iOS / Android", "Offline-first", "Push & Biometría"],
  },
  {
    group: "Backend, APIs & Datos",
    items: ["Node.js", "Python", "PostgreSQL", "Redis", "REST / GraphQL", "Webhooks"],
  },
  {
    group: "IA, Cloud & DevOps",
    items: ["OpenAI / Gemini", "RAG & Agentes", "n8n", "Vercel", "AWS / GCP", "Docker / CI-CD"],
  },
] as const;

export const FAQS: FaqItem[] = [
  {
    id: "empezar",
    question: "¿Cómo empezamos un proyecto con nyuk.hub?",
    answer:
      "El primer paso es una sesión estratégica de 30 minutos por videollamada o un mensaje directo por WhatsApp. Revisamos tu objetivo, te decimos con honestidad qué enfoque conviene más y en pocos días recibes una propuesta estructurada por fases y entregables.",
  },
  {
    id: "propiedad",
    question: "¿El código fuente y los diseños quedan a nombre de mi empresa?",
    answer:
      "Sí, 100%. Al finalizar cada fase, tu empresa recibe el código fuente en su repositorio, los archivos de diseño en Figma, credenciales de infraestructura y la documentación técnica necesaria para operar o escalar con total independencia.",
  },
  {
    id: "integraciones",
    question: "¿Pueden integrarse con nuestro ERP, CRM o sistemas actuales?",
    answer:
      "Sí. Diseñamos capas de integración y APIs pensadas precisamente para conectar plataformas modernas con software empresarial existente (ERPs, CRMs, facturación electrónica, pasarelas de pago, correo y WhatsApp Business).",
  },
  {
    id: "modalidades",
    question: "¿Trabajan proyectos cerrados o acompañamiento mensual?",
    answer:
      "Ofrecemos ambas modalidades: proyectos con alcance definido por hitos (ideal para MVPs, portales, apps o automatizaciones puntuales) y células continuas mensuales para empresas que requieren evolución constante, soporte prioritario o consultoría técnica.",
  },
  {
    id: "tiempos",
    question: "¿En cuánto tiempo vemos resultados concretos?",
    answer:
      "Los diagnósticos y automatizaciones focalizadas suelen entregar valor entre 2 y 4 semanas. Las plataformas web a medida, arquitecturas cloud completas o apps móviles se estructuran en entregas incrementales para que valides avances reales cada semana.",
  },
];
