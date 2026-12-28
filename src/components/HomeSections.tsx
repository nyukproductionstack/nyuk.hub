"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Calendar, MessageCircle } from "lucide-react";
import { SITE, buildWhatsAppUrl } from "@/lib/site";
import { useLanguage } from "@/lib/i18n";
import { HOME_COPY, getLocalizedContent } from "@/data/siteCopy";
import { ServicesIndex } from "@/components/ServicesIndex";
import { CaseShowcase } from "@/components/CaseShowcase";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { LogoLoop } from "@/components/fx/LogoLoop";
import { TextType } from "@/components/fx/TextType";
import { StickyWords } from "@/components/fx/StickyWords";
import { ScrollExpand } from "@/components/fx/ScrollExpand";
import { CanvasSequence } from "@/components/fx/CanvasSequence";
import { StackAccordionCards } from "@/components/fx/StackAccordionCards";
import { DitherVeil } from "@/components/fx/DitherVeil";
import { ParallaxLayers } from "@/components/fx/ParallaxLayers";
import {
  EditorialReveal,
  EditorialRule,
  EditorialStagger,
  EditorialStaggerItem,
} from "@/components/motion/MotionPrimitives";

export function HomeSections() {
  const { locale } = useLanguage();
  const copy = HOME_COPY[locale];
  const { principles, techStack } = getLocalizedContent(locale);

  return (
    <>
      {/* Degradado 01 → 02: negro cinematográfico hacia carmesí profundo */}
      <div
        aria-hidden="true"
        className="h-20 bg-gradient-to-b from-[#040405] via-[#340609] to-[#8e1216] sm:h-24"
      />

      <div className="bg-gradient-to-b from-[#8e1216] via-[#a31619] to-[#b81b1d]">
        <LogoLoop />

        {/* ─── 02. SERVICIOS ─── */}
        <section
          id="servicios"
          className="mx-auto max-w-7xl scroll-mt-24 px-5 pt-14 pb-12 sm:px-8 lg:px-10 lg:pt-20 lg:pb-16"
        >
          <EditorialReveal y={24} className="editorial-sheet border border-paper/40">
            <div className="grid gap-8 px-5 pt-12 pb-10 sm:px-8 lg:grid-cols-12 lg:px-12 lg:pt-16 lg:pb-12">
              <div className="lg:col-span-7">
                <p className="font-condensed text-[0.82rem] font-semibold uppercase tracking-[0.14em] text-red-ink">
                  {copy.services.eyebrow}
                </p>
                <p className="mt-2 min-h-[1.6rem] font-mono text-xs font-medium text-ink-muted sm:text-sm">
                  <TextType
                    prefix={locale === "en" ? "Focus → " : "Especialidad → "}
                    text={
                      locale === "en"
                        ? [
                            "Custom software & SaaS",
                            "Automation & applied AI",
                            "Cloud & API architecture",
                            "Mobile apps & UX/UI",
                            "Executive tech consulting",
                          ]
                        : [
                            "Software a medida y SaaS",
                            "Automatización e IA aplicada",
                            "Arquitectura Cloud y APIs",
                            "Apps móviles y diseño UX/UI",
                            "Consultoría tecnológica",
                          ]
                    }
                  />
                </p>
                <h2 className="font-impact mt-3 text-[clamp(2.3rem,4.7vw,4.1rem)] uppercase leading-[1.02] text-ink">
                  {copy.services.titleStart}{" "}
                  <span className="text-red-ink">
                    {copy.services.titleAccent}
                  </span>
                  .
                </h2>
              </div>

              <div className="flex flex-col justify-end lg:col-span-5 lg:items-end lg:text-right">
                <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
                  {copy.services.description}
                </p>
                <Link
                  href="/servicios"
                  className="mt-5 inline-flex items-center gap-2 border-b border-red-ink pb-1 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-red-ink transition-opacity hover:opacity-75"
                >
                  <span>{copy.services.catalogLink}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <ServicesIndex />

            <div className="flex flex-col items-start justify-between gap-4 px-5 py-6 sm:flex-row sm:items-center sm:px-8 lg:px-12">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-muted">
                {copy.services.footerPrompt}
              </p>
              <a
                href={buildWhatsAppUrl(copy.services.footerWhatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-[0.72rem] font-medium uppercase tracking-[0.14em] text-red-ink transition-transform hover:translate-x-0.5"
              >
                <span>{copy.services.footerCta}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </EditorialReveal>
        </section>
      </div>

      {/* Marco expandible en scroll con imagen del centro de arquitectura digital */}
      <ScrollExpand
        src="/images/studio-showcase.jpg"
        alt={
          locale === "en"
            ? "Minimalist obsidian and crimson digital engineering studio"
            : "Estudio minimalista de ingeniería digital en negro obsidiana y rojo carmesí"
        }
      />

      {/* Lista sticky cromática "Podemos / We can..." */}
      <StickyWords />

      {/* Degradado 02 → 03: vino profundo hacia burdeos aterciopelado */}
      <div
        aria-hidden="true"
        className="h-16 bg-gradient-to-b from-[#1a0406] via-[#260508] to-[#2e0609] sm:h-20"
      />

      {/* ─── 03. ENFOQUE ─── */}
      <section
        id="enfoque"
        className="scroll-mt-24 bg-gradient-to-b from-[#2e0609] via-[#1c0406] to-[#2b0608] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <EditorialReveal className="lg:col-span-5">
              <p className="font-condensed text-[0.82rem] font-semibold uppercase tracking-[0.14em] text-on-red-muted">
                {copy.approach.eyebrow}
              </p>
              <h2 className="font-impact mt-4 text-[clamp(2.3rem,4.4vw,3.9rem)] uppercase leading-[1.04] text-on-red">
                {copy.approach.titleStart}{" "}
                <span className="font-brush inline-block px-1 text-[1.14em] normal-case text-[#ff3b47]">
                  {copy.approach.titleAccent}
                </span>{" "}
                {copy.approach.titleEnd}
              </h2>
              <p className="mt-6 text-[0.98rem] leading-relaxed text-on-red-muted">
                {copy.approach.description}
              </p>
            </EditorialReveal>

            <EditorialStagger
              stagger={0.09}
              className="divide-y divide-line-red border-y border-line-red lg:col-span-7"
            >
              {principles.map((principle) => (
                <EditorialStaggerItem
                  key={principle.index}
                  className="group grid gap-3 py-8 transition-colors duration-250 hover:bg-white/[0.03] sm:grid-cols-12 sm:gap-6 sm:px-3"
                >
                  <span className="font-block text-xs text-[#ff4a55] sm:col-span-2">
                    {principle.index}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-impact text-2xl uppercase leading-tight text-on-red transition-transform duration-300 group-hover:translate-x-1 sm:text-[2rem]">
                      {principle.title}
                    </h3>
                    <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-on-red-muted sm:text-[0.96rem]">
                      {principle.description}
                    </p>
                  </div>
                </EditorialStaggerItem>
              ))}
            </EditorialStagger>
          </div>
        </div>
      </section>

      {/* Degradado 03 → 04: burdeos profundo hacia rojo carmesí */}
      <div
        aria-hidden="true"
        className="h-20 bg-gradient-to-b from-[#2b0608] via-[#751014] to-[#c11d1f] sm:h-24"
      />

      {/* ─── 04. CASOS / BLUEPRINTS ─── */}
      <section
        id="casos"
        className="scroll-mt-24 bg-gradient-to-b from-[#c11d1f] via-[#ab1719] to-[#8a1114] py-8 sm:py-12"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <EditorialReveal y={24} className="editorial-sheet border border-paper/40">
            <div className="grid gap-6 border-b border-line-paper px-5 py-12 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-14">
              <div className="lg:col-span-7">
                <p className="font-condensed text-[0.82rem] font-semibold uppercase tracking-[0.14em] text-red-ink">
                  {copy.cases.eyebrow}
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
                <p className="max-w-sm text-sm leading-relaxed text-ink-muted lg:text-right">
                  {copy.cases.description}
                </p>
              </div>
            </div>

            <CaseShowcase />
          </EditorialReveal>
        </div>
      </section>

      {/* Secuencia procedural en <canvas> sincronizada al scroll */}
      <CanvasSequence />

      {/* Degradado 04 → 05: vino oscuro hacia obsidiana */}
      <div
        aria-hidden="true"
        className="h-16 bg-gradient-to-b from-[#260609] via-[#190407] to-[#120406] sm:h-20"
      />

      {/* ─── 05. METODOLOGÍA ─── */}
      <section
        id="metodo"
        className="scroll-mt-24 bg-gradient-to-b from-[#120406] via-[#260609] to-[#4c0b0e] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <EditorialReveal className="flex flex-col justify-between gap-6 pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="font-condensed text-[0.82rem] font-semibold uppercase tracking-[0.14em] text-[#ff4a55]">
                {copy.method.eyebrow}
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

      {/* Tarjetas apilables estilo acordeón vinculadas al scroll */}
      <StackAccordionCards />

      {/* Degradado 05 → 06: vino oscuro hacia rojo editorial */}
      <div
        aria-hidden="true"
        className="h-16 bg-gradient-to-b from-[#680d10] via-[#8f1216] to-[#b5191c] sm:h-20"
      />

      {/* ─── 06. STACK TECNOLÓGICO ─── */}
      <section className="bg-gradient-to-b from-[#b5191c] via-[#961416] to-[#680d10] py-8 sm:py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <EditorialReveal
            y={22}
            className="editorial-sheet border border-paper/40 px-5 py-12 sm:px-8 lg:px-12 lg:py-16"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-line-paper pb-8 lg:flex-row lg:items-end">
              <div>
                <p className="font-condensed text-[0.82rem] font-semibold uppercase tracking-[0.14em] text-red-ink">
                  {copy.stack.eyebrow}
                </p>
                <h2 className="font-impact mt-2 text-3xl uppercase leading-tight text-ink sm:text-5xl">
                  {copy.stack.titleStart}{" "}
                  <span className="text-red-ink">
                    {copy.stack.titleAccent}
                  </span>
                  .
                </h2>
              </div>
              <p className="max-w-sm text-sm text-ink-muted">
                {copy.stack.description}
              </p>
            </div>

            <EditorialStagger
              stagger={0.07}
              className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
            >
              {techStack.map((group) => (
                <EditorialStaggerItem key={group.group}>
                  <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-red-ink">
                    {group.group}
                  </h3>
                  <ul className="mt-4 divide-y divide-line-paper border-t border-line-paper">
                    {group.items.map((tech) => (
                      <li
                        key={tech}
                        className="group flex items-center justify-between py-2.5 text-sm font-medium text-ink transition-colors duration-200 hover:bg-paper-soft/70 hover:text-red-ink"
                      >
                        <span className="transition-transform duration-200 group-hover:translate-x-1.5">
                          {tech}
                        </span>
                        <span
                          aria-hidden="true"
                          className="font-mono text-[0.65rem] text-red-ink opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 -translate-x-1"
                        >
                          →
                        </span>
                      </li>
                    ))}
                  </ul>
                </EditorialStaggerItem>
              ))}
            </EditorialStagger>

            <div className="mt-10 border-t border-line-paper pt-8">
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-condensed text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-red-ink">
                  {locale === "en"
                    ? "INTERACTIVE PREVIEW · DITHER REVEAL"
                    : "VISTA INTERACTIVA · REVELADO DITHER"}
                </p>
                <p className="text-xs text-ink-muted">
                  {locale === "en"
                    ? "Hover or click inside the frame to reveal the studio."
                    : "Pasa el cursor o haz clic para revelar el estudio."}
                </p>
              </div>
              <DitherVeil
                src="/images/studio-showcase.jpg"
                alt={
                  locale === "en"
                    ? "Interactive halftone reveal of nyuk.hub command center"
                    : "Revelado interactivo del centro de ingeniería nyuk.hub"
                }
              />
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* Degradado 06 → 07: carmesí profundo hacia obsidiana rojiza */}
      <div
        aria-hidden="true"
        className="h-20 bg-gradient-to-b from-[#680d10] via-[#2b0608] to-[#0f0305] sm:h-24"
      />

      {/* ─── 07. PREGUNTAS FRECUENTES ─── */}
      <section
        id="faq"
        className="scroll-mt-24 bg-gradient-to-b from-[#0f0305] via-[#210507] to-[#4f0b0e] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            <EditorialReveal className="lg:col-span-4">
              <p className="font-condensed text-[0.82rem] font-semibold uppercase tracking-[0.14em] text-[#ff4a55]">
                {copy.faq.eyebrow}
              </p>
              <h2 className="font-impact mt-3 text-[clamp(2.2rem,4.1vw,3.5rem)] uppercase leading-[1.03] text-on-red">
                {copy.faq.titleStart}{" "}
                <span className="text-[#ff3b47]">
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

      {/* Escena parallax multicapa previa al cierre */}
      <ParallaxLayers />

      {/* Degradado 07 → 08: negro hacia rojo encendido */}
      <div
        aria-hidden="true"
        className="h-16 bg-gradient-to-b from-[#040405] via-[#6e0f13] to-[#b5191c] sm:h-20"
      />

      {/* ─── 08. CIERRE DE CONVERSIÓN: AGENDA & WHATSAPP ─── */}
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
                <p className="font-condensed text-[0.82rem] font-semibold uppercase tracking-[0.14em] text-red-ink">
                  {copy.contact.eyebrow}
                </p>
                <h2 className="font-impact mt-4 text-[clamp(2.4rem,4.8vw,4.1rem)] uppercase leading-[1.03] text-ink">
                  {copy.contact.titleStart}{" "}
                  <span className="font-brush inline-block px-1 text-[1.12em] normal-case text-red-ink">
                    {copy.contact.titleAccent}
                  </span>{" "}
                  {copy.contact.titleEnd}
                </h2>
                <p className="mt-5 max-w-lg text-[0.98rem] leading-relaxed text-ink-muted">
                  {copy.contact.description}
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-line-paper pt-6">
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-muted">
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
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-red-ink group-hover:text-on-red-muted">
                    {copy.contact.calEyebrow}
                  </span>
                  <Calendar className="h-5 w-5 text-red-ink group-hover:text-paper" />
                </div>
                <div className="mt-8">
                  <h3 className="font-display text-3xl leading-tight text-ink group-hover:text-paper">
                    {copy.contact.calTitle}
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted group-hover:text-on-red-muted">
                    {copy.contact.calDesc}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-red-ink group-hover:text-paper">
                    <span>{copy.contact.calCta}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </a>

              <a
                href={buildWhatsAppUrl(copy.whatsappFloat.defaultMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between p-7 transition-colors hover:bg-ink hover:text-paper sm:p-10"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-red-ink group-hover:text-paper/70">
                    {copy.contact.waEyebrow}
                  </span>
                  <MessageCircle className="h-5 w-5 text-ink group-hover:text-paper" />
                </div>
                <div className="mt-8">
                  <h3 className="font-display text-3xl leading-tight text-ink group-hover:text-paper">
                    {copy.contact.waTitle}
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted group-hover:text-paper/75">
                    {copy.contact.waDesc}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ink group-hover:text-paper">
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
