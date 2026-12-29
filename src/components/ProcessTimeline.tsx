"use client";

import { useRef } from "react";
import { m, useScroll, useTransform } from "motion/react";
import { useLanguage } from "@/lib/i18n";
import { HOME_COPY, getLocalizedContent } from "@/data/siteCopy";
import { CheckCircle, ClockCircle } from "@/components/ui/ReiconMap";
import { EDITORIAL_EASE, VIEWPORT_ONCE } from "./motion/MotionPrimitives";

export function ProcessTimeline() {
  const { locale } = useLanguage();
  const copy = HOME_COPY[locale].method;
  const stages = getLocalizedContent(locale).process;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 55%"],
  });

  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={containerRef} className="relative mt-10">
      {/* Resplandor ambiental contenido dentro del contenedor (evita overflow/flicker en móvil) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-6 bottom-0 rounded-[2.5rem] bg-[radial-gradient(ellipse_at_25%_20%,rgba(255,46,58,0.22),transparent_58%),radial-gradient(ellipse_at_80%_75%,rgba(255,255,255,0.12),transparent_55%)] blur-xl"
      />

      {/* Línea base + línea de progreso vinculada al scroll (escritorio) */}
      <div
        aria-hidden="true"
        className="relative mb-8 hidden h-px w-full bg-white/20 lg:block"
      >
        <m.div
          style={{ scaleX: lineScaleX, transformOrigin: "left center" }}
          className="h-full w-full bg-gradient-to-r from-[#ff3b47] via-white to-[#ff3b47]"
        />
      </div>

      <div className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stages.map((stage, idx) => (
          <m.article
            key={stage.index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{
              duration: 0.52,
              delay: idx * 0.06,
              ease: EDITORIAL_EASE,
            }}
            className="group relative flex transform-gpu flex-col justify-between overflow-hidden rounded-3xl border border-white/20 bg-white/[0.07] p-6 backdrop-blur-xl transition-[border-color,background-color] duration-300 lg:hover:-translate-y-1.5 lg:hover:border-white/35 lg:hover:bg-white/[0.11] lg:transition-[border-color,background-color,transform] sm:p-7"
            style={{
              boxShadow:
                "inset 0 1px 0 0 rgba(255, 255, 255, 0.28), inset 0 -1px 0 0 rgba(255, 255, 255, 0.06), 0 24px 56px -24px rgba(0, 0, 0, 0.85)",
            }}
          >
            {/* Reflejo especular estilo cristal iOS */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-white/[0.14] via-transparent to-[#ff2e3a]/[0.08] opacity-90 transition-opacity duration-300 lg:group-hover:opacity-100"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-white/55 to-transparent"
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full border border-[#ff4a55]/40 bg-[#ff2e3a]/15 px-3 py-1 font-condensed text-[0.74rem] font-bold uppercase tracking-[0.12em] text-[#ff707a]">
                  {copy.stagePrefix} {stage.index}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 font-condensed text-[0.72rem] font-semibold uppercase tracking-[0.06em] text-white/90">
                  <ClockCircle size={13} weight="Filled" />
                  <span>{stage.duration}</span>
                </span>
              </div>

              <h3 className="font-display mt-5 text-[1.45rem] leading-[1.15] text-white sm:text-[1.6rem]">
                {stage.title}
              </h3>
              <p className="mt-3 text-[0.92rem] font-medium leading-relaxed text-white/80">
                {stage.description}
              </p>
            </div>

            <p className="relative z-10 mt-6 flex items-center gap-2 border-t border-white/15 pt-4 text-xs font-semibold tracking-[0.03em] text-white/95 transition-transform duration-300 lg:group-hover:translate-x-1">
              <CheckCircle
                size={16}
                weight="Filled"
                className="shrink-0 text-[#ff4a55]"
              />
              <span>{stage.output}</span>
            </p>
          </m.article>
        ))}
      </div>
    </div>
  );
}
