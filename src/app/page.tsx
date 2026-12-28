import type { Metadata } from "next";
import { FAQS, SERVICES } from "@/data/content";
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
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: SITE.name,
        url: SITE.url,
        description: SITE.description,
        email: SITE.email,
        sameAs: [SITE.social.linkedin, SITE.social.github, SITE.social.instagram],
        areaServed: "LATAM",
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
        name: SITE.name,
        url: SITE.url,
        inLanguage: "es",
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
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
