"use client";

import { useRef } from "react";
import { m, useScroll, useTransform } from "motion/react";
import { useLanguage } from "@/lib/i18n";
import { HOME_COPY, getLocalizedContent } from "@/data/siteCopy";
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
      {/* Línea base + línea de progreso vinculada al scroll (escritorio) */}
      <div
        aria-hidden="true"
        className="relative mb-8 hidden h-px w-full bg-line-red lg:block"
      >
        <m.div
          style={{ scaleX: lineScaleX, transformOrigin: "left center" }}
          className="h-full w-full bg-on-red"
        />
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {stages.map((stage, idx) => (
          <m.article
            key={stage.index}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{
              duration: 0.6,
              delay: idx * 0.08,
              ease: EDITORIAL_EASE,
            }}
            whileHover={{ y: -4 }}
            className="group relative flex flex-col justify-between border-t border-line-red-strong pt-6 transition-colors duration-300 hover:border-on-red lg:border-t-0 lg:pt-0"
          >
            <span
              aria-hidden="true"
              className="mb-5 hidden h-2.5 w-2.5 rounded-full border border-on-red bg-red-canvas transition-transform duration-300 group-hover:scale-125 group-hover:bg-on-red lg:inline-block"
            />

            <div>
              <div className="font-condensed flex items-center justify-between text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-on-red-muted">
                <span className="font-block text-[0.72rem] text-[#ff4a55]">
                  {copy.stagePrefix} {stage.index}
                </span>
                <span>{stage.duration}</span>
              </div>
              <h3 className="font-impact mt-4 text-3xl uppercase leading-tight text-on-red sm:text-[2.1rem]">
                {stage.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-on-red-muted">
                {stage.description}
              </p>
            </div>

            <p className="mt-6 flex items-center gap-2 border-t border-line-red pt-3 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-on-red transition-transform duration-300 group-hover:translate-x-1">
              <span aria-hidden="true">→</span>
              <span>{stage.output}</span>
            </p>
          </m.article>
        ))}
      </div>
    </div>
  );
}
