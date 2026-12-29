"use client";

import Image from "next/image";
import { m, type MotionValue } from "motion/react";
import { EDITORIAL_EASE } from "@/components/motion/MotionPrimitives";

interface RockBaseProps {
  y: MotionValue<number>;
}

export function RockBase({ y }: RockBaseProps) {
  return (
    <m.div
      aria-hidden="true"
      style={{ y }}
      className="pointer-events-none absolute inset-x-[-8%] bottom-[-4%] z-[5] will-change-transform sm:inset-x-[-4%] lg:inset-x-[-18%] lg:bottom-[-10%]"
    >
      <m.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.95, delay: 0.25, ease: EDITORIAL_EASE }}
        className="relative aspect-[1224/356] w-full"
        style={{
          WebkitMaskImage:
            "linear-gradient(180deg, #000 0%, #000 56%, transparent 98%)",
          maskImage:
            "linear-gradient(180deg, #000 0%, #000 56%, transparent 98%)",
        }}
      >
        <Image
          src="/images/hero/rock-base.webp"
          alt=""
          fill
          sizes="(max-width: 640px) 440px, (max-width: 1024px) 92vw, 1180px"
          className="object-contain object-bottom"
        />
        {/* Fusión lateral/inferior extra hacia el negro profundo */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(4,4,5,0.65) 0%, rgba(4,4,5,0) 14%, rgba(4,4,5,0) 86%, rgba(4,4,5,0.7) 100%)",
          }}
        />
      </m.div>
    </m.div>
  );
}
