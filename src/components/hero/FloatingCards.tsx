"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { m, type MotionValue } from "motion/react";
import { useLanguage } from "@/lib/i18n";
import { HERO_COPY } from "./heroCopy";
import { EDITORIAL_EASE } from "@/components/motion/MotionPrimitives";

interface FloatingCardsProps {
  growthY: MotionValue<number>;
  efficiencyY: MotionValue<number>;
  clientsY: MotionValue<number>;
}

interface CardConfig {
  id: "growth" | "efficiency" | "clients";
  iconSrc: string;
  floatClass: string;
  positionClass: string;
  delay: number;
  y: MotionValue<number>;
}

export function FloatingCards({
  growthY,
  efficiencyY,
  clientsY,
}: FloatingCardsProps) {
  const { locale } = useLanguage();
  const copy = HERO_COPY[locale];

  const cards: CardConfig[] = [
    {
      id: "growth",
      iconSrc: "/images/hero/card-growth.webp",
      floatClass: "hero-float-card-a",
      positionClass:
        "left-[1%] top-[2%] sm:left-[6%] sm:top-[4%] lg:left-[-3%] lg:top-[-1%]",
      delay: 0.36,
      y: growthY,
    },
    {
      id: "efficiency",
      iconSrc: "/images/hero/card-efficiency.webp",
      floatClass: "hero-float-card-b",
      positionClass:
        "left-[-1%] top-[44%] sm:left-[2%] sm:top-[42%] lg:left-auto lg:right-[-8%] lg:top-[38%]",
      delay: 0.54,
      y: efficiencyY,
    },
    {
      id: "clients",
      iconSrc: "/images/hero/card-clients.webp",
      floatClass: "hero-float-card-c",
      positionClass:
        "right-[0%] bottom-[26%] sm:right-[4%] sm:bottom-[22%] lg:right-[0%] lg:bottom-[14%]",
      delay: 0.72,
      y: clientsY,
    },
  ];

  return (
    <>
      {cards.map((card) => {
        const text = copy.cards[card.id];
        return (
          <m.div
            key={card.id}
            style={{ y: card.y }}
            className={`absolute z-[35] will-change-transform ${card.positionClass}`}
          >
            {/* Fase 2: aparición escalonada 3D */}
            <m.div
              initial={{ opacity: 0, y: 24, scale: 0.9, rotateX: 12 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              transition={{
                duration: 0.72,
                delay: card.delay,
                ease: EDITORIAL_EASE,
              }}
            >
              <div
                className={`${card.floatClass} hero-glass-card group relative flex items-center gap-2 rounded-2xl px-2.5 py-2 transition-transform duration-300 hover:scale-[1.04] sm:gap-3 sm:px-4 sm:py-3 lg:min-w-[196px] lg:gap-3.5 lg:px-5 lg:py-3.5`}
              >
                <div className="relative h-7 w-7 shrink-0 sm:h-10 sm:w-10 lg:h-11 lg:w-11">
                  <Image
                    src={card.iconSrc}
                    alt=""
                    fill
                    sizes="48px"
                    className="object-contain"
                  />
                </div>
                <div className="leading-[1.15]">
                  <span className="block text-[0.68rem] font-medium text-white/95 sm:text-[0.8rem] lg:text-[0.9rem]">
                    {text.line1}
                  </span>
                  <span className="flex items-center gap-1 text-[0.68rem] font-semibold text-white sm:text-[0.8rem] lg:text-[0.9rem]">
                    <span>{text.line2}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-[#ff2b38] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </div>
            </m.div>
          </m.div>
        );
      })}
    </>
  );
}
