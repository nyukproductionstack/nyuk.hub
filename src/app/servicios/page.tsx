import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  MessageCircle,
} from "lucide-react";
import { SERVICES } from "@/data/content";
import { SITE, buildWhatsAppUrl } from "@/lib/site";
import { serializeJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Servicios tecnológicos",
  description:
    "Software y web a medida, automatización con IA, cloud y APIs, apps móviles UX/UI y consultoría tecnológica para empresas.",
  alternates: {
    canonical: "/servicios",
  },
};

export default function ServiciosPage() {
  const catalogJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Servicios de ${SITE.name}`,
    itemListElement: SERVICES.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.description,
        provider: {
          "@type": "Organization",
          name: SITE.name,
          url: SITE.url,
        },
        url: `${SITE.url}/servicios#${service.id}`,
      },
    })),
  };

  return (
    <div className="mx-auto max-w-7xl px-5 pt-10 pb-24 sm:px-8 lg:px-10 lg:pt-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(catalogJsonLd) }}
      />
      <Link
        href="/"
        className="inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-on-red-muted transition-colors hover:text-on-red"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Volver al inicio</span>
      </Link>

      <header className="mt-8 border-b border-line-red pb-12">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-on-red-muted">
          CATÁLOGO COMPLETO · {SERVICES.length} LÍNEAS DE SOLUCIÓN
        </p>
        <h1 className="font-display mt-4 max-w-4xl text-[clamp(3rem,6.5vw,5.6rem)] leading-[0.95] text-on-red">
          Soluciones diseñadas para <em className="italic">operar</em>, no solo
          para impresionar.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-on-red-muted">
          Cada servicio puede contratarse como un proyecto con alcance cerrado
          por hitos o integrarse en un acompañamiento continuo junto a tu equipo
          de dirección y producto.
        </p>

        {/* Índice rápido de salto */}
        <nav
          aria-label="Índice de servicios"
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {SERVICES.map((service) => (
            <a
              key={service.id}
              href={`#${service.id}`}
              className="rounded-full border border-line-red-strong px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-on-red transition-colors hover:bg-paper hover:text-red-ink"
            >
              {service.index} · {service.shortTitle}
            </a>
          ))}
        </nav>
      </header>

      <div className="mt-12 space-y-8">
        {SERVICES.map((service) => (
          <article
            key={service.id}
            id={service.id}
            className="editorial-sheet scroll-mt-24 border border-paper/40 p-6 sm:p-10 lg:p-12"
          >
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="flex items-center justify-between gap-4 border-b border-line-paper pb-4">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-red-ink">
                    {service.index} / 05 — {service.category}
                  </span>
                </div>

                <h2 className="font-display mt-5 text-3xl leading-[1.03] text-ink sm:text-5xl">
                  {service.title}
                </h2>
                <p className="mt-4 text-[0.98rem] leading-relaxed text-ink-muted">
                  {service.description}
                </p>

                <div className="mt-6 border-l-2 border-red-ink pl-4">
                  <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-red-ink">
                    Ideal para
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                    {service.idealFor}
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-8 lg:col-span-7 lg:pl-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line-paper pb-4">
                    <span className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-ink-muted">
                      Qué incluye habitualmente
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] text-red-ink">
                      <Clock className="h-3.5 w-3.5" />
                      {service.timeline}
                    </span>
                  </div>

                  <ul className="mt-5 grid gap-3.5 sm:grid-cols-2">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 border border-line-paper bg-paper-soft/70 p-4 text-sm leading-snug text-ink"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-red-ink" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {service.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-line-paper-strong bg-paper px-3 py-1 font-mono text-[0.68rem] text-ink-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-line-paper pt-6">
                  <a
                    href={SITE.calendarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-red-ink px-6 py-3 text-xs font-semibold text-paper transition-colors hover:bg-red-deep"
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    <span>Agendar sesión para esta línea</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(service.whatsappPrompt)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-6 py-3 text-xs font-semibold text-ink transition-colors hover:border-red-ink hover:text-red-ink"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Cotizar por WhatsApp</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
