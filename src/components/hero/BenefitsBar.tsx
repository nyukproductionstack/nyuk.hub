"use client";

import { Gem, Handshake, TrendingUp } from "lucide-react";
import { m } from "motion/react";
import { useLanguage } from "@/lib/i18n";
import { HERO_COPY } from "./heroCopy";
import { EDITORIAL_EASE } from "@/components/motion/MotionPrimitives";

const ICONS = [TrendingUp, Gem, Handshake] as const;

export function BenefitsBar() {
  const { locale } = useLanguage();
  const copy = HERO_COPY[locale];

  return (
    <m.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.95, ease: EDITORIAL_EASE }}
      className="relative z-30 w-full rounded-2xl border border-[#ff2e3a]/38 bg-[#0b0405]/72 px-2 py-3.5 backdrop-blur-md shadow-[0_18px_40px_-20px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,140,148,0.12)] sm:px-6 lg:max-w-[54rem] lg:rounded-full lg:px-7 lg:py-4"
    >
      <ul className="grid grid-cols-3 divide-x divide-white/15">
        {copy.benefits.map((item, idx) => {
          const Icon = ICONS[idx];
          return (
            <li
              key={item.title}
              className="flex flex-col items-center justify-center gap-1.5 px-1.5 text-center lg:flex-row lg:justify-start lg:gap-3 lg:px-4 lg:first:pl-1 lg:last:pr-1 lg:text-left"
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center text-[#ff2432] lg:h-10 lg:w-10">
                <Icon
                  className="h-5 w-5 lg:h-7 lg:w-7"
                  strokeWidth={1.85}
                  aria-hidden="true"
                />
              </span>
              <span className="text-[0.67rem] leading-snug lg:text-[0.82rem]">
                {/* Etiqueta compacta en móvil, completa en desktop */}
                <span className="font-semibold text-white lg:hidden">
                  {item.shortTitle}
                </span>
                <span className="block text-white/78 lg:hidden">
                  {item.shortSub}
                </span>

                <span className="hidden font-semibold text-white lg:block lg:whitespace-nowrap">
                  {item.title}
                </span>
                <span className="hidden text-white/75 lg:block lg:whitespace-nowrap">
                  {item.subtitle}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </m.div>
  );
}
