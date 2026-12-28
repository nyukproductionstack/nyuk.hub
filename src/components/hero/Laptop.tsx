"use client";

import Image from "next/image";
import { m, type MotionValue } from "motion/react";
import { EDITORIAL_EASE } from "@/components/motion/MotionPrimitives";

interface LaptopProps {
  y: MotionValue<number>;
  scale: MotionValue<number>;
}

export function Laptop({ y, scale }: LaptopProps) {
  return (
    <m.div
      style={{ y, scale }}
      className="pointer-events-none absolute left-[10%] bottom-[14%] z-[22] w-[80%] will-change-transform sm:left-[12%] sm:w-[74%] lg:left-[8%] lg:bottom-[17%] lg:w-[75%]"
    >
      {/* Fase 3: entrada desde abajo con leve rotación y encendido progresivo */}
      <m.div
        initial={{ opacity: 0, y: 42, rotate: -3.2, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.5, ease: EDITORIAL_EASE }}
      >
        <div className="hero-float-laptop relative aspect-[975/712] w-full">
          {/* Halo de luz roja detrás de la pantalla */}
          <div
            aria-hidden="true"
            className="hero-glow-pulse absolute inset-[8%_10%_25%_10%] -z-10 rounded-full blur-[54px]"
            style={{
              background:
                "radial-gradient(circle, rgba(255,34,48,0.45) 0%, transparent 72%)",
            }}
          />
          <Image
            src="/images/hero/laptop-dashboard.webp"
            alt="Laptop 3D con dashboard de analítica y crecimiento"
            fill
            preload
            fetchPriority="high"
            sizes="(max-width: 1024px) 84vw, 640px"
            className="object-contain drop-shadow-[0_26px_42px_rgba(0,0,0,0.85)]"
          />
        </div>
      </m.div>
    </m.div>
  );
}
