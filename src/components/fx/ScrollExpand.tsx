"use client";

import { useRef } from "react";
import { m, useScroll, useTransform } from "motion/react";
import { useLanguage } from "@/lib/i18n";

interface ScrollExpandProps {
  src: string;
  alt: string;
}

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
      "inset(16% 18% 16% 18% round 24px)",
      "inset(0% 0% 0% 0% round 0px)",
    ]
  );
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.22, 1]);
  const titleOpacity = useTransform(scrollYProgress, [0.3, 0.72], [1, 0]);
  const titleY = useTransform(scrollYProgress, [0.3, 0.72], [0, -24]);
  const overlayOpacity = useTransform(scrollYProgress, [0.6, 0.94], [0, 1]);
  const overlayY = useTransform(scrollYProgress, [0.6, 0.94], [20, 0]);

  return (
    <section
      ref={trackRef}
      aria-label={locale === "en" ? "Built to scale" : "Listo para escalar"}
      className="relative h-[150vh] bg-[#080203]"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        <m.div
          style={{ clipPath }}
          className="absolute inset-0 will-change-[clip-path]"
        >
          <m.img
            src={src}
            alt={alt}
            width={1672}
            height={941}
            loading="lazy"
            decoding="async"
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
            <h2 className="font-impact max-w-4xl text-[clamp(2.5rem,6.5vw,5.2rem)] uppercase leading-[0.98] text-white">
              {locale === "en"
                ? "Built to scale."
                : "Hecho para escalar."}
            </h2>
            <p className="mt-4 max-w-lg text-sm text-white/80 sm:text-base">
              {locale === "en"
                ? "Clean engineering, practical automation, and design that serves your business."
                : "Ingeniería limpia, automatización útil y diseño pensado para tu negocio."}
            </p>
          </m.div>
        </m.div>

        <m.div
          style={{ opacity: titleOpacity, y: titleY }}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center will-change-[transform,opacity]"
        >
          <h2 className="font-hero text-[clamp(2rem,5.2vw,4.4rem)] leading-none tracking-[-0.03em] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.75)]">
            {locale === "en" ? "Built to scale" : "Listo para escalar"}
          </h2>
        </m.div>
      </div>
    </section>
  );
}
