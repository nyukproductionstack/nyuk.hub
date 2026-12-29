import type { Metadata } from "next";
import { SERVICES } from "@/data/content";
import { SITE } from "@/lib/site";
import { serializeJsonLd } from "@/lib/jsonld";
import { HeroSection } from "@/components/hero/HeroSection";
import { HomeSections } from "@/components/HomeSections";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const orgId = `${SITE.url}/#organization`;
  const websiteId = `${SITE.url}/#website`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: SITE.name,
        url: SITE.url,
        logo: {
          "@type": "ImageObject",
          url: `${SITE.url}/images/nyuk-hub-logo.png`,
        },
        description: SITE.description,
        email: SITE.email,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: `+${SITE.whatsappNumber}`,
          contactType: "sales",
          email: SITE.email,
          availableLanguage: ["es", "en"],
        },
        sameAs: [
          SITE.social.linkedin,
          SITE.social.github,
          SITE.social.instagram,
        ],
        areaServed: "LATAM",
        knowsAbout: [
          "Desarrollo de software a medida",
          "Desarrollo web empresarial",
          "Automatización con inteligencia artificial",
          "Sistemas RAG y agentes de IA",
          "Arquitectura cloud e integraciones API",
          "Aplicaciones móviles y diseño UX/UI",
          "Consultoría tecnológica y transformación digital",
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE.url}/#service`,
        name: SITE.name,
        url: SITE.url,
        description: SITE.description,
        image: `${SITE.url}/images/og-banner.jpg`,
        email: SITE.email,
        telephone: `+${SITE.whatsappNumber}`,
        areaServed: "LATAM",
        provider: { "@id": orgId },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Soluciones tecnológicas empresariales",
          itemListElement: SERVICES.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.summary,
              url: `${SITE.url}/servicios#${service.id}`,
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: SITE.name,
        url: SITE.url,
        inLanguage: ["es", "en"],
        publisher: { "@id": orgId },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE.url}/#webpage`,
        url: SITE.url,
        name: `${SITE.name} — Software a medida, automatización e IA para empresas`,
        description:
          "Creamos software a medida, plataformas web, apps móviles y automatizaciones con IA para escalar tu negocio.",
        isPartOf: { "@id": websiteId },
        about: { "@id": orgId },
        inLanguage: "es",
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "#servicios h2"],
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />
      <HeroSection />
      <HomeSections />
    </>
  );
}
