"use client";

import Image from "next/image";
import { m, type MotionValue } from "motion/react";
import { EDITORIAL_EASE } from "@/components/motion/MotionPrimitives";

interface RocketThrustProps {
  x: MotionValue<number>;
  y: MotionValue<number>;
  scale: MotionValue<number>;
}

const SPARKS = [
  { top: "30%", right: "24%", delay: "0s", size: 4 },
  { top: "42%", right: "32%", delay: "0.45s", size: 3 },
  { top: "36%", right: "38%", delay: "0.9s", size: 2.5 },
  { top: "50%", right: "44%", delay: "1.25s", size: 3.5 },
] as const;

export function RocketThrust({ x, y, scale }: RocketThrustProps) {
  return (
    <m.div
      aria-hidden="true"
      style={{ x, y, scale }}
      className="pointer-events-none absolute right-[10%] top-[12%] z-[18] w-[28%] will-change-transform sm:right-[12%] sm:top-[9%] sm:w-[24%] lg:right-[6%] lg:top-[6%] lg:w-[26%]"
    >
      {/* Fase 6: encendido progresivo del brillo y la llama */}
      <m.div
        initial={{ opacity: 0, scale: 0.25 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.72, delay: 1.28, ease: EDITORIAL_EASE }}
        style={{ transformOrigin: "80% 20%" }}
        className="relative"
      >
        <div
          className="hero-thrust-flicker relative aspect-[560/548] w-full"
          style={{ transformOrigin: "78% 18%" }}
        >
          {/* Bloom exterior suave */}
          <div
            className="absolute inset-[-18%] -z-10 rounded-full blur-[34px]"
            style={{
              background:
                "radial-gradient(circle at 65% 30%, rgba(255,60,72,0.75) 0%, rgba(220,18,32,0.3) 40%, transparent 70%)",
            }}
          />
          <Image
            src="/images/hero/rocket-thrust.webp"
            alt=""
            fill
            sizes="(max-width: 1024px) 28vw, 240px"
            className="object-contain"
          />
        </div>

        {/* Partículas ligeras en CSS puro */}
        {SPARKS.map((spark, idx) => (
          <span
            key={idx}
            className="hero-spark absolute rounded-full bg-[#ffd4d6] shadow-[0_0_8px_2px_rgba(255,40,54,0.9)]"
            style={{
              top: spark.top,
              right: spark.right,
              width: spark.size,
              height: spark.size,
              animationDelay: spark.delay,
            }}
          />
        ))}
      </m.div>
    </m.div>
  );
}
