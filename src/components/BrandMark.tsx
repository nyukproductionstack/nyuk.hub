"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";

const CHARS = ["n", "y", "u", "k", ".", "h", "u", "b"] as const;
// Recorrido ida y vuelta: n→y→u→k→.→h→u→b→u→h→.→k→u→y→(n)
const WAVE_SEQUENCE = [0, 1, 2, 3, 4, 5, 6, 7, 6, 5, 4, 3, 2, 1] as const;

export function BrandMark({
  className = "",
  size = 40,
}: {
  tone?: "on-red" | "on-paper";
  className?: string;
  size?: number;
}) {
  const [step, setStep] = useState<number>(-1);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const start = window.setTimeout(() => setStep(0), 250);
    const interval = window.setInterval(() => {
      setStep((prev) => (prev + 1) % WAVE_SEQUENCE.length);
    }, 170);

    return () => {
      window.clearTimeout(start);
      window.clearInterval(interval);
    };
  }, []);

  const activeIdx = step >= 0 ? WAVE_SEQUENCE[step] : -1;

  return (
    <Link
      href="/"
      className={`group inline-flex shrink-0 items-center gap-2.5 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${className}`}
      aria-label={`${SITE.name} — Inicio`}
    >
      <Image
        src="/images/nyuk-hub-logo.png"
        alt=""
        width={size}
        height={size}
        preload
        className="rounded-xl ring-1 ring-white/12 transition-transform duration-300 group-hover:scale-105"
      />
      <span
        aria-hidden="true"
        className="font-hero inline-flex items-baseline text-[1.45rem] leading-none tracking-[-0.02em] sm:text-[1.6rem]"
      >
        {CHARS.map((ch, idx) => {
          const isDot = ch === ".";
          const isActive = idx === activeIdx;
          return (
            <span
              key={`${ch}-${idx}`}
              className={`inline-block transition-all duration-200 ease-out will-change-transform ${
                isDot ? "mx-[1px] text-[#ff2432]" : "text-white"
              } ${
                isActive
                  ? isDot
                    ? "-translate-y-1.5 scale-125 rotate-12 [text-shadow:0_0_12px_rgba(255,36,50,1),0_0_24px_rgba(255,60,72,0.85)]"
                    : "-translate-y-1.5 scale-115 -rotate-6 [text-shadow:0_0_12px_rgba(255,255,255,0.95),0_0_22px_rgba(255,48,60,0.7)]"
                  : "translate-y-0 scale-100 rotate-0"
              }`}
            >
              {ch}
            </span>
          );
        })}
      </span>
    </Link>
  );
}
