"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  MessageCircle,
  Plus,
  Minus,
} from "lucide-react";
import { SERVICES } from "@/data/content";
import { SITE, buildWhatsAppUrl } from "@/lib/site";

export function ServicesIndex() {
  const [activeId, setActiveId] = useState<string>(SERVICES[0].id);

  return (
    <div className="divide-y divide-line-paper border-y border-line-paper">
      {SERVICES.map((service) => {
        const isOpen = activeId === service.id;

        return (
          <div
            key={service.id}
            className="transition-colors duration-200 hover:bg-paper-soft/55"
          >
            <button
              id={`service-trigger-${service.id}`}
              type="button"
              onClick={() => setActiveId(isOpen ? "" : service.id)}
              aria-expanded={isOpen}
              aria-controls={isOpen ? `panel-${service.id}` : undefined}
              className="grid w-full grid-cols-12 items-center gap-4 px-5 py-7 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-ink sm:px-8 sm:py-8 lg:px-12"
            >
              <span className="col-span-2 font-mono text-xs tracking-[0.14em] text-red-ink sm:col-span-1">
                {service.index}
              </span>

              <div className="col-span-8 sm:col-span-6 lg:col-span-5">
                <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-ink-muted">
                  {service.category}
                </p>
                <h3 className="font-display mt-1 text-[1.75rem] leading-[1.06] text-ink sm:text-[2.15rem]">
                  {service.title}
                </h3>
              </div>

              <p className="hidden text-sm leading-relaxed text-ink-muted lg:col-span-4 lg:block">
                {service.summary}
              </p>

              <div className="col-span-2 flex items-center justify-end gap-3 sm:col-span-5 lg:col-span-2">
                <span className="hidden font-mono text-[0.68rem] uppercase tracking-[0.12em] text-ink-muted sm:inline lg:hidden">
                  {service.timeline}
                </span>
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    isOpen
                      ? "border-red-ink bg-red-ink text-paper"
                      : "border-line-paper-strong text-ink"
                  }`}
                >
                  {isOpen ? (
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  )}
                </span>
              </div>
            </button>

            {isOpen ? (
              <div
                id={`panel-${service.id}`}
                role="region"
                aria-labelledby={`service-trigger-${service.id}`}
                className="animate-panel grid gap-8 border-t border-line-paper bg-paper-soft/65 px-5 pt-7 pb-9 sm:px-8 lg:grid-cols-12 lg:px-12"
              >
                <div className="lg:col-span-1" />

                <div className="space-y-5 lg:col-span-5">
                  <p className="text-[0.96rem] leading-relaxed text-ink/90">
                    {service.description}
                  </p>

                  <div className="border-l-2 border-red-ink pl-4">
                    <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-red-ink">
                      Ideal para
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                      {service.idealFor}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {service.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-line-paper-strong bg-paper px-2.5 py-1 font-mono text-[0.68rem] text-ink-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-6 lg:col-span-6 lg:pl-6">
                  <div>
                    <div className="flex items-center justify-between gap-4 border-b border-line-paper pb-3">
                      <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink-muted">
                        Entregables clave
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] text-red-ink">
                        <Clock className="h-3.5 w-3.5" />
                        {service.timeline}
                      </span>
                    </div>

                    <ul className="mt-4 space-y-2.5">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-snug text-ink"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-red-ink" />
                          <span>{item}</span>
                        </li>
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
                      <Calendar className="h-3.5 w-3.5" />
                      <span>Agendar este servicio</span>
                    </a>
                    <a
                      href={buildWhatsAppUrl(service.whatsappPrompt)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-ink/25 bg-paper px-5 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-red-ink hover:text-red-ink"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>Consultar por WhatsApp</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <Link
                      href={`/servicios#${service.id}`}
                      className="inline-flex items-center gap-1.5 px-2 py-2 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-ink-muted transition-colors hover:text-red-ink"
                    >
                      <span>Ver detalle</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
