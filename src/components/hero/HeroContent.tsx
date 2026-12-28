"use client";

import { ArrowRight, Play, Sparkles } from "lucide-react";
import { m, type MotionValue } from "motion/react";
import { SITE } from "@/lib/site";
import { useLanguage } from "@/lib/i18n";
import { HERO_COPY } from "./heroCopy";
import { EDITORIAL_EASE } from "@/components/motion/MotionPrimitives";
import { Magnet } from "@/components/fx/Magnet";

interface HeroContentProps {
  textY: MotionValue<number>;
  textOpacity: MotionValue<number>;
}

export function HeroContent({ textY, textOpacity }: HeroContentProps) {
  const { locale } = useLanguage();
  const copy = HERO_COPY[locale];
  const topLines = copy.headlineTop.split("\n");

  return (
    <m.div
      style={{ y: textY, opacity: textOpacity }}
      className="relative z-30 flex flex-col items-start will-change-transform"
    >
      {/* Badge Agencia Tecnológica */}
      <m.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.12, ease: EDITORIAL_EASE }}
        className="inline-flex items-center gap-2.5 rounded-full border border-[#ff2e3a]/55 bg-[#120406]/80 px-4 py-1.5 backdrop-blur-xs shadow-[0_0_24px_-8px_rgba(255,34,48,0.55)]"
      >
        <Sparkles
          className="h-3.5 w-3.5 fill-[#ff2432] text-[#ff2432]"
          aria-hidden="true"
        />
        <span className="text-[0.8rem] font-medium tracking-tight text-white/95 sm:text-[0.85rem]">
          {copy.badge}
        </span>
      </m.div>

      {/* Titular monumental Archivo Black (reemplazo OFL de Goride Sans) */}
      <m.h1
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2, ease: EDITORIAL_EASE }}
        className="font-hero mt-6 text-[clamp(2.4rem,5.2vw,4.1rem)] leading-[1.01] text-white lg:text-[clamp(2.75rem,3.9vw,4rem)]"
      >
        {topLines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
        <span className="relative mt-1 inline-block text-[#ff1f2d] lg:whitespace-nowrap">
          <span>{copy.headlineAccent}</span>
          {/* Trazo editorial rojo animado bajo "siguiente nivel" */}
          <svg
            aria-hidden="true"
            viewBox="0 0 320 22"
            fill="none"
            className="mt-0.5 block h-3.5 w-full overflow-visible sm:h-4"
            preserveAspectRatio="none"
          >
            <m.path
              d="M4 13C78 5 186 2 316 8"
              stroke="#ff1f2d"
              strokeWidth="4.2"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.72, ease: EDITORIAL_EASE }}
            />
            <m.path
              d="M28 19C98 13 182 11 258 14"
              stroke="#ff1f2d"
              strokeOpacity="0.6"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.9, ease: EDITORIAL_EASE }}
            />
          </svg>
        </span>
      </m.h1>

      {/* Descripción */}
      <m.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.34, ease: EDITORIAL_EASE }}
        className="mt-5 max-w-[30rem] text-[0.98rem] leading-[1.55] text-white/80 sm:text-[1.12rem]"
      >
        {copy.description}
      </m.p>

      {/* CTAs: principal rojo luminoso + secundario circular "Ver cómo lo hacemos" */}
      <m.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.45, ease: EDITORIAL_EASE }}
        className="mt-6 flex flex-wrap items-center gap-3.5 sm:mt-8 sm:gap-6"
      >
        <Magnet padding={48} magnetStrength={4}>
          <a
            href={SITE.calendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#e51220] to-[#ff1f2d] px-5 py-3 text-[0.84rem] font-semibold text-white shadow-[0_12px_36px_-8px_rgba(255,31,45,0.72)] transition-all duration-250 hover:-translate-y-0.5 hover:shadow-[0_18px_42px_-8px_rgba(255,31,45,0.88)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:gap-2.5 sm:px-7 sm:py-4 sm:text-[0.95rem]"
          >
            <span>{copy.primaryCta}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
        </Magnet>

        <a
          href="#metodo"
          className="group inline-flex items-center gap-2.5 text-left text-white/90 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff1f2d] sm:gap-3"
        >
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/35 bg-white/[0.04] backdrop-blur-xs transition-all duration-250 group-hover:scale-105 group-hover:border-[#ff1f2d] group-hover:bg-[#ff1f2d]/15 sm:h-12 sm:w-12">
            <Play
              className="ml-0.5 h-3.5 w-3.5 fill-white text-white sm:h-4 sm:w-4"
              aria-hidden="true"
            />
          </span>
          <span className="text-[0.78rem] leading-tight font-medium sm:text-[0.84rem]">
            <span className="block whitespace-nowrap">{copy.secondaryCtaLine1}</span>
            <span className="block whitespace-nowrap text-white/80">{copy.secondaryCtaLine2}</span>
          </span>
        </a>
      </m.div>
    </m.div>
  );
}
