"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "@/lib/i18n";

interface DitherVeilProps {
  src: string;
  alt: string;
  pixelSize?: number;
  revealRadius?: number;
}

/**
 * Velo dither interactivo en Canvas 2D (cero dependencias WebGL/ogl, 100% compatible con CSP 'self').
 * Pasa el cursor para revelar la imagen nítida o haz clic para expandir un pulso radial.
 */
export function DitherVeil({
  src,
  alt,
  pixelSize = 6,
  revealRadius = 170,
}: DitherVeilProps) {
  const { locale } = useLanguage();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const img = new Image();
    img.src = src;

    let ditherCanvas: HTMLCanvasElement | null = null;
    let width = 1;
    let height = 1;
    let raf = 0;
    const pointer = { x: -999, y: -999, active: false };
    const bursts: Array<{ x: number; y: number; start: number }> = [];

    const buildDither = () => {
      if (!img.naturalWidth) return;
      const off = document.createElement("canvas");
      off.width = width;
      off.height = height;
      const octx = off.getContext("2d");
      if (!octx) return;

      // Cover crop
      const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
      const sw = img.naturalWidth * scale;
      const sh = img.naturalHeight * scale;
      const sx = (width - sw) / 2;
      const sy = (height - sh) / 2;
      octx.drawImage(img, sx, sy, sw, sh);

      const d = document.createElement("canvas");
      d.width = width;
      d.height = height;
      const dctx = d.getContext("2d");
      if (!dctx) return;

      dctx.fillStyle = "#0b0405";
      dctx.fillRect(0, 0, width, height);

      const data = octx.getImageData(0, 0, width, height).data;
      const step = Math.max(4, pixelSize);
      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const idx = (y * width + x) * 4;
          const lum =
            (0.2126 * data[idx] +
              0.7152 * data[idx + 1] +
              0.0722 * data[idx + 2]) /
            255;
          if (lum < 0.08) continue;
          const r = lum * step * 0.56;
          dctx.fillStyle =
            lum > 0.62
              ? "#faf5ee"
              : lum > 0.34
                ? "#e51b26"
                : "#6d0e13";
          dctx.beginPath();
          dctx.arc(x + step / 2, y + step / 2, r, 0, Math.PI * 2);
          dctx.fill();
        }
      }
      ditherCanvas = d;
    };

    const draw = (now: number) => {
      raf = 0;
      if (!img.naturalWidth || !ditherCanvas) return;

      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(ditherCanvas, 0, 0, width, height);

      const drawReveal = (cx: number, cy: number, radius: number) => {
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.clip();
        const scale = Math.max(
          width / img.naturalWidth,
          height / img.naturalHeight
        );
        const sw = img.naturalWidth * scale;
        const sh = img.naturalHeight * scale;
        ctx.drawImage(img, (width - sw) / 2, (height - sh) / 2, sw, sh);
        ctx.restore();

        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(255, 42, 56, 0.55)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
      };

      if (pointer.active && !reduceMotion) {
        drawReveal(pointer.x, pointer.y, revealRadius);
      }

      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        const t = (now - b.start) / 950;
        if (t >= 1) {
          bursts.splice(i, 1);
          continue;
        }
        drawReveal(b.x, b.y, t * Math.hypot(width, height) * 0.65);
      }

      if (bursts.length > 0) {
        raf = requestAnimationFrame(draw);
      }
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      canvas.width = width;
      canvas.height = height;
      buildDither();
      draw(performance.now());
    };

    img.onload = resize;
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const onLeave = () => {
      pointer.active = false;
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const onDown = (e: PointerEvent) => {
      if (reduceMotion) return;
      const rect = container.getBoundingClientRect();
      bursts.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        start: performance.now(),
      });
      if (!raf) raf = requestAnimationFrame(draw);
    };

    container.addEventListener("pointermove", onMove, { passive: true });
    container.addEventListener("pointerleave", onLeave, { passive: true });
    container.addEventListener("pointerdown", onDown, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      container.removeEventListener("pointermove", onMove);
      container.removeEventListener("pointerleave", onLeave);
      container.removeEventListener("pointerdown", onDown);
    };
  }, [src, pixelSize, revealRadius]);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={alt}
      className="group relative h-[380px] w-full cursor-crosshair overflow-hidden rounded-2xl border border-[#ff2e3a]/35 bg-[#0b0405] sm:h-[460px]"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      <span className="font-condensed pointer-events-none absolute right-4 bottom-4 rounded-full border border-white/25 bg-black/65 px-3.5 py-1 text-[0.7rem] uppercase tracking-[0.14em] text-white/85 backdrop-blur-xs">
        {locale === "en"
          ? "Move or click to reveal"
          : "Mueve o haz clic para revelar"}
      </span>
    </div>
  );
}
