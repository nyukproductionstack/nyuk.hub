"use client";

import { useState, useEffect, useRef, useCallback, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import useEmblaCarousel from "embla-carousel-react";
import { AnimatePresence, m, useReducedMotion, useScroll, useTransform } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  X,
  Calendar,
  LayoutGrid,
  GalleryHorizontalEnd,
  MessageCircle,
} from "lucide-react";
import { CaseReicon } from "@/components/ui/ReiconMap";
import { type CaseBlueprint } from "@/data/content";
import { useLanguage } from "@/lib/i18n";
import { HOME_COPY, getLocalizedContent } from "@/data/siteCopy";
import { SITE, buildWhatsAppUrl } from "@/lib/site";
import { EDITORIAL_EASE, VIEWPORT_ONCE } from "./motion/MotionPrimitives";

type ViewMode = "carousel" | "grid";

const emptySubscribe = () => () => {};

export function CaseShowcase() {
  const { locale } = useLanguage();
  const copy = HOME_COPY[locale].cases;
  const blueprints = getLocalizedContent(locale).cases;

  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const shouldReduceMotion = useReducedMotion();
  const [view, setView] = useState<ViewMode>("carousel");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = blueprints.find((b) => b.id === selectedId) ?? null;
  const [carouselState, setCarouselState] = useState({
    activeIndex: 0,
    snapCount: blueprints.length,
    canPrev: false,
    canNext: blueprints.length > 1,
  });

  const scrollTrackRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress: carouselScrollProgress } = useScroll({
    target: scrollTrackRef,
    offset: ["start end", "end start"],
  });
  const scrollGlideX = useTransform(
    carouselScrollProgress,
    [0.1, 0.9],
    shouldReduceMotion ? [0, 0] : [28, -96]
  );

  const portalRef = useRef<HTMLDivElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    dragFree: false,
  });

  const syncCarouselState = useCallback(() => {
    if (!emblaApi) return;
    setCarouselState({
      activeIndex: emblaApi.selectedScrollSnap(),
      snapCount: emblaApi.scrollSnapList().length || blueprints.length,
      canPrev: emblaApi.canScrollPrev(),
      canNext: emblaApi.canScrollNext(),
    });
  }, [emblaApi, blueprints.length]);

  useEffect(() => {
    if (!emblaApi || view !== "carousel") return;
    const rafId = window.requestAnimationFrame(syncCarouselState);
    emblaApi.on("select", syncCarouselState);
    emblaApi.on("reInit", syncCarouselState);
    return () => {
      window.cancelAnimationFrame(rafId);
      emblaApi.off("select", syncCarouselState);
      emblaApi.off("reInit", syncCarouselState);
    };
  }, [emblaApi, view, syncCarouselState]);

  useEffect(() => {
    if (!selected) return;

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
        setSelectedId(null);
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

  const handleCarouselKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!emblaApi) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      emblaApi.scrollNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      emblaApi.scrollPrev();
    }
  };

  if (blueprints.length === 0) {
    return (
      <div className="p-8 text-sm text-ink-muted">{copy.empty}</div>
    );
  }

  const { activeIndex, snapCount, canPrev, canNext } = carouselState;
  const progressPct =
    snapCount > 1 ? ((activeIndex + 1) / snapCount) * 100 : 100;

  const renderCard = (item: CaseBlueprint, idx: number, inCarousel: boolean) => (
    <m.button
      key={item.id}
      type="button"
      onClick={(e) => {
        lastTriggerRef.current = e.currentTarget;
        setSelectedId(item.id);
      }}
      initial={inCarousel ? undefined : { opacity: 0, y: 18 }}
      whileInView={inCarousel ? undefined : { opacity: 1, y: 0 }}
      viewport={inCarousel ? undefined : VIEWPORT_ONCE}
      transition={{ duration: 0.52, delay: idx * 0.07, ease: EDITORIAL_EASE }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.992 }}
      className={`group relative flex h-full w-full flex-col justify-between overflow-hidden bg-paper p-7 text-left transition-colors duration-250 hover:bg-paper-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-ink sm:p-10 ${
        inCarousel ? "border border-line-paper-strong" : ""
      }`}
    >
      {/* Trazo superior rojo que se dibuja en hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-red-ink transition-transform duration-400 ease-out group-hover:scale-x-100"
      />

      <div>
        <div className="flex items-center justify-between gap-4 border-b border-line-paper pb-4">
          <span className="font-condensed inline-flex items-center gap-2 text-[0.78rem] font-bold uppercase tracking-[0.1em] text-red-ink">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-red-ink/10 text-red-ink transition-colors group-hover:bg-red-ink group-hover:text-paper">
              <CaseReicon id={item.id} size={17} />
            </span>
            <span>{item.index} · {item.category}</span>
          </span>
          <span className="rounded-full bg-ink/5 px-2.5 py-0.5 font-condensed text-[0.72rem] font-bold uppercase tracking-[0.08em] text-ink/80">
            {item.duration}
          </span>
        </div>

        <p className="mt-5 font-condensed text-[0.74rem] font-bold uppercase tracking-[0.12em] text-red-ink">
          {item.sector}
        </p>
        <h3 className="font-display mt-1.5 text-[1.65rem] leading-[1.12] text-ink transition-colors duration-200 group-hover:text-red-ink sm:text-[1.95rem]">
          {item.title}
        </h3>
        <p className="mt-3 text-[0.94rem] font-medium leading-relaxed text-ink/80">
          {item.summary}
        </p>
      </div>

      <div className="mt-7 flex items-end justify-between gap-4 border-t border-line-paper/80 pt-4">
        <div className="flex flex-wrap gap-1.5">
          {item.stack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="rounded border border-line-paper-strong bg-paper px-2 py-0.5 font-mono text-[0.68rem] font-medium text-ink transition-colors group-hover:border-red-ink/40"
            >
              {tech}
            </span>
          ))}
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-red-ink px-3.5 py-1.5 font-condensed text-[0.76rem] font-bold uppercase tracking-[0.1em] text-paper transition-transform duration-250 group-hover:translate-x-0.5">
          <span>{copy.readBlueprint}</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </m.button>
  );

  return (
    <>
      {/* Barra de control: vista Carrusel / Cuadrícula + controles de navegación */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line-paper bg-paper-soft/50 px-5 py-3.5 sm:px-8 lg:px-12">
        <div
          role="group"
          aria-label={copy.viewModeLabel}
          className="relative inline-grid grid-cols-2 border border-line-paper-strong bg-paper p-0.5"
        >
          <m.span
            aria-hidden="true"
            animate={{ x: view === "carousel" ? "0%" : "100%" }}
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
            className="pointer-events-none absolute top-0.5 bottom-0.5 left-0.5 w-[calc(50%-2px)] bg-red-ink"
          />
          <button
            type="button"
            onClick={() => setView("carousel")}
            aria-pressed={view === "carousel"}
            className={`relative z-10 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 font-mono text-[0.66rem] uppercase tracking-[0.12em] transition-colors ${
              view === "carousel" ? "text-paper" : "text-ink-muted hover:text-ink"
            }`}
          >
            <GalleryHorizontalEnd className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.carouselBtn}</span>
          </button>
          <button
            type="button"
            onClick={() => setView("grid")}
            aria-pressed={view === "grid"}
            className={`relative z-10 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 font-mono text-[0.66rem] uppercase tracking-[0.12em] transition-colors ${
              view === "grid" ? "text-paper" : "text-ink-muted hover:text-ink"
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.gridBtn}</span>
          </button>
        </div>

        {view === "carousel" ? (
          <div className="flex items-center gap-3">
            <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-muted tabular-nums">
              0{activeIndex + 1} / 0{snapCount}
            </span>
            <div className="hidden h-[2px] w-24 overflow-hidden bg-line-paper-strong sm:block">
              <m.div
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                className="h-full bg-red-ink"
              />
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => emblaApi?.scrollPrev()}
                disabled={!canPrev}
                aria-label={copy.prevLabel}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line-paper-strong bg-paper text-ink transition-colors hover:border-red-ink hover:bg-red-ink hover:text-paper focus:outline-none focus-visible:ring-2 focus-visible:ring-red-ink disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-line-paper-strong disabled:hover:bg-paper disabled:hover:text-ink"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => emblaApi?.scrollNext()}
                disabled={!canNext}
                aria-label={copy.nextLabel}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line-paper-strong bg-paper text-ink transition-colors hover:border-red-ink hover:bg-red-ink hover:text-paper focus:outline-none focus-visible:ring-2 focus-visible:ring-red-ink disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-line-paper-strong disabled:hover:bg-paper disabled:hover:text-ink"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : (
          <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-muted">
            {copy.visibleCount(blueprints.length)}
          </span>
        )}
      </div>

      {/* Vista Carrusel interactivo (arrastre táctil/mouse + flechas + teclado) */}
      <AnimatePresence mode="wait" initial={false}>
        {view === "carousel" ? (
          <m.div
            key="carousel"
            ref={scrollTrackRef}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="px-5 py-7 sm:px-8 sm:py-9 lg:px-12"
            onKeyDown={handleCarouselKeyDown}
            role="region"
            aria-roledescription="carrusel"
            aria-label="Blueprints de implementación"
          >
            <div
              ref={emblaRef}
              className="cursor-grab overflow-hidden active:cursor-grabbing"
            >
              <m.div
                style={{ x: scrollGlideX }}
                className="-ml-5 flex items-stretch will-change-transform sm:-ml-6"
              >
                {blueprints.map((item, idx) => (
                  <div
                    key={item.id}
                    className="min-w-0 flex-[0_0_90%] pl-5 sm:flex-[0_0_72%] sm:pl-6 lg:flex-[0_0_46%]"
                  >
                    {renderCard(item, idx, true)}
                  </div>
                ))}
              </m.div>
            </div>

            {/* Indicadores rápidos */}
            <div className="mt-6 flex items-center justify-between gap-4">
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-ink-muted">
                {copy.dragHint}
              </p>
              <div className="flex items-center gap-2">
                {Array.from({ length: snapCount }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => emblaApi?.scrollTo(idx)}
                    aria-label={copy.goToSlide(idx + 1)}
                    aria-current={activeIndex === idx ? "true" : undefined}
                    className={`h-1.5 transition-all duration-300 ${
                      activeIndex === idx
                        ? "w-7 bg-red-ink"
                        : "w-2 bg-line-paper-strong hover:bg-ink-muted"
                    }`}
                  />
                ))}
              </div>
            </div>
          </m.div>
        ) : (
          <m.div
            key="grid"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="grid gap-px bg-line-paper md:grid-cols-2"
          >
            {blueprints.map((item, idx) => renderCard(item, idx, false))}
          </m.div>
        )}
      </AnimatePresence>

      {/* Editorial Modal via Portal above sticky navbar */}
      {isClient
        ? createPortal(
            <AnimatePresence>
              {selected ? (
                <m.div
                  key="case-backdrop"
                  ref={portalRef}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                  className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/70 p-4 backdrop-blur-xs sm:p-6"
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="case-modal-title"
                  onClick={() => setSelectedId(null)}
                >
                  <m.div
                    key="case-sheet"
                    ref={dialogRef}
                    initial={{ opacity: 0, y: 24, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 16, scale: 0.985 }}
                    transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                    className="editorial-sheet relative max-h-[88vh] w-full max-w-3xl overflow-y-auto border border-line-paper-strong"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line-paper bg-paper px-6 py-3.5 sm:px-8">
                      <span className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-red-ink">
                        {selected.index} · {selected.sector}
                      </span>
                      <button
                        ref={closeBtnRef}
                        type="button"
                        onClick={() => setSelectedId(null)}
                        aria-label={copy.modalCloseLabel}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-line-paper-strong text-ink transition-colors hover:bg-red-ink hover:text-paper focus:outline-none focus-visible:ring-2 focus-visible:ring-red-ink"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="space-y-6 p-6 sm:p-8">
                      <div>
                        <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-muted">
                          {copy.modalDurationPrefix} {selected.duration}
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
                            {copy.modalChallenge}
                          </h4>
                          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                            {selected.challenge}
                          </p>
                        </div>
                        <div>
                          <h4 className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-red-ink">
                            {copy.modalArchitecture}
                          </h4>
                          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                            {selected.architecture}
                          </p>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink-muted">
                          {copy.modalImpact}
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
                          <span>{copy.modalBookBtn}</span>
                        </a>
                        <a
                          href={buildWhatsAppUrl(
                            copy.modalWhatsappMsg(selected.title)
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-5 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-red-ink hover:text-red-ink"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>{copy.modalWhatsappBtn}</span>
                        </a>
                      </div>
                    </div>
                  </m.div>
                </m.div>
              ) : null}
            </AnimatePresence>,
            document.body
          )
        : null}
    </>
  );
}
