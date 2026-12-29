import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
} from "lucide-react";
import {
  Calendar,
  CheckCircle,
  ClockCircle,
  Rocket,
  ServiceReicon,
} from "@/components/ui/ReiconMap";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { SERVICES } from "@/data/content";
import { SITE, buildWhatsAppUrl } from "@/lib/site";
import { serializeJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Servicios y proyectos tecnológicos",
  description:
    "Desarrollamos software a medida, plataformas web, automatizaciones con IA, apps móviles y arquitectura cloud. Alcance claro, entregas semanales y código propio.",
  keywords: [
    "servicios tecnológicos",
    "software a medida",
    "automatización con IA",
    "desarrollo web empresarial",
    "apps móviles",
    "arquitectura cloud",
    "consultoría tecnológica",
  ],
  alternates: {
    canonical: "/servicios",
  },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: SITE.locale,
    title: "Servicios y proyectos tecnológicos | nyuk.hub",
    description:
      "Software a medida, automatización con IA, cloud y APIs, apps móviles y consultoría. Alcance claro y entregas cada semana.",
    url: `${SITE.url}/servicios`,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "nyuk.hub — Servicios y proyectos tecnológicos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Servicios y proyectos tecnológicos | nyuk.hub",
    description:
      "Software a medida, automatización con IA, cloud y APIs, apps móviles y consultoría. Alcance claro y entregas cada semana.",
    images: ["/twitter-image"],
  },
};

export default function ServiciosPage() {
  const catalogJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Inicio",
            item: SITE.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Servicios",
            item: `${SITE.url}/servicios`,
          },
        ],
      },
      {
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
              "@id": `${SITE.url}/#organization`,
            },
            url: `${SITE.url}/servicios#${service.id}`,
          },
        })),
      },
    ],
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
        <p className="font-condensed inline-flex items-center gap-2 text-[0.82rem] font-bold uppercase tracking-[0.14em] text-on-red-muted">
          <Rocket size={16} weight="Filled" className="text-on-red" />
          <span>{SERVICES.length} líneas de servicio · alcance claro y código propio</span>
        </p>
        <h1 className="font-impact mt-4 max-w-4xl text-[clamp(2.8rem,6.2vw,5.2rem)] uppercase leading-[0.98] text-on-red">
          Tecnología hecha para{" "}
          <span className="underline decoration-paper/60 decoration-4 underline-offset-8">
            vender más y operar mejor
          </span>
          .
        </h1>
        <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-on-red">
          Elige el área que necesitas resolver hoy. Trabajamos con{" "}
          <strong className="font-extrabold text-white">
            entregas semanales
          </strong>
          ,{" "}
          <strong className="font-extrabold text-white">
            presupuesto definido antes de empezar
          </strong>{" "}
          y{" "}
          <strong className="font-extrabold text-white">
            comunicación directa
          </strong>{" "}
          con el equipo técnico.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          {[
            "Llamada inicial de 30 min sin costo",
            "Avances reales cada semana",
            "100% código y accesos tuyos",
          ].map((pill) => (
            <span
              key={pill}
              className="inline-flex items-center gap-2 rounded-full bg-paper/15 px-4 py-1.5 text-xs font-bold text-on-red backdrop-blur-xs"
            >
              <CheckCircle size={15} weight="Filled" className="shrink-0" />
              <span>{pill}</span>
            </span>
          ))}
        </div>

        {/* Índice rápido de salto */}
        <nav
          aria-label="Índice de servicios"
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {SERVICES.map((service) => (
            <a
              key={service.id}
              href={`#${service.id}`}
              className="inline-flex items-center gap-2 rounded-full border border-line-red-strong bg-black/15 px-4 py-2 font-condensed text-[0.78rem] font-bold uppercase tracking-[0.1em] text-on-red transition-colors hover:bg-paper hover:text-red-ink"
            >
              <ServiceReicon id={service.id} size={15} />
              <span>{service.index} · {service.shortTitle}</span>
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
                  <span className="font-condensed inline-flex items-center gap-2.5 text-[0.8rem] font-bold uppercase tracking-[0.12em] text-red-ink">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-red-ink/10 text-red-ink">
                      <ServiceReicon id={service.id} size={20} />
                    </span>
                    <span>{service.index} · {service.category}</span>
                  </span>
                </div>

                <h2 className="font-display mt-5 text-3xl leading-[1.08] text-ink sm:text-4xl">
                  {service.title}
                </h2>
                <p className="mt-4 text-[1rem] font-medium leading-relaxed text-ink/85">
                  {service.description}
                </p>

                <div className="mt-6 rounded-r-md border-l-4 border-red-ink bg-paper-soft px-4 py-3">
                  <p className="font-condensed text-[0.74rem] font-bold uppercase tracking-[0.12em] text-red-ink">
                    Ideal para
                  </p>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-ink/85">
                    {service.idealFor}
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-8 lg:col-span-7 lg:pl-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line-paper pb-4">
                    <span className="font-condensed text-[0.8rem] font-bold uppercase tracking-[0.12em] text-ink">
                      Qué te entregamos
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-red-ink/10 px-3 py-1 font-condensed text-[0.74rem] font-bold uppercase tracking-[0.06em] text-red-ink">
                      <ClockCircle size={14} weight="Filled" />
                      {service.timeline}
                    </span>
                  </div>

                  <ul className="mt-5 grid gap-3.5 sm:grid-cols-2">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 rounded-md border border-line-paper bg-paper-soft/75 p-4 text-sm font-semibold leading-snug text-ink"
                      >
                        <CheckCircle size={18} weight="Filled" className="mt-0.5 shrink-0 text-red-ink" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {service.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-line-paper-strong bg-paper px-3 py-1 font-mono text-[0.7rem] font-medium text-ink"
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
                    <Calendar size={16} weight="Filled" />
                    <span>Agendar sesión para esta línea</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(service.whatsappPrompt)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-xs font-bold text-[#062412] shadow-[0_0_22px_rgba(37,211,102,0.5)] transition-all hover:-translate-y-0.5 hover:bg-[#1ebe5d] hover:shadow-[0_0_30px_rgba(37,211,102,0.75)]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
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
