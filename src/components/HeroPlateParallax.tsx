"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  m,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "motion/react";
import { EDITORIAL_EASE } from "./motion/MotionPrimitives";

export function HeroPlateParallax() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const frameY = useTransform(scrollYProgress, [0, 1], [0, -18]);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 220, damping: 28 });
  const springY = useSpring(rawY, { stiffness: 220, damping: 28 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [3.5, -3.5]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-3.5, 3.5]);

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const onPointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div
      ref={containerRef}
      style={{ perspective: 1200 }}
      className="lg:ml-auto lg:max-w-[430px]"
    >
      <m.figure
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1, ease: EDITORIAL_EASE }}
        style={{ y: frameY, rotateX, rotateY, transformStyle: "preserve-3d" }}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className="group relative overflow-hidden border border-line-red-strong bg-red-deep p-2.5 shadow-[0_32px_70px_-30px_rgba(38,4,5,0.65)] transition-colors duration-300 hover:border-on-red/70 sm:p-3 will-change-transform"
      >
        <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-red-deep">
          <m.div
            style={{ y: imageY, scale: imageScale }}
            className="absolute inset-[-4%] will-change-transform"
          >
            <Image
              src="/images/editorial-hero.jpg"
              alt="Composición arquitectónica minimalista en travertino y vidrio esmerilado sobre fondo rojo carmesí"
              fill
              preload
              fetchPriority="high"
              sizes="(max-width: 1024px) 100vw, 430px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </m.div>

          {/* Etiqueta editorial flotante sobre esquina */}
          <div className="pointer-events-none absolute top-3 left-3 border border-on-red/35 bg-red-deep/75 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-on-red backdrop-blur-xs">
            LÁMINA 01
          </div>
        </div>

        <figcaption className="mt-2.5 flex items-center justify-between gap-4 font-mono text-[0.63rem] uppercase tracking-[0.16em] text-on-red-muted">
          <span>FIG. 01 — ARQUITECTURA &amp; PRODUCTO</span>
          <span className="tabular-nums">01 / 05</span>
        </figcaption>
      </m.figure>
    </div>
  );
}
