"use client";

import Image from "next/image";
import { m, type MotionValue } from "motion/react";
import { EDITORIAL_EASE } from "@/components/motion/MotionPrimitives";

interface OrbitalRingProps {
  part: "back" | "front";
  y: MotionValue<number>;
  rotate: MotionValue<number>;
}

/**
 * Renderiza el anillo orbital en dos planos (`back` detrás de la laptop y `front` delante)
 * para lograr una sensación real de profundidad 3D envolvente.
 */
export function OrbitalRing({ part, y, rotate }: OrbitalRingProps) {
  const isFront = part === "front";
  return (
    <m.div
      aria-hidden="true"
      style={{ y, rotate }}
      className={`pointer-events-none absolute left-[-6%] bottom-[0%] w-[114%] will-change-transform sm:left-[-2%] sm:w-[104%] lg:left-[-12%] lg:bottom-[1%] lg:w-[120%] ${
        isFront ? "z-[28]" : "z-[12]"
      }`}
    >
      {/* Fase 4: revelado orbital suave */}
      <m.div
        initial={{ opacity: 0, scale: 0.88, rotate: isFront ? -5 : -5 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.95, delay: 0.82, ease: EDITORIAL_EASE }}
      >
        <div
          className="hero-orbit-breathe relative aspect-[1044/567] w-full"
          style={{
            clipPath: isFront
              ? "polygon(0 65%, 100% 38%, 100% 100%, 0 100%)"
              : "polygon(0 0, 100% 0, 100% 42%, 0 68%)",
          }}
        >
          <Image
            src="/images/hero/orbital-ring.webp"
            alt=""
            fill
            sizes="(max-width: 640px) 430px, (max-width: 1024px) 86vw, 820px"
            className="object-contain"
          />
        </div>
      </m.div>
    </m.div>
  );
}
