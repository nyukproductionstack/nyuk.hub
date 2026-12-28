"use client";

import { useScroll, useTransform, type MotionValue } from "motion/react";
import type { RefObject } from "react";

export interface HeroScrollValues {
  bgY: MotionValue<string>;
  glowOpacity: MotionValue<number>;
  textY: MotionValue<number>;
  textOpacity: MotionValue<number>;
  laptopY: MotionValue<number>;
  laptopScale: MotionValue<number>;
  ringY: MotionValue<number>;
  ringRotate: MotionValue<number>;
  rocketX: MotionValue<number>;
  rocketY: MotionValue<number>;
  rocketScale: MotionValue<number>;
  thrustScale: MotionValue<number>;
  rockY: MotionValue<number>;
  growthY: MotionValue<number>;
  efficiencyY: MotionValue<number>;
  clientsY: MotionValue<number>;
}

/**
 * Controlador centralizado de scroll-driven animation:
 * un único `useScroll` sobre la Hero alimenta todas las capas con distintas velocidades de profundidad.
 */
export function useHeroScrollValues(
  targetRef: RefObject<HTMLElement | null>
): HeroScrollValues {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.55, 1], [1, 0.85, 0.3]);

  const textY = useTransform(scrollYProgress, [0, 0.85], [0, -72]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.58], [1, 0]);

  const laptopY = useTransform(scrollYProgress, [0, 1], [0, -68]);
  const laptopScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);

  const ringY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 14]);

  const rocketX = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const rocketY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const rocketScale = useTransform(scrollYProgress, [0, 1], [1, 0.86]);
  const thrustScale = useTransform(scrollYProgress, [0, 0.45, 1], [1, 1.32, 0.9]);

  const rockY = useTransform(scrollYProgress, [0, 1], [0, 62]);

  const growthY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const efficiencyY = useTransform(scrollYProgress, [0, 1], [0, -82]);
  const clientsY = useTransform(scrollYProgress, [0, 1], [0, -54]);

  return {
    bgY,
    glowOpacity,
    textY,
    textOpacity,
    laptopY,
    laptopScale,
    ringY,
    ringRotate,
    rocketX,
    rocketY,
    rocketScale,
    thrustScale,
    rockY,
    growthY,
    efficiencyY,
    clientsY,
  };
}
