"use client";

import Image from "next/image";
import { m, type MotionValue } from "motion/react";
import { EDITORIAL_EASE } from "@/components/motion/MotionPrimitives";

interface RocketProps {
  x: MotionValue<number>;
  y: MotionValue<number>;
  scale: MotionValue<number>;
  thrustScale: MotionValue<number>;
}

const SPARKS = [
  { top: "24%", right: "22%", delay: "0s", size: 4 },
  { top: "36%", right: "32%", delay: "0.42s", size: 3 },
  { top: "48%", right: "40%", delay: "0.85s", size: 2.5 },
  { top: "58%", right: "48%", delay: "1.2s", size: 3.5 },
] as const;

/**
 * Cohete y propulsión acoplados en un mismo contenedor de coordenadas:
 * garantiza que la llama permanezca exactamente centrada en la tobera en cualquier resolución y frame.
 */
export function Rocket({ x, y, scale, thrustScale }: RocketProps) {
  return (
    <m.div
      style={{ x, y, scale }}
      className="pointer-events-none absolute right-[-3%] top-[-8%] z-[20] w-[26%] will-change-transform sm:right-[3%] sm:top-[-4%] sm:w-[24%] lg:right-[-4%] lg:top-[-9%] lg:w-[26%]"
    >
      {/* Fase 5: el cohete entra hacia su posición de despegue */}
      <m.div
        initial={{ opacity: 0, x: -34, y: 38, scale: 0.88 }}
        animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
        transition={{ duration: 0.85, delay: 1.02, ease: EDITORIAL_EASE }}
      >
        <div className="hero-rocket-hover relative aspect-[640/633] w-full">
          {/* Fase 6: propulsión anclada al centro exacto de la tobera (~24%, 74%) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[-46%] top-[53%] -z-10 aspect-[560/548] w-[88%]"
          >
            <m.div
              style={{ scale: thrustScale, transformOrigin: "78% 22%" }}
              className="h-full w-full"
            >
              <m.div
                initial={{ opacity: 0, scale: 0.25 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.72,
                  delay: 1.28,
                  ease: EDITORIAL_EASE,
                }}
                style={{ transformOrigin: "78% 22%" }}
                className="relative h-full w-full"
              >
                <div
                  className="hero-thrust-flicker relative h-full w-full"
                  style={{ transformOrigin: "78% 22%" }}
                >
                  {/* Bloom suave */}
                  <div
                    className="absolute inset-[-16%] -z-10 rounded-full blur-[30px]"
                    style={{
                      background:
                        "radial-gradient(circle at 72% 26%, rgba(255,60,72,0.78) 0%, rgba(220,18,32,0.3) 42%, transparent 72%)",
                    }}
                  />
                  <Image
                    src="/images/hero/rocket-thrust.webp"
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 26vw, 230px"
                    className="object-contain"
                  />
                </div>

                {/* Partículas ligeras */}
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
          </div>

          {/* Casco del cohete */}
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
