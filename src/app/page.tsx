import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  MessageCircle,
} from "lucide-react";
import {
  FAQS,
  METRICS,
  PRINCIPLES,
  PROCESS_STAGES,
  SERVICES,
  TECH_STACK,
} from "@/data/content";
import { SITE, buildWhatsAppUrl } from "@/lib/site";
import { serializeJsonLd } from "@/lib/jsonld";
import { ServicesIndex } from "@/components/ServicesIndex";
import { CaseShowcase } from "@/components/CaseShowcase";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CopyEmailButton } from "@/components/CopyEmailButton";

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
      {/* ─── 01. HERO MASTHEAD (LIENZO ROJO EDITORIAL) ─── */}
      <section className="relative mx-auto max-w-7xl px-5 pt-7 pb-14 sm:px-8 lg:px-10 lg:pt-9 lg:pb-20">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line-red pb-3.5 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-on-red-muted">
          <span>{SITE.edition} · INGENIERÍA &amp; SOLUCIONES B2B</span>
          <span>{SITE.location}</span>
        </div>

        <div className="mt-8 grid items-center gap-10 lg:mt-9 lg:grid-cols-12 lg:gap-12">
          {/* Columna de titulares */}
          <div className="animate-rise lg:col-span-7">
            <h1 className="font-display text-[clamp(3.2rem,7.2vw,6.2rem)] leading-[0.94] tracking-[-0.03em] text-on-red">
              Tecnología <em className="italic">editorial</em> para empresas que
              construyen en serio.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-on-red-muted sm:text-[1.05rem]">
              En <strong className="font-semibold text-on-red">nyuk.hub</strong>{" "}
              diseñamos y desarrollamos software a medida, automatización con IA,
              arquitectura cloud, apps móviles y estrategia digital con criterio
              de negocio y entregas semanales verificables.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href={SITE.calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-paper px-6 py-3 text-sm font-semibold tracking-tight text-red-ink transition-transform duration-200 hover:-translate-y-0.5 hover:bg-paper-soft"
              >
                <Calendar className="h-4 w-4" />
                <span>Agendar sesión estratégica</span>
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-line-red-strong px-6 py-3 text-sm font-medium text-on-red transition-colors hover:bg-on-red hover:text-red-ink"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Escribir por WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <ul
              aria-label="Especialidades de nyuk.hub"
              className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-on-red-muted"
            >
              {[
                "Software & Web",
                "IA & Automatización",
                "Cloud & APIs",
                "Apps & UX/UI",
                "Consultoría",
              ].map((item, idx) => (
                <li key={item} className="inline-flex items-center gap-4 whitespace-nowrap">
                  {idx > 0 ? (
                    <span aria-hidden="true" className="text-on-red/45">
                      ·
                    </span>
                  ) : null}
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna de lámina fotográfica */}
          <div className="animate-rise-delay-1 lg:col-span-5">
            <figure className="relative overflow-hidden border border-line-red-strong bg-red-deep p-2.5 sm:p-3 lg:ml-auto lg:max-w-[420px]">
              <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-red-deep">
                <Image
                  src="/images/editorial-hero.jpg"
                  alt="Composición arquitectónica minimalista en travertino y vidrio esmerilado sobre fondo rojo carmesí"
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-2.5 flex items-center justify-between gap-4 font-mono text-[0.63rem] uppercase tracking-[0.16em] text-on-red-muted">
                <span>FIG. 01 — ARQUITECTURA &amp; PRODUCTO</span>
                <span>01 / 05</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Banda de métricas editoriales */}
        <div className="animate-rise-delay-2 mt-14 grid grid-cols-2 border-y border-line-red lg:mt-20 lg:grid-cols-4">
          {METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className={`py-6 sm:py-7 ${
                idx % 2 === 1 ? "border-l border-line-red pl-5 sm:pl-8" : "pr-4"
              } ${
                idx >= 2
                  ? "border-t border-line-red lg:border-t-0 lg:border-l lg:pl-8"
                  : ""
              }`}
            >
              <p className="font-display text-4xl leading-none text-on-red sm:text-5xl">
                {metric.value}
              </p>
              <p className="mt-2 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-on-red-muted">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── 02. SERVICIOS (HOJA EDITORIAL EN PAPEL CREMA) ─── */}
      <section
        id="servicios"
        className="mx-auto max-w-7xl scroll-mt-24 px-5 py-6 sm:px-8 lg:px-10 lg:py-10"
      >
        <div className="editorial-sheet border border-paper/40">
          <div className="grid gap-8 px-5 pt-12 pb-10 sm:px-8 lg:grid-cols-12 lg:px-12 lg:pt-16 lg:pb-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-red-ink">
                01 / CAPACIDADES &amp; SERVICIOS
              </p>
              <h2 className="font-display mt-3 text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[0.98] text-ink">
                Cinco disciplinas para construir, automatizar y escalar tu{" "}
                <em className="italic text-red-ink">operación</em>.
              </h2>
            </div>

            <div className="flex flex-col justify-end lg:col-span-5 lg:items-end lg:text-right">
              <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
                Desde una automatización puntual hasta la arquitectura completa
                de tu plataforma empresarial. Explora cada línea o solicita un
                diagnóstico directo.
              </p>
              <Link
                href="/servicios"
                className="mt-5 inline-flex items-center gap-2 border-b border-red-ink pb-1 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-red-ink transition-opacity hover:opacity-75"
              >
                <span>Ver catálogo detallado</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <ServicesIndex />

          <div className="flex flex-col items-start justify-between gap-4 px-5 py-6 sm:flex-row sm:items-center sm:px-8 lg:px-12">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-muted">
              ¿No sabes por cuál línea empezar? Te orientamos en 30 minutos.
            </p>
            <a
              href={buildWhatsAppUrl(
                "Hola nyuk.hub, quiero que me orienten sobre qué solución tecnológica conviene más para mi empresa."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-[0.72rem] font-medium uppercase tracking-[0.14em] text-red-ink transition-transform hover:translate-x-0.5"
            >
              <span>Conversar por WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* ─── 03. MANIFIESTO / ENFOQUE (LIENZO ROJO) ─── */}
      <section
        id="enfoque"
        className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-on-red-muted">
              02 / ENFOQUE EDITORIAL
            </p>
            <h2 className="font-display mt-4 text-[clamp(2.5rem,4.8vw,4.2rem)] leading-[1.0] text-on-red">
              Menos ruido técnico. Más <em className="italic">sistemas</em> que
              hacen crecer el negocio.
            </h2>
            <p className="mt-6 text-[0.98rem] leading-relaxed text-on-red-muted">
              Muchas agencias entregan código que nadie entiende o promesas
              difíciles de medir. En nyuk.hub trabajamos como tu socio técnico:
              claridad en la estrategia, rigor en la ingeniería y diseño que
              eleva la percepción de tu empresa.
            </p>
          </div>

          <div className="divide-y divide-line-red border-y border-line-red lg:col-span-7">
            {PRINCIPLES.map((principle) => (
              <div
                key={principle.index}
                className="grid gap-3 py-8 sm:grid-cols-12 sm:gap-6"
              >
                <span className="font-mono text-xs tracking-[0.14em] text-on-red-muted sm:col-span-2">
                  {principle.index} / 03
                </span>
                <div className="sm:col-span-10">
                  <h3 className="font-display text-3xl leading-tight text-on-red sm:text-[2.1rem]">
                    {principle.title}
                  </h3>
                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-on-red-muted sm:text-[0.96rem]">
                    {principle.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 04. CASOS REPRESENTATIVOS (HOJA EDITORIAL EN PAPEL CREMA) ─── */}
      <section
        id="casos"
        className="mx-auto max-w-7xl scroll-mt-24 px-5 py-4 sm:px-8 lg:px-10"
      >
        <div className="editorial-sheet border border-paper/40">
          <div className="grid gap-6 border-b border-line-paper px-5 py-12 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-14">
            <div className="lg:col-span-7">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-red-ink">
                03 / MODELOS DE IMPLEMENTACIÓN
              </p>
              <h2 className="font-display mt-3 text-[clamp(2.4rem,4.8vw,4.2rem)] leading-[0.98] text-ink">
                Blueprints listos para adaptar a tu{" "}
                <em className="italic text-red-ink">industria</em>.
              </h2>
            </div>
            <div className="flex items-end lg:col-span-5 lg:justify-end">
              <p className="max-w-sm text-sm leading-relaxed text-ink-muted lg:text-right">
                Ejemplos representativos de las arquitecturas y soluciones que
                construimos. Haz clic en cualquiera para inspeccionar el reto,
                el stack y el impacto operativo.
              </p>
            </div>
          </div>

          <CaseShowcase />
        </div>
      </section>

      {/* ─── 05. METODOLOGÍA (LIENZO ROJO) ─── */}
      <section
        id="metodo"
        className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
      >
        <div className="flex flex-col justify-between gap-6 border-b border-line-red pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-on-red-muted">
              04 / CÓMO TRABAJAMOS
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.5rem,5vw,4.3rem)] leading-[0.98] text-on-red">
              De la conversación a <em className="italic">producción</em> en
              cuatro fases claras.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-on-red-muted">
            Sin procesos eternos ni sorpresas de alcance. Cada etapa cierra con
            un entregable concreto y validado por tu equipo.
          </p>
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STAGES.map((stage) => (
            <div
              key={stage.index}
              className="flex flex-col justify-between border-t border-line-red-strong pt-6"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[0.68rem] uppercase tracking-[0.16em] text-on-red-muted">
                  <span>FASE {stage.index}</span>
                  <span>{stage.duration}</span>
                </div>
                <h3 className="font-display mt-5 text-3xl leading-tight text-on-red">
                  {stage.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-on-red-muted">
                  {stage.description}
                </p>
              </div>
              <p className="mt-6 border-t border-line-red pt-3 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-on-red">
                → {stage.output}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── 06. STACK TECNOLÓGICO (HOJA EDITORIAL COMPACTA) ─── */}
      <section className="mx-auto max-w-7xl px-5 py-2 sm:px-8 lg:px-10">
        <div className="editorial-sheet border border-paper/40 px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
          <div className="flex flex-col justify-between gap-4 border-b border-line-paper pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-red-ink">
                05 / ECOSISTEMA TÉCNICO
              </p>
              <h2 className="font-display mt-2 text-3xl leading-tight text-ink sm:text-5xl">
                Tecnología probada, moderna y{" "}
                <em className="italic text-red-ink">mantenible</em>.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-ink-muted">
              Elegimos herramientas sólidas con gran ecosistema para que tu
              producto no quede atado a tecnologías oscuras.
            </p>
          </div>

          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {TECH_STACK.map((group) => (
              <div key={group.group}>
                <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-red-ink">
                  {group.group}
                </h3>
                <ul className="mt-4 divide-y divide-line-paper border-t border-line-paper">
                  {group.items.map((tech) => (
                    <li
                      key={tech}
                      className="py-2.5 text-sm font-medium text-ink"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 07. PREGUNTAS FRECUENTES (LIENZO ROJO) ─── */}
      <section
        id="faq"
        className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
      >
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-on-red-muted">
              06 / PREGUNTAS FRECUENTES
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.4rem,4.4vw,3.8rem)] leading-[1.0] text-on-red">
              Todo claro desde el <em className="italic">primer</em> día.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-on-red-muted">
              Si tu empresa tiene requerimientos específicos de seguridad,
              cumplimiento o integración, lo revisamos directo en la sesión de
              diagnóstico.
            </p>
          </div>

          <div className="lg:col-span-8">
            <FaqAccordion />
          </div>
        </div>
      </section>

      {/* ─── 08. CIERRE DE CONVERSIÓN: AGENDA & WHATSAPP ─── */}
      <section
        id="contacto"
        className="mx-auto max-w-7xl scroll-mt-24 px-5 pb-20 sm:px-8 lg:px-10 lg:pb-28"
      >
        <div className="editorial-sheet grid border border-paper/40 lg:grid-cols-12">
          <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7 lg:p-14">
            <div>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-red-ink">
                07 / SIGUIENTE PASO
              </p>
              <h2 className="font-display mt-4 text-[clamp(2.6rem,5.4vw,4.6rem)] leading-[0.96] text-ink">
                Construyamos la próxima{" "}
                <em className="italic text-red-ink">ventaja</em> tecnológica de
                tu empresa.
              </h2>
              <p className="mt-5 max-w-lg text-[0.98rem] leading-relaxed text-ink-muted">
                Elige el canal que prefieras: agenda una videollamada de 30
                minutos directamente en nuestro calendario o escríbenos por
                WhatsApp para una conversación ágil.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-line-paper pt-6">
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-muted">
                O escríbenos a
              </span>
              <CopyEmailButton email={SITE.email} />
            </div>
          </div>

          <div className="grid divide-y divide-line-paper border-t border-line-paper bg-paper-soft lg:col-span-5 lg:border-t-0 lg:border-l">
            <a
              href={SITE.calendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between p-7 transition-colors hover:bg-red-ink hover:text-paper sm:p-10"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-red-ink group-hover:text-on-red-muted">
                  Canal 01 · Agenda
                </span>
                <Calendar className="h-5 w-5 text-red-ink group-hover:text-paper" />
              </div>
              <div className="mt-8">
                <h3 className="font-display text-3xl leading-tight text-ink group-hover:text-paper">
                  Agendar en calendario
                </h3>
                <p className="mt-2 text-sm text-ink-muted group-hover:text-on-red-muted">
                  Sesión estratégica de 30 min para revisar alcance, tiempos y
                  enfoque técnico recomendado.
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-red-ink group-hover:text-paper">
                  <span>Elegir horario</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </a>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between p-7 transition-colors hover:bg-ink hover:text-paper sm:p-10"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-red-ink group-hover:text-paper/70">
                  Canal 02 · Directo
                </span>
                <MessageCircle className="h-5 w-5 text-ink group-hover:text-paper" />
              </div>
              <div className="mt-8">
                <h3 className="font-display text-3xl leading-tight text-ink group-hover:text-paper">
                  Escribir por WhatsApp
                </h3>
                <p className="mt-2 text-sm text-ink-muted group-hover:text-paper/75">
                  Cuéntanos en dos líneas qué necesitas resolver y te
                  respondemos con los siguientes pasos.
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ink group-hover:text-paper">
                  <span>Abrir chat</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
