"use client";

import { useRef } from "react";
import { m, useScroll, useTransform, type MotionValue } from "motion/react";
import { useLanguage } from "@/lib/i18n";

const VERBS = {
  es: [
    "diseñar.",
    "prototipar.",
    "resolver.",
    "construir.",
    "desarrollar.",
    "automatizar.",
    "integrar.",
    "innovar.",
    "probar.",
    "optimizar.",
    "visualizar.",
    "transformar.",
    "escalar.",
    "lanzarlo.",
  ],
  en: [
    "design.",
    "prototype.",
    "solve.",
    "build.",
    "develop.",
    "automate.",
    "integrate.",
    "innovate.",
    "test.",
    "optimize.",
    "visualize.",
    "transform.",
    "scale.",
    "ship it.",
  ],
} as const;

const COLORS = [
  "#ffccd0",
  "#ff9fa5",
  "#ff7580",
  "#ff4a56",
  "#ff2432",
  "#f01928",
  "#e0243b",
  "#ff5247",
  "#ff6b52",
  "#ff3d57",
  "#f43f5e",
  "#ff2b38",
  "#ff7a85",
  "#ffffff",
] as const;

function WordItem({
  word,
  color,
  index,
  total,
  progress,
}: {
  word: string;
  color: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const center = index / Math.max(1, total - 1);
  const spread = 1 / Math.max(1, total - 1);
  const isFirst = index === 0;
  const isLast = index === total - 1;

  const opacity = useTransform(
    progress,
    [
      Math.max(0, center - spread * 1.4),
      center,
      Math.min(1, center + spread * 1.4),
    ],
    [isFirst ? 0.95 : 0.18, 1, isLast ? 1 : 0.18]
  );

  const scale = useTransform(
    progress,
    [
      Math.max(0, center - spread * 1.3),
      center,
      Math.min(1, center + spread * 1.3),
    ],
    [0.97, 1.03, 0.97]
  );

  return (
    <m.li
      style={{ color, opacity, scale, transformOrigin: "left center" }}
      className="font-hero py-1 text-[clamp(2rem,5.5vw,4.6rem)] leading-[1.08] tracking-[-0.03em] will-change-[transform,opacity]"
    >
      {word}
    </m.li>
  );
}

/**
 * Lista sticky de verbos cromáticos inspirada en "you can scroll",
 * adaptada a la paleta carmesí/coral/blanco de nyuk.hub y ES/EN.
 */
export function StickyWords() {
  const { locale } = useLanguage();
  const listRef = useRef<HTMLUListElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 65%", "end 45%"],
  });

  const words = VERBS[locale];
  const prefix = locale === "en" ? "We can" : "Podemos";

  return (
    <section
      aria-label={locale === "en" ? "What we can build" : "Lo que podemos hacer"}
      className="relative bg-gradient-to-b from-[#160305] via-[#070203] to-[#1a0406] py-20 sm:py-28"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:flex-row sm:items-start sm:gap-10 sm:px-8 lg:px-10">
        <div className="sm:sticky sm:top-[42vh] sm:shrink-0">
          <h2 className="font-hero text-[clamp(2rem,5.5vw,4.6rem)] leading-[1.08] tracking-[-0.03em] text-white/95">
            {prefix}
            <span className="sr-only">
              {" "}
              {words.join(" ")}
            </span>
          </h2>
        </div>

        <ul ref={listRef} aria-hidden="true" className="min-w-0 flex-1">
          {words.map((word, idx) => (
            <WordItem
              key={word}
              word={word}
              color={COLORS[idx % COLORS.length]}
              index={idx}
              total={words.length}
              progress={scrollYProgress}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
