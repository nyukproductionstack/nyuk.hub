"use client";

import { useRef } from "react";
import { m, useScroll, useTransform, type MotionValue } from "motion/react";
import { useLanguage } from "@/lib/i18n";

const VERBS = {
  es: [
    "diseñar.",
    "resolver.",
    "construir.",
    "automatizar.",
    "integrar.",
    "optimizar.",
    "escalar.",
    "lanzarlo.",
  ],
  en: [
    "design.",
    "solve.",
    "build.",
    "automate.",
    "integrate.",
    "optimize.",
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
  "#ff5247",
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
      Math.max(0, center - spread * 1.25),
      center,
      Math.min(1, center + spread * 1.25),
    ],
    [isFirst ? 0.95 : 0.2, 1, isLast ? 1 : 0.2]
  );

  return (
    <m.li
      style={{ color, opacity }}
      className="font-hero py-1.5 text-[clamp(2.2rem,5.4vw,4.5rem)] leading-[1.06] tracking-[-0.03em] will-change-[opacity]"
    >
      {word}
    </m.li>
  );
}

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
      id="enfoque"
      aria-label={locale === "en" ? "What we can do" : "Lo que podemos hacer"}
      className="relative scroll-mt-24 bg-gradient-to-b from-[#1e0406] via-[#090203] to-[#280608] py-20 sm:py-28"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 sm:flex-row sm:items-start sm:gap-10 sm:px-8 lg:px-10">
        <div className="sm:sticky sm:top-[40vh] sm:shrink-0">
          <h2 className="font-hero text-[clamp(2.2rem,5.4vw,4.5rem)] leading-[1.06] tracking-[-0.03em] text-white/95">
            {prefix}
            <span className="sr-only"> {words.join(" ")}</span>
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
