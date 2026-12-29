"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Plus,
} from "lucide-react";
import {
  Calendar,
  CheckCircle,
  ClockCircle,
  ServiceReicon,
} from "@/components/ui/ReiconMap";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { useLanguage } from "@/lib/i18n";
import { HOME_COPY, getLocalizedContent } from "@/data/siteCopy";
import { SITE, buildWhatsAppUrl } from "@/lib/site";
import { EDITORIAL_EASE } from "./motion/MotionPrimitives";

export function ServicesIndex() {
  const { locale } = useLanguage();
  const copy = HOME_COPY[locale].services;
  const services = getLocalizedContent(locale).services;
  const [activeId, setActiveId] = useState<string>(services[0].id);

  return (
    <div className="divide-y divide-line-paper border-y border-line-paper">
      {services.map((service) => {
        const isOpen = activeId === service.id;

        return (
          <div
            key={service.id}
            className={`relative transition-colors duration-250 ${
              isOpen ? "bg-paper-soft/35" : "hover:bg-paper-soft/55"
            }`}
          >
            {/* Barra lateral activa */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-y-0 left-0 w-[3px] origin-top bg-red-ink transition-transform duration-300 ${
                isOpen ? "scale-y-100" : "scale-y-0"
              }`}
            />

            <button
              id={`service-trigger-${service.id}`}
              type="button"
              onClick={() => setActiveId(isOpen ? "" : service.id)}
              aria-expanded={isOpen}
              aria-controls={isOpen ? `panel-${service.id}` : undefined}
              className="group grid w-full grid-cols-12 items-center gap-4 px-5 py-7 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-ink sm:px-8 sm:py-8 lg:px-12"
            >
              <span className="col-span-2 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-red-ink/10 text-red-ink transition-colors duration-200 group-hover:bg-red-ink group-hover:text-paper sm:col-span-1">
                <ServiceReicon id={service.id} size={22} />
              </span>

              <div className="col-span-8 sm:col-span-6 lg:col-span-5">
                <p className="font-condensed inline-flex items-center gap-1.5 text-[0.75rem] font-bold uppercase tracking-[0.12em] text-red-ink">
                  <span className="font-mono text-[0.68rem]">{service.index}</span>
                  <span>·</span>
                  <span>{service.category}</span>
                </p>
                <h3 className="font-display mt-1 text-[1.45rem] leading-[1.1] text-ink transition-colors duration-200 group-hover:text-red-ink sm:text-[1.8rem]">
                  {service.title}
                </h3>
              </div>

              <p className="hidden text-[0.92rem] font-medium leading-relaxed text-ink/80 lg:col-span-4 lg:block">
                {service.summary}
              </p>

              <div className="col-span-2 flex items-center justify-end gap-3 sm:col-span-5 lg:col-span-2">
                <span className="hidden rounded-full border border-red-ink/25 bg-red-ink/5 px-2.5 py-1 font-condensed text-[0.72rem] font-bold uppercase tracking-[0.08em] text-red-ink sm:inline">
                  {service.timeline}
                </span>
                <m.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    isOpen
                      ? "border-red-ink bg-red-ink text-paper"
                      : "border-line-paper-strong text-ink group-hover:border-red-ink group-hover:text-red-ink"
                  }`}
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </m.span>
              </div>
            </button>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <m.div
                  key={`panel-${service.id}`}
                  id={`panel-${service.id}`}
                  role="region"
                  aria-labelledby={`service-trigger-${service.id}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
                  className="overflow-hidden border-t border-line-paper bg-paper-soft/65"
                >
                  <div className="grid gap-8 px-5 pt-7 pb-9 sm:px-8 lg:grid-cols-12 lg:px-12">
                    <div className="lg:col-span-1" />

                    <div className="space-y-5 lg:col-span-5">
                      <p className="text-[0.98rem] font-medium leading-relaxed text-ink">
                        {service.description}
                      </p>

                      <div className="rounded-r-md border-l-4 border-red-ink bg-paper px-4 py-3">
                        <p className="font-condensed text-[0.74rem] font-bold uppercase tracking-[0.12em] text-red-ink">
                          {copy.idealForLabel}
                        </p>
                        <p className="mt-1 text-sm font-medium leading-relaxed text-ink/85">
                          {service.idealFor}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        {service.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-line-paper-strong bg-paper px-2.5 py-1 font-mono text-[0.7rem] font-medium text-ink"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col justify-between gap-6 lg:col-span-6 lg:pl-6">
                      <div>
                        <div className="flex items-center justify-between gap-4 border-b border-line-paper pb-3">
                          <span className="font-condensed text-[0.78rem] font-bold uppercase tracking-[0.12em] text-ink">
                            {copy.deliverablesLabel}
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-red-ink/10 px-2.5 py-1 font-condensed text-[0.74rem] font-bold uppercase tracking-[0.06em] text-red-ink">
                            <ClockCircle size={14} weight="Filled" />
                            {service.timeline}
                          </span>
                        </div>

                        <ul className="mt-4 space-y-2.5">
                          {service.deliverables.map((item, dIdx) => (
                            <m.li
                              key={item}
                              initial={{ opacity: 0, x: -8 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{
                                duration: 0.28,
                                delay: dIdx * 0.05,
                                ease: EDITORIAL_EASE,
                              }}
                              className="flex items-start gap-2.5 text-[0.92rem] font-semibold leading-snug text-ink"
                            >
                              <CheckCircle size={18} weight="Filled" className="mt-0.5 shrink-0 text-red-ink" />
                              <span>{item}</span>
                            </m.li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <a
                          href={SITE.calendarUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-red-ink px-5 py-2.5 text-xs font-semibold text-paper transition-transform hover:-translate-y-0.5 hover:bg-red-deep"
                        >
                          <Calendar size={15} weight="Filled" />
                          <span>{copy.bookBtn}</span>
                        </a>
                        <a
                          href={buildWhatsAppUrl(service.whatsappPrompt)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-bold text-[#062412] shadow-[0_0_20px_rgba(37,211,102,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#1ebe5d] hover:shadow-[0_0_28px_rgba(37,211,102,0.7)]"
                        >
                          <WhatsAppIcon className="h-4 w-4" />
                          <span>{copy.whatsappBtn}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                        <Link
                          href={`/servicios#${service.id}`}
                          className="inline-flex items-center gap-1.5 px-2 py-2 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-ink-muted transition-colors hover:text-red-ink"
                        >
                          <span>{copy.detailLink}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </m.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
