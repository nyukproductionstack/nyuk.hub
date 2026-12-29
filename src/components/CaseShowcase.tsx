"use client";

import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  m,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  X,
  Calendar,
  LayoutGrid,
  GalleryHorizontalEnd,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { type CaseBlueprint } from "@/data/content";
import { useLanguage } from "@/lib/i18n";
import { HOME_COPY, getLocalizedContent } from "@/data/siteCopy";
import { SITE, buildWhatsAppUrl } from "@/lib/site";
import { CaseReicon } from "@/components/ui/ReiconMap";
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
  const rawReduceMotion = useReducedMotion();
  const shouldReduceMotion = isClient && Boolean(rawReduceMotion);
  const [view, setView] = useState<ViewMode>("carousel");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = blueprints.find((b) => b.id === selectedId) ?? null;

  const [maxShift, setMaxShift] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const runwayRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const portalRef = useRef<HTMLDivElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  const trackX = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, -maxShift]
  );

  const barScaleX = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(
      blueprints.length - 1,
      Math.max(0, Math.round(latest * (blueprints.length - 1)))
    );
    setActiveIndex(idx);
  });

  useEffect(() => {
    if (view !== "carousel") return;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const measure = () => {
      const overflow = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setMaxShift(overflow);
    };

    const raf = window.requestAnimationFrame(measure);
    const ro = new ResizeObserver(measure);
    ro.observe(viewport);
    ro.observe(track);
    window.addEventListener("resize", measure, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [view, blueprints.length]);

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

  const scrollToSlide = (targetIndex: number) => {
    const runway = runwayRef.current;
    if (!runway) return;
    const clamped = Math.max(0, Math.min(blueprints.length - 1, targetIndex));
    const ratio =
      blueprints.length > 1 ? clamped / (blueprints.length - 1) : 0;
    const runwayTop = runway.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(0, runway.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: runwayTop + ratio * scrollable,
      behavior: "smooth",
    });
  };

  if (blueprints.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-5 py-8 text-sm text-on-red-muted sm:px-8 lg:px-10">
        {copy.empty}
      </div>
    );
  }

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
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.99 }}
      className={`group editorial-sheet relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-paper/60 p-7 text-left transition-colors duration-250 hover:bg-paper-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-ink sm:p-9 ${
        inCarousel ? "min-h-[380px] sm:min-h-[420px]" : ""
      }`}
    >
      {/* Trazo superior rojo que se dibuja en hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-red-ink transition-transform duration-400 ease-out group-hover:scale-x-100"
      />

      <div>
        <div className="flex items-center justify-between gap-4 border-b border-line-paper pb-4">
          <span className="font-condensed inline-flex items-center gap-2 text-[0.78rem] font-bold uppercase tracking-[0.1em] text-red-ink">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-red-ink/10 text-red-ink transition-colors group-hover:bg-red-ink group-hover:text-paper">
              <CaseReicon id={item.id} size={17} />
            </span>
            <span>
              {item.index} · {item.category}
            </span>
          </span>
          <span className="rounded-full bg-ink/5 px-2.5 py-0.5 font-condensed text-[0.72rem] font-bold uppercase tracking-[0.08em] text-ink/80">
            {item.duration}
          </span>
        </div>

        <p className="mt-5 font-condensed text-[0.74rem] font-bold uppercase tracking-[0.12em] text-red-ink">
          {item.sector}
        </p>
        <h3 className="font-display mt-1.5 text-[1.6rem] leading-[1.12] text-ink transition-colors duration-200 group-hover:text-red-ink sm:text-[1.95rem]">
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

  const controlsBar = (
    <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
      <div
        role="group"
        aria-label={copy.viewModeLabel}
        className="relative inline-grid grid-cols-2 rounded-full border border-white/25 bg-black/25 p-1 backdrop-blur-md"
      >
        <m.span
          aria-hidden="true"
          animate={{ x: view === "carousel" ? "0%" : "100%" }}
          transition={{ type: "spring", stiffness: 420, damping: 34 }}
          className="pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-paper"
        />
        <button
          type="button"
          onClick={() => setView("carousel")}
          aria-pressed={view === "carousel"}
          className={`relative z-10 inline-flex items-center justify-center gap-1.5 rounded-full px-3.5 py-1.5 font-condensed text-[0.74rem] font-bold uppercase tracking-[0.1em] transition-colors ${
            view === "carousel" ? "text-red-ink" : "text-white/80 hover:text-white"
          }`}
        >
          <GalleryHorizontalEnd className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{copy.carouselBtn}</span>
        </button>
        <button
          type="button"
          onClick={() => setView("grid")}
          aria-pressed={view === "grid"}
          className={`relative z-10 inline-flex items-center justify-center gap-1.5 rounded-full px-3.5 py-1.5 font-condensed text-[0.74rem] font-bold uppercase tracking-[0.1em] transition-colors ${
            view === "grid" ? "text-red-ink" : "text-white/80 hover:text-white"
          }`}
        >
          <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{copy.gridBtn}</span>
        </button>
      </div>

      {view === "carousel" ? (
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-white tabular-nums">
            0{activeIndex + 1} / 0{blueprints.length}
          </span>
          <div className="hidden h-1 w-28 overflow-hidden rounded-full bg-white/25 sm:block">
            <m.div
              style={{ scaleX: barScaleX, transformOrigin: "left center" }}
              className="h-full w-full bg-paper"
            />
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              disabled={activeIndex <= 0}
              aria-label={copy.prevLabel}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/25 text-white backdrop-blur-md transition-colors hover:border-paper hover:bg-paper hover:text-red-ink disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              disabled={activeIndex >= blueprints.length - 1}
              aria-label={copy.nextLabel}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/25 text-white backdrop-blur-md transition-colors hover:border-paper hover:bg-paper hover:text-red-ink disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : (
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-white/85">
          {copy.visibleCount(blueprints.length)}
        </span>
      )}
    </div>
  );

  return (
    <>
      {view === "carousel" && !shouldReduceMotion ? (
        <div
          ref={runwayRef}
          style={{
            height: maxShift > 0 ? `calc(100svh + ${maxShift}px)` : undefined,
          }}
          className={`relative ${maxShift > 0 ? "" : "min-h-[210svh] sm:min-h-[200svh] lg:min-h-[190svh]"}`}
        >
          <div className="sticky top-0 flex min-h-[100svh] flex-col justify-center gap-7 py-20">
            {controlsBar}

            <div
              ref={viewportRef}
              className="mx-auto w-full max-w-7xl overflow-hidden px-5 sm:px-8 lg:px-10"
              role="region"
              aria-roledescription="carrusel"
              aria-label={
                locale === "en" ? "Case studies" : "Casos de estudio"
              }
            >
              <m.div
                ref={trackRef}
                style={{ x: trackX }}
                className="flex items-stretch gap-6 will-change-transform"
              >
                {blueprints.map((item, idx) => (
                  <div
                    key={item.id}
                    className="w-[84vw] shrink-0 sm:w-[440px] lg:w-[480px]"
                  >
                    {renderCard(item, idx, true)}
                  </div>
                ))}
              </m.div>
            </div>

            <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
              <p className="font-condensed text-xs font-bold uppercase tracking-[0.14em] text-white/80">
                {locale === "en"
                  ? "Scroll down to explore all cases"
                  : "Sigue bajando para ver todos los casos"}
              </p>
              <div className="flex items-center">
                {blueprints.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSlide(idx)}
                    aria-label={copy.goToSlide(idx + 1)}
                    aria-current={activeIndex === idx ? "true" : undefined}
                    className="inline-flex h-8 min-w-6 items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-paper"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        activeIndex === idx
                          ? "w-8 bg-paper"
                          : "w-2 bg-white/35 hover:bg-white/70"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6 py-4">
          {controlsBar}
          <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 md:grid-cols-2 lg:px-10">
            {blueprints.map((item, idx) => renderCard(item, idx, false))}
          </div>
        </div>
      )}

      {/* Editorial Modal via Portal above sticky navbar */}
      {isClient
        ? createPortal(
            <div ref={portalRef}>
              <AnimatePresence>
                {selected ? (
                  <m.div
                    key="case-modal-backdrop"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="fixed inset-0 z-50 flex items-end justify-center bg-ink/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
                    onClick={() => setSelectedId(null)}
                  >
                    <m.div
                      ref={dialogRef}
                      role="dialog"
                      aria-modal="true"
                      aria-labelledby="blueprint-title"
                      initial={{ opacity: 0, y: 28, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 18, scale: 0.98 }}
                      transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                      className="editorial-sheet relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-2xl border border-paper/40 p-6 sm:rounded-2xl sm:p-10"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex items-start justify-between gap-4 border-b border-line-paper pb-5">
                        <div>
                          <p className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-red-ink">
                            {selected.index} · {selected.sector}
                          </p>
                          <h3
                            id="blueprint-title"
                            className="font-display mt-2 text-2xl leading-tight text-ink sm:text-4xl"
                          >
                            {selected.title}
                          </h3>
                        </div>
                        <button
                          ref={closeBtnRef}
                          type="button"
                          onClick={() => setSelectedId(null)}
                          aria-label={copy.modalCloseLabel}
                          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line-paper-strong text-ink transition-colors hover:border-red-ink hover:bg-red-ink hover:text-paper"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-6 space-y-6">
                        <p className="font-mono text-xs font-medium text-ink-muted">
                          {copy.modalDurationPrefix}{" "}
                          <span className="font-bold text-red-ink">
                            {selected.duration}
                          </span>
                        </p>

                        <div className="grid gap-6 sm:grid-cols-2">
                          <div>
                            <h4 className="font-condensed text-xs font-bold uppercase tracking-[0.14em] text-red-ink">
                              {copy.modalChallenge}
                            </h4>
                            <p className="mt-2 text-sm font-medium leading-relaxed text-ink/85">
                              {selected.challenge}
                            </p>
                          </div>
                          <div>
                            <h4 className="font-condensed text-xs font-bold uppercase tracking-[0.14em] text-red-ink">
                              {copy.modalArchitecture}
                            </h4>
                            <p className="mt-2 text-sm font-medium leading-relaxed text-ink/85">
                              {selected.architecture}
                            </p>
                          </div>
                        </div>

                        <div className="rounded-xl border border-line-paper bg-paper-soft p-5">
                          <h4 className="font-condensed text-xs font-bold uppercase tracking-[0.14em] text-ink">
                            {copy.modalImpact}
                          </h4>
                          <ul className="mt-3 space-y-2">
                            {selected.impact.map((line) => (
                              <li
                                key={line}
                                className="flex items-start gap-2.5 text-sm font-semibold text-ink"
                              >
                                <Check
                                  className="mt-0.5 h-4 w-4 shrink-0 text-red-ink"
                                  strokeWidth={2.5}
                                />
                                <span>{line}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {selected.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-line-paper-strong bg-paper px-2.5 py-1 font-mono text-xs font-medium text-ink"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-3 border-t border-line-paper pt-6">
                          <a
                            href={SITE.calendarUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-red-ink px-6 py-3 text-xs font-bold text-paper transition-colors hover:bg-red-deep"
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
                            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-xs font-bold text-[#062412] shadow-[0_0_22px_rgba(37,211,102,0.5)] transition-all hover:-translate-y-0.5 hover:bg-[#1ebe5d] hover:shadow-[0_0_30px_rgba(37,211,102,0.75)]"
                          >
                            <WhatsAppIcon className="h-4 w-4" />
                            <span>{copy.modalWhatsappBtn}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    </m.div>
                  </m.div>
                ) : null}
              </AnimatePresence>
            </div>,
            document.body
          )
        : null}
    </>
  );
}
