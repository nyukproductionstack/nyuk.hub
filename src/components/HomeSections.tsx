"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  BoltLightning,
  Briefcase,
  Calendar,
  HelpCircle,
  Rocket,
  Target,
  TrendUp,
} from "@/components/ui/ReiconMap";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { SITE, buildWhatsAppUrl } from "@/lib/site";
import { useLanguage } from "@/lib/i18n";
import { HOME_COPY } from "@/data/siteCopy";
import { ServicesIndex } from "@/components/ServicesIndex";
import { CaseShowcase } from "@/components/CaseShowcase";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { TechLogoStrip } from "@/components/TechLogoStrip";
import { TextType } from "@/components/fx/TextType";
import { StickyWords } from "@/components/fx/StickyWords";
import { ScrollExpand } from "@/components/fx/ScrollExpand";
import { MagicBento } from "@/components/fx/MagicBento";
import { DecryptedText } from "@/components/fx/DecryptedText";
import {
  EditorialReveal,
  EditorialRule,
} from "@/components/motion/MotionPrimitives";

export function HomeSections() {
  const { locale } = useLanguage();
  const copy = HOME_COPY[locale];

  return (
    <>
      {/* Degradado Hero → Servicios */}
      <div
        aria-hidden="true"
        className="h-20 bg-gradient-to-b from-[#040405] via-[#38070a] to-[#8e1216] sm:h-24"
      />

      <div className="bg-gradient-to-b from-[#8e1216] via-[#a31619] to-[#b81b1d]">
        <TechLogoStrip />

        {/* Servicios */}
        <section
          id="servicios"
          className="mx-auto max-w-7xl scroll-mt-24 px-5 pt-14 pb-16 sm:px-8 lg:px-10 lg:pt-20 lg:pb-24"
        >
          <EditorialReveal y={24} className="editorial-sheet border border-paper/40">
            <div className="grid gap-8 px-5 pt-12 pb-10 sm:px-8 lg:grid-cols-12 lg:px-12 lg:pt-16 lg:pb-12">
              <div className="lg:col-span-7">
                <p className="font-condensed inline-flex items-center gap-1.5 text-[0.82rem] font-bold uppercase tracking-[0.14em] text-red-ink">
                  <BoltLightning size={15} weight="Filled" />
                  <span>{copy.services.eyebrow}</span>
                </p>
                <p className="mt-2 min-h-[1.5rem] font-mono text-xs font-medium text-ink-muted sm:text-sm">
                  <TextType
                    text={
                      locale === "en"
                        ? [
                            "Custom software & SaaS",
                            "Automation & applied AI",
                            "Cloud & API architecture",
                            "Mobile apps & UX/UI",
                            "Tech consulting",
                          ]
                        : [
                            "Software a medida y SaaS",
                            "Automatización e IA aplicada",
                            "Arquitectura Cloud y APIs",
                            "Apps móviles y UX/UI",
                            "Consultoría tecnológica",
                          ]
                    }
                  />
                </p>
                <h2 className="font-impact mt-2 text-[clamp(2.3rem,4.7vw,4.1rem)] uppercase leading-[1.02] text-ink">
                  {copy.services.titleStart}{" "}
                  <span className="text-red-ink">
                    {copy.services.titleAccent}
                  </span>
                  .
                </h2>
              </div>

              <div className="flex flex-col justify-end lg:col-span-5 lg:items-end lg:text-right">
                <p className="max-w-sm text-[0.98rem] font-semibold leading-relaxed text-ink/85">
                  {copy.services.description}
                </p>
                <Link
                  href="/servicios"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-red-ink px-5 py-2.5 font-condensed text-[0.8rem] font-bold uppercase tracking-[0.12em] text-paper transition-transform hover:-translate-y-0.5 hover:bg-red-deep"
                >
                  <span>{copy.services.catalogLink}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <ServicesIndex />

            <div className="flex flex-col items-start justify-between gap-4 px-5 py-6 sm:flex-row sm:items-center sm:px-8 lg:px-12">
              <p className="text-xs text-ink-muted">
                {copy.services.footerPrompt}
              </p>
              <a
                href={buildWhatsAppUrl(copy.services.footerWhatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-condensed text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-red-ink transition-transform hover:translate-x-0.5"
              >
                <span>{copy.services.footerCta}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </EditorialReveal>
        </section>
      </div>

      {/* Degradado Servicios → Podemos */}
      <div
        aria-hidden="true"
        className="h-20 bg-gradient-to-b from-[#b81b1d] via-[#5e0d11] to-[#1e0406] sm:h-24"
      />

      {/* Enfoque: lista sticky limpia */}
      <StickyWords />

      {/* Bento interactivo: cómo entregamos */}
      <section className="bg-gradient-to-b from-[#280608] via-[#120406] to-[#2e0609] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h2 className="font-impact inline-flex items-center gap-3 text-[clamp(2.2rem,4.5vw,3.6rem)] uppercase leading-none text-white">
              <Rocket size={32} weight="Filled" className="shrink-0 text-[#ff2e3a]" />
              <DecryptedText
                text={locale === "en" ? "Built end to end." : "Todo conectado."}
                animateOn="inViewHover"
                effect="scramble"
                sequential
                revealDirection="start"
                speed={42}
                maxIterations={8}
                hoverRadius={90}
                scrambleColor="#ff2e3a"
              />
            </h2>
            <p className="max-w-sm text-sm text-white/65">
              {locale === "en"
                ? "Move over each card or click to interact."
                : "Pasa el cursor o haz clic en cada tarjeta."}
            </p>
          </div>
          <MagicBento />
        </div>
      </section>

      {/* Degradado Bento → Casos */}
      <div
        aria-hidden="true"
        className="h-20 bg-gradient-to-b from-[#2e0609] via-[#751014] to-[#c11d1f] sm:h-24"
      />

      {/* Casos de estudio */}
      <section
        id="casos"
        className="scroll-mt-24 bg-gradient-to-b from-[#c11d1f] via-[#a7171a] to-[#7d1013] py-10 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <EditorialReveal y={24} className="editorial-sheet border border-paper/40">
            <div className="grid gap-6 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-14">
              <div className="lg:col-span-7">
                <p className="font-condensed inline-flex items-center gap-1.5 text-[0.82rem] font-bold uppercase tracking-[0.14em] text-red-ink">
                  <Briefcase size={15} weight="Filled" />
                  <span>{copy.cases.eyebrow}</span>
                </p>
                <h2 className="font-impact mt-3 text-[clamp(2.25rem,4.4vw,3.9rem)] uppercase leading-[1.02] text-ink">
                  {copy.cases.titleStart}{" "}
                  <span className="text-red-ink">
                    {copy.cases.titleAccent}
                  </span>
                  .
                </h2>
              </div>
              <div className="flex items-end lg:col-span-5 lg:justify-end">
                <p className="max-w-sm text-[0.95rem] font-medium leading-relaxed text-ink/80 lg:text-right">
                  {copy.cases.description}
                </p>
              </div>
            </div>
          </EditorialReveal>
        </div>

        <div className="mt-6">
          <CaseShowcase />
        </div>
      </section>

      {/* Degradado Casos → Proceso */}
      <div
        aria-hidden="true"
        className="h-20 bg-gradient-to-b from-[#7d1013] via-[#34070a] to-[#120406] sm:h-24"
      />

      {/* Proceso */}
      <section
        id="metodo"
        className="scroll-mt-24 bg-gradient-to-b from-[#120406] via-[#260609] to-[#080203] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <EditorialReveal className="flex flex-col justify-between gap-6 pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="font-condensed inline-flex items-center gap-1.5 text-[0.82rem] font-bold uppercase tracking-[0.14em] text-[#ff4a55]">
                <Target size={15} weight="Filled" />
                <span>{copy.method.eyebrow}</span>
              </p>
              <h2 className="font-impact mt-3 text-[clamp(2.3rem,4.5vw,4rem)] uppercase leading-[1.04] text-on-red">
                {copy.method.titleStart}{" "}
                <span className="font-brush inline-block px-1 text-[1.12em] normal-case text-[#ff3b47]">
                  {copy.method.titleAccent}
                </span>{" "}
                {copy.method.titleEnd}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-on-red-muted">
              {copy.method.description}
            </p>
          </EditorialReveal>

          <EditorialRule className="h-px w-full bg-line-red" />

          <ProcessTimeline />
        </div>
      </section>

      {/* Pausa visual: portafolio con marco expandible al scroll */}
      <ScrollExpand
        src="/images/portfolio-showcase.jpg"
        alt={
          locale === "en"
            ? "Showcase of dashboards, web apps, and digital branding built for clients"
            : "Muestra de dashboards, aplicaciones web y diseño digital creados para clientes"
        }
      />

      {/* Degradado Estudio → Preguntas */}
      <div
        aria-hidden="true"
        className="h-16 bg-gradient-to-b from-[#080203] via-[#1b0406] to-[#32070a] sm:h-20"
      />

      {/* Preguntas frecuentes */}
      <section
        id="faq"
        className="scroll-mt-24 bg-gradient-to-b from-[#32070a] via-[#4a0a0e] to-[#7c1115] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            <EditorialReveal className="lg:col-span-4">
              <p className="font-condensed inline-flex items-center gap-1.5 text-[0.82rem] font-bold uppercase tracking-[0.14em] text-[#ff6f78]">
                <HelpCircle size={15} weight="Filled" />
                <span>{copy.faq.eyebrow}</span>
              </p>
              <h2 className="font-impact mt-3 text-[clamp(2.2rem,4.1vw,3.5rem)] uppercase leading-[1.03] text-on-red">
                {copy.faq.titleStart}{" "}
                <span className="text-[#ffccd0]">
                  {copy.faq.titleAccent}
                </span>{" "}
                {copy.faq.titleEnd}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-on-red-muted">
                {copy.faq.description}
              </p>
            </EditorialReveal>

            <div className="lg:col-span-8">
              <FaqAccordion />
            </div>
          </div>
        </div>
      </section>

      {/* Degradado Preguntas → Contacto */}
      <div
        aria-hidden="true"
        className="h-20 bg-gradient-to-b from-[#7c1115] via-[#a31619] to-[#b5191c] sm:h-24"
      />

      {/* Contacto */}
      <section
        id="contacto"
        className="scroll-mt-24 bg-gradient-to-b from-[#b5191c] via-[#5d0c10] to-[#160305] pt-8 pb-20 sm:pt-12 sm:pb-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <EditorialReveal
            y={26}
            className="editorial-sheet grid border border-paper/40 lg:grid-cols-12"
          >
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7 lg:p-14">
              <div>
                <p className="font-condensed inline-flex items-center gap-1.5 text-[0.82rem] font-bold uppercase tracking-[0.14em] text-red-ink">
                  <TrendUp size={15} weight="Filled" />
                  <span>{copy.contact.eyebrow}</span>
                </p>
                <h2 className="font-impact mt-4 text-[clamp(2.4rem,4.8vw,4.1rem)] uppercase leading-[1.03] text-ink">
                  {copy.contact.titleStart}{" "}
                  <span className="font-brush inline-block px-1 text-[1.12em] normal-case text-red-ink">
                    <DecryptedText
                      text={copy.contact.titleAccent}
                      animateOn="inViewHover"
                      effect="scramble"
                      sequential
                      revealDirection="start"
                      speed={45}
                      maxIterations={8}
                      hoverRadius={80}
                      scrambleColor="#ff2e3a"
                    />
                  </span>
                </h2>
                <p className="mt-5 max-w-lg text-[1.02rem] font-semibold leading-relaxed text-ink/85">
                  {copy.contact.description}
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-line-paper pt-6">
                <span className="text-xs font-medium text-ink-muted">
                  {copy.contact.orEmail}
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
                  <span className="font-condensed text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-red-ink group-hover:text-on-red-muted">
                    {copy.contact.calEyebrow}
                  </span>
                  <Calendar size={22} weight="Filled" className="text-red-ink group-hover:text-paper" />
                </div>
                <div className="mt-8">
                  <h3 className="font-display text-3xl leading-tight text-ink group-hover:text-paper">
                    {copy.contact.calTitle}
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted group-hover:text-on-red-muted">
                    {copy.contact.calDesc}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-condensed text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-red-ink group-hover:text-paper">
                    <span>{copy.contact.calCta}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </a>

              <a
                href={buildWhatsAppUrl(copy.whatsappFloat.defaultMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between p-7 transition-all hover:bg-[#25D366] hover:text-[#062412] hover:shadow-[inset_0_0_40px_rgba(255,255,255,0.12)] sm:p-10"
              >
                <div className="flex items-center justify-between">
                  <span className="font-condensed text-[0.76rem] font-bold uppercase tracking-[0.14em] text-[#0E6E36] group-hover:text-[#062412]">
                    {copy.contact.waEyebrow}
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-[#062412] shadow-[0_0_20px_rgba(37,211,102,0.65)] transition-transform group-hover:scale-110 group-hover:bg-[#062412] group-hover:text-[#25D366]">
                    <WhatsAppIcon className="h-5 w-5" />
                  </span>
                </div>
                <div className="mt-8">
                  <h3 className="font-display text-3xl leading-tight text-ink group-hover:text-[#062412]">
                    {copy.contact.waTitle}
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted group-hover:text-[#062412]/90">
                    {copy.contact.waDesc}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-condensed text-[0.8rem] font-bold uppercase tracking-[0.12em] text-[#0E6E36] group-hover:text-[#062412]">
                    <span>{copy.contact.waCta}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </a>
            </div>
          </EditorialReveal>
        </div>
      </section>
    </>
  );
}
