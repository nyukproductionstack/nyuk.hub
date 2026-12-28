import type { Locale } from "@/lib/i18n";

export interface HeroCopy {
  nav: {
    home: string;
    services: string;
    cases: string;
    about: string;
    projects: string;
    contact: string;
    cta: string;
    menu: string;
    closeMenu: string;
  };
  badge: string;
  headlineTop: string;
  headlineAccent: string;
  description: string;
  primaryCta: string;
  secondaryCtaLine1: string;
  secondaryCtaLine2: string;
  cards: {
    growth: { line1: string; line2: string };
    efficiency: { line1: string; line2: string };
    clients: { line1: string; line2: string };
  };
  benefits: readonly [
    { title: string; subtitle: string; shortTitle: string; shortSub: string },
    { title: string; subtitle: string; shortTitle: string; shortSub: string },
    { title: string; subtitle: string; shortTitle: string; shortSub: string },
  ];
}

export const HERO_COPY: Record<Locale, HeroCopy> = {
  es: {
    nav: {
      home: "Inicio",
      services: "Servicios",
      cases: "Casos de éxito",
      about: "Nosotros",
      projects: "Proyectos",
      contact: "Contacto",
      cta: "Hablemos",
      menu: "Menú",
      closeMenu: "Cerrar",
    },
    badge: "Agencia Tecnológica",
    headlineTop: "Impulsa tu\nnegocio al",
    headlineAccent: "siguiente nivel",
    description:
      "Estrategia, tecnología y creatividad para hacer crecer tu marca en el mundo digital.",
    primaryCta: "Hablemos de tu proyecto",
    secondaryCtaLine1: "Ver cómo",
    secondaryCtaLine2: "lo hacemos",
    cards: {
      growth: { line1: "Más", line2: "crecimiento" },
      efficiency: { line1: "Mayor", line2: "eficiencia" },
      clients: { line1: "Clientes", line2: "más felices" },
    },
    benefits: [
      {
        title: "Resultados reales",
        subtitle: "en cada proyecto",
        shortTitle: "Resultados",
        shortSub: "reales",
      },
      {
        title: "Innovación constante",
        subtitle: "para tu negocio",
        shortTitle: "Innovación",
        shortSub: "constante",
      },
      {
        title: "Acompañamiento experto",
        subtitle: "en todo el proceso",
        shortTitle: "Acompañamiento",
        shortSub: "experto",
      },
    ],
  },
  en: {
    nav: {
      home: "Home",
      services: "Services",
      cases: "Case studies",
      about: "Approach",
      projects: "Catalog",
      contact: "Contact",
      cta: "Let's talk",
      menu: "Menu",
      closeMenu: "Close",
    },
    badge: "Tech Agency",
    headlineTop: "Take your\nbusiness to the",
    headlineAccent: "next level",
    description:
      "Strategy, engineering, and creativity to grow your brand in the digital world.",
    primaryCta: "Let's talk about your project",
    secondaryCtaLine1: "See how",
    secondaryCtaLine2: "we do it",
    cards: {
      growth: { line1: "More", line2: "growth" },
      efficiency: { line1: "Higher", line2: "efficiency" },
      clients: { line1: "Happier", line2: "clients" },
    },
    benefits: [
      {
        title: "Real results",
        subtitle: "on every project",
        shortTitle: "Real",
        shortSub: "results",
      },
      {
        title: "Constant innovation",
        subtitle: "for your business",
        shortTitle: "Constant",
        shortSub: "innovation",
      },
      {
        title: "Expert guidance",
        subtitle: "throughout the process",
        shortTitle: "Expert",
        shortSub: "guidance",
      },
    ],
  },
};
