"use client";

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, Check, X, Calendar, MessageCircle } from "lucide-react";
import { CASE_BLUEPRINTS, type CaseBlueprint } from "@/data/content";
import { SITE, buildWhatsAppUrl } from "@/lib/site";

export function CaseShowcase() {
  const [selected, setSelected] = useState<CaseBlueprint | null>(null);
  const portalRef = useRef<HTMLDivElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!selected) return;

    // Aísla el fondo con `inert` para que lectores de pantalla y teclado no salgan del modal
    const portalEl = portalRef.current;
    if (!portalEl) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const siblings = Array.from(document.body.children).filter(
      (el): el is HTMLElement =>
        el instanceof HTMLElement &&
        el !== portalEl &&
        !el.contains(portalEl) &&
        el.tagName !== "SCRIPT"
    );
    const prevInert = siblings.map((el) => ({
      el,
      inert: el.inert,
      ariaHidden: el.getAttribute("aria-hidden"),
    }));
    for (const el of siblings) {
      el.inert = true;
      el.setAttribute("aria-hidden", "true");
    }

    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelected(null);
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;
        if (!dialogRef.current.contains(active)) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        } else if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      for (const item of prevInert) {
        item.el.inert = item.inert;
        if (item.ariaHidden === null) {
          item.el.removeAttribute("aria-hidden");
        } else {
          item.el.setAttribute("aria-hidden", item.ariaHidden);
        }
      }
      window.removeEventListener("keydown", onKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [selected]);

  if (CASE_BLUEPRINTS.length === 0) {
    return (
      <div className="p-8 text-sm text-ink-muted">
        Aún no hay modelos de implementación publicados.
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-px bg-line-paper md:grid-cols-2">
        {CASE_BLUEPRINTS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={(e) => {
              lastTriggerRef.current = e.currentTarget;
              setSelected(item);
            }}
            className="group flex flex-col justify-between bg-paper p-7 text-left transition-colors duration-200 hover:bg-paper-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-ink sm:p-10"
          >
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-line-paper pb-4">
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-red-ink">
                  {item.index} · {item.category}
                </span>
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-ink-muted">
                  {item.duration}
                </span>
              </div>

              <p className="mt-6 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-muted">
                {item.sector}
              </p>
              <h3 className="font-display mt-2 text-3xl leading-[1.08] text-ink sm:text-[2.3rem]">
                {item.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                {item.summary}
              </p>
            </div>

            <div className="mt-8 flex items-end justify-between gap-4 pt-4">
              <div className="flex flex-wrap gap-1.5">
                {item.stack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="border border-line-paper-strong px-2 py-0.5 font-mono text-[0.64rem] text-ink-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-red-ink transition-transform duration-200 group-hover:translate-x-1">
                <span>Leer blueprint</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Editorial Modal via Portal above sticky navbar */}
      {selected && typeof document !== "undefined"
        ? createPortal(
            <div
              ref={portalRef}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/70 p-4 backdrop-blur-xs sm:p-6"
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-modal-title"
              onClick={() => setSelected(null)}
            >
              <div
                ref={dialogRef}
                className="editorial-sheet animate-panel relative max-h-[88vh] w-full max-w-3xl overflow-y-auto border border-line-paper-strong"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line-paper bg-paper px-6 py-3.5 sm:px-8">
                  <span className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-red-ink">
                    {selected.index} · {selected.sector}
                  </span>
                  <button
                    ref={closeBtnRef}
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Cerrar caso de estudio"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-line-paper-strong text-ink transition-colors hover:bg-red-ink hover:text-paper focus:outline-none focus-visible:ring-2 focus-visible:ring-red-ink"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="space-y-6 p-6 sm:p-8">
                  <div>
                    <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-muted">
                      Modelo de implementación · Duración típica:{" "}
                      {selected.duration}
                    </p>
                    <h3
                      id="case-modal-title"
                      className="font-display mt-1.5 text-3xl leading-[1.06] text-ink sm:text-[2.65rem]"
                    >
                      {selected.title}
                    </h3>
                  </div>

                  <div className="grid gap-5 border-y border-line-paper py-5 sm:grid-cols-2">
                    <div>
                      <h4 className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-red-ink">
                        El reto operativo
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                        {selected.challenge}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-red-ink">
                        Arquitectura propuesta
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                        {selected.architecture}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink-muted">
                      Impacto esperado en negocio
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {selected.impact.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-ink"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-red-ink" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {selected.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-line-paper-strong bg-paper-soft px-3 py-1 font-mono text-[0.7rem] text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 border-t border-line-paper pt-5">
                    <a
                      href={SITE.calendarUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-red-ink px-5 py-2.5 text-xs font-semibold text-paper transition-colors hover:bg-red-deep"
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      <span>Agendar un caso similar</span>
                    </a>
                    <a
                      href={buildWhatsAppUrl(
                        `Hola nyuk.hub, vi el blueprint "${selected.title}" y quiero evaluar algo similar para mi empresa.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-5 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-red-ink hover:text-red-ink"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>Hablar por WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </>
  );
}
