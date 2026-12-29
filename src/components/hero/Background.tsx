"use client";

import Image from "next/image";
import { m, type MotionValue } from "motion/react";
import { EDITORIAL_EASE } from "@/components/motion/MotionPrimitives";

interface BackgroundProps {
  bgY: MotionValue<string>;
  glowOpacity: MotionValue<number>;
}

export function Background({ bgY, glowOpacity }: BackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#040405]"
    >
      {/* Fase 1: fondo negro con iluminación roja progresiva */}
      <m.div
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.15, ease: EDITORIAL_EASE }}
        style={{ y: bgY }}
        className="absolute inset-[-6%] will-change-transform"
      >
        {/* Fondo Desktop (16:9) */}
        <Image
          src="/images/hero/hero-bg-desktop.webp"
          alt=""
          fill
          sizes="(min-width: 1024px) 100vw, 1px"
          className="hidden object-cover object-center lg:block"
        />
        {/* Fondo Móvil / Tablet (9:16) */}
        <Image
          src="/images/hero/hero-bg-mobile.webp"
          alt=""
          fill
          sizes="(max-width: 1023px) 100vw, 1px"
          className="object-cover object-center lg:hidden"
        />
      </m.div>

      {/* Velo oscuro a la izquierda en desktop para contraste absoluto del titular */}
      <div
        className="hidden lg:block absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(4,4,5,0.88) 0%, rgba(4,4,5,0.58) 38%, rgba(4,4,5,0.12) 66%, rgba(4,4,5,0.28) 100%)",
        }}
      />

      {/* Iluminación roja ambiental con pulsación sutil y respuesta al scroll */}
      <m.div
        style={{ opacity: glowOpacity }}
        className="absolute inset-0 will-change-[opacity]"
      >
        <div
          className="hero-glow-pulse absolute -top-24 right-[-10%] h-[620px] w-[620px] rounded-full blur-[110px]"
          style={{
            background:
              "radial-gradient(circle, rgba(255,26,38,0.42) 0%, rgba(193,29,31,0.16) 45%, transparent 72%)",
          }}
        />
        <div
          className="hero-glow-pulse absolute -bottom-28 left-[-8%] h-[420px] w-[520px] rounded-full blur-[110px]"
          style={{
            animationDelay: "1.8s",
            background:
              "radial-gradient(circle, rgba(220,24,36,0.28) 0%, rgba(140,14,18,0.1) 50%, transparent 75%)",
          }}
        />
      </m.div>

      {/* Transición inferior suave hacia el rojo editorial del resto de la web */}
      <div
        className="absolute inset-x-0 bottom-0 h-28"
        style={{
          background:
            "linear-gradient(180deg, rgba(4,4,5,0) 0%, rgba(4,4,5,0.82) 72%, rgba(4,4,5,1) 100%)",
        }}
      />
    </div>
  );
}
