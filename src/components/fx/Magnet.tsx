"use client";

import { useRef, useState, type ReactNode } from "react";

interface MagnetProps {
  children: ReactNode;
  padding?: number;
  magnetStrength?: number;
  disabled?: boolean;
  className?: string;
}

/**
 * Envuelve botones o CTAs con atracción magnética sutil al puntero (solo ratón fino).
 * Respeta `prefers-reduced-motion`.
 */
export function Magnet({
  children,
  padding = 60,
  magnetStrength = 3.2,
  disabled = false,
  className = "",
}: MagnetProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || e.pointerType !== "mouse" || !ref.current) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const limitX = rect.width / 2 + padding;
    const limitY = rect.height / 2 + padding;

    if (Math.abs(dx) <= limitX && Math.abs(dy) <= limitY) {
      setActive(true);
      setOffset({ x: dx / magnetStrength, y: dy / magnetStrength });
    } else {
      setActive(false);
      setOffset({ x: 0, y: 0 });
    }
  };

  const handlePointerLeave = () => {
    setActive(false);
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`inline-block ${className}`}
    >
      <div
        style={{
          transform: `translate3d(${offset.x.toFixed(2)}px, ${offset.y.toFixed(2)}px, 0)`,
          transition: active
            ? "transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)"
            : "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="will-change-transform"
      >
        {children}
      </div>
    </div>
  );
}
