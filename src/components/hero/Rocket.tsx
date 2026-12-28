"use client";

import Image from "next/image";
import { m, type MotionValue } from "motion/react";
import { EDITORIAL_EASE } from "@/components/motion/MotionPrimitives";

interface RocketProps {
  x: MotionValue<number>;
  y: MotionValue<number>;
  scale: MotionValue<number>;
}

export function Rocket({ x, y, scale }: RocketProps) {
  return (
    <m.div
      style={{ x, y, scale }}
      className="pointer-events-none absolute right-[0%] top-[-2%] z-[20] w-[28%] will-change-transform sm:right-[4%] sm:top-[-4%] sm:w-[24%] lg:right-[-4%] lg:top-[-9%] lg:w-[26%]"
    >
      {/* Fase 5: el cohete entra hacia su posición de despegue */}
      <m.div
        initial={{ opacity: 0, x: -34, y: 38, scale: 0.88 }}
        animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
        transition={{ duration: 0.85, delay: 1.02, ease: EDITORIAL_EASE }}
      >
        <div className="hero-rocket-hover relative aspect-[640/633] w-full">
          <Image
            src="/images/hero/rocket.webp"
            alt="Cohete metálico 3D despegando con luces rojas"
            fill
            sizes="(max-width: 1024px) 28vw, 240px"
            className="object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.8)]"
          />
        </div>
      </m.div>
    </m.div>
  );
}
