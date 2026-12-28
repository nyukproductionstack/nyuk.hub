"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";

/**
 * Proveedor global de animación con carga mínima (`domAnimation`)
 * y respeto automático a `prefers-reduced-motion`.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
