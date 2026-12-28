"use client";

import { useRef } from "react";
import { m, useScroll, useTransform } from "motion/react";
import { useLanguage } from "@/lib/i18n";

interface ScrollExpandProps {
  src: string;
  alt: string;
}

/**
 * Marco expandible al hacer scroll (inspirado en ScrollExpand),
 * usando `motion` `useScroll` sobre un stage sticky nativo.
 */
export function ScrollExpand({ src, alt }: ScrollExpandProps) {
  const { locale } = useLanguage();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    [
      "inset(18% 22% 18% 22% round 24px)",
      "inset(0% 0% 0% 0% round 0px)",
    ]
  );
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.28, 1]);
  const titleOpacity = useTransform(scrollYProgress, [0.35, 0.78], [1, 0]);
  const titleY = useTransform(scrollYProgress, [0.35, 0.78], [0, -28]);
  const overlayOpacity = useTransform(scrollYProgress, [0.62, 0.96], [0, 1]);
  const overlayY = useTransform(scrollYProgress, [0.62, 0.96], [22, 0]);

  return (
    <section
      ref={trackRef}
      aria-label={
        locale === "en" ? "Built to scale showcase" : "Presentación visual"
      }
      className="relative h-[185vh] bg-[#080203]"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        <m.div
          style={{ clipPath }}
          className="absolute inset-0 will-change-[clip-path]"
        >
          <m.img
            src={src}
            alt={alt}
            style={{ scale: mediaScale }}
            draggable={false}
            className="h-full w-full object-cover will-change-transform"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/45"
          />

          <m.div
            style={{ opacity: overlayOpacity, y: overlayY }}
            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center will-change-[transform,opacity]"
          >
            <p className="font-condensed text-xs font-semibold uppercase tracking-[0.2em] text-[#ff4a55] sm:text-sm">
              {locale === "en"
                ? "NYUK.HUB · DIGITAL ARCHITECTURE"
                : "NYUK.HUB · ARQUITECTURA DIGITAL"}
            </p>
            <h2 className="font-impact mt-3 max-w-4xl text-[clamp(2.5rem,6.5vw,5.4rem)] uppercase leading-[0.96] text-white">
              {locale === "en"
                ? "Every detail, built to scale."
                : "Cada detalle, listo para escalar."}
            </h2>
            <p className="mt-4 max-w-xl text-sm text-white/80 sm:text-base">
              {locale === "en"
                ? "Engineering, automation, and editorial precision working as a single growth system."
                : "Ingeniería, automatización y precisión visual trabajando como un solo sistema."}
            </p>
          </m.div>
        </m.div>

        <m.div
          style={{ opacity: titleOpacity, y: titleY }}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center will-change-[transform,opacity]"
        >
          <h2 className="font-hero text-[clamp(2.1rem,5.8vw,4.8rem)] leading-none tracking-[-0.03em] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.75)]">
            {locale === "en" ? "Built to scale" : "Listo para escalar"}
          </h2>
          <span className="font-condensed mt-4 text-xs uppercase tracking-[0.2em] text-white/70">
            {locale === "en" ? "Keep scrolling ↓" : "Sigue haciendo scroll ↓"}
          </span>
        </m.div>
      </div>
    </section>
  );
}
