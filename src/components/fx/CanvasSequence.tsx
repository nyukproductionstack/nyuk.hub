"use client";

import { useEffect, useRef } from "react";
import { useScroll } from "motion/react";
import { useLanguage } from "@/lib/i18n";

/**
 * Secuencia en <canvas> sincronizada al scroll (inspirada en Apple image-sequence),
 * renderizada proceduralmente en 60fps sin descargar 147 archivos pesados externos.
 */
export function CanvasSequence() {
  const { locale } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const W = 1158;
    const H = 640;

    const drawFrame = (progress: number) => {
      const p = Math.max(0, Math.min(1, progress));
      ctx.clearRect(0, 0, W, H);

      // Fondo sutil radial
      const bg = ctx.createRadialGradient(W / 2, H / 2, 20, W / 2, H / 2, 540);
      bg.addColorStop(0, "rgba(193, 29, 31, 0.24)");
      bg.addColorStop(0.55, "rgba(42, 6, 9, 0.16)");
      bg.addColorStop(1, "rgba(8, 2, 3, 0)");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Barras de crecimiento ascendentes sincronizadas al scroll
      const barCount = 12;
      const startX = W * 0.16;
      const totalW = W * 0.68;
      const gap = 14;
      const barW = (totalW - gap * (barCount - 1)) / barCount;
      const baseY = H * 0.78;

      for (let i = 0; i < barCount; i++) {
        const local = Math.max(0, Math.min(1, p * 1.4 - i * 0.04));
        const targetH = (0.14 + Math.pow((i + 1) / barCount, 1.35) * 0.44) * H;
        const h = targetH * local;
        const x = startX + i * (barW + gap);
        const y = baseY - h;

        const grad = ctx.createLinearGradient(0, y, 0, baseY);
        grad.addColorStop(0, "rgba(255, 36, 50, 0.85)");
        grad.addColorStop(1, "rgba(96, 12, 16, 0.25)");
        ctx.fillStyle = grad;
        ctx.fillRect(x, y, barW, h);

        ctx.strokeStyle = "rgba(255, 110, 120, 0.45)";
        ctx.lineWidth = 1;
        ctx.strokeRect(x, y, barW, h);
      }

      // Anillos orbitales de telemetría
      const cx = W / 2;
      const cy = H * 0.44;
      ctx.save();
      ctx.translate(cx, cy);
      for (let r = 0; r < 3; r++) {
        ctx.save();
        ctx.rotate(p * Math.PI * (r === 1 ? -0.9 : 0.7) + r * 0.55);
        ctx.beginPath();
        ctx.ellipse(0, 0, 165 + r * 68, 52 + r * 22, 0, 0, Math.PI * 2);
        ctx.strokeStyle =
          r === 0
            ? "rgba(255, 255, 255, 0.42)"
            : `rgba(255, 42, 56, ${0.58 - r * 0.14})`;
        ctx.lineWidth = r === 1 ? 2.2 : 1.2;
        ctx.stroke();

        // Nodo luminoso orbitando
        const angle = p * Math.PI * 2 * (r + 1) * 0.65;
        const nx = Math.cos(angle) * (165 + r * 68);
        const ny = Math.sin(angle) * (52 + r * 22);
        ctx.beginPath();
        ctx.arc(nx, ny, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.shadowColor = "#ff2432";
        ctx.shadowBlur = 16;
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();

      // Línea de tendencia principal brillante
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i < barCount; i++) {
        const local = Math.max(0, Math.min(1, p * 1.4 - i * 0.04));
        const targetH = (0.14 + Math.pow((i + 1) / barCount, 1.35) * 0.44) * H;
        const x = startX + i * (barW + gap) + barW / 2;
        const y = baseY - targetH * local - 18;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "#ff2b38";
      ctx.lineWidth = 3.5;
      ctx.shadowColor = "#ff2b38";
      ctx.shadowBlur = 18;
      ctx.stroke();
      ctx.restore();

      // Indicador de frame tipo HUD
      const frameNum = String(Math.round(p * 120)).padStart(3, "0");
      ctx.font = "600 13px ui-monospace, monospace";
      ctx.fillStyle = "rgba(255, 220, 224, 0.72)";
      ctx.fillText(`FRAME ${frameNum} / 120 · SYSTEM TELEMETRY`, 38, 42);
    };

    if (reduceMotion) {
      drawFrame(0.85);
      return;
    }

    drawFrame(scrollYProgress.get());
    const unsub = scrollYProgress.on("change", (v) => drawFrame(v));
    return () => unsub();
  }, [scrollYProgress]);

  return (
    <section
      ref={sectionRef}
      aria-label={
        locale === "en"
          ? "Scroll-driven telemetry sequence"
          : "Secuencia visual de telemetría"
      }
      className="relative bg-gradient-to-b from-[#080203] via-[#120305] to-[#260609] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-condensed text-[0.82rem] font-semibold uppercase tracking-[0.16em] text-[#ff4a55]">
              {locale === "en" ? "SCROLL SEQUENCE · CANVAS" : "SECUENCIA EN SCROLL · CANVAS"}
            </p>
            <h2 className="font-impact mt-2 text-3xl uppercase leading-tight text-white sm:text-5xl">
              {locale === "en"
                ? "Precision growth, frame by frame."
                : "Crecimiento medible, cuadro por cuadro."}
            </h2>
          </div>
          <p className="max-w-xs text-sm text-white/70">
            {locale === "en"
              ? "Scroll to advance the real-time telemetry sequence."
              : "Desplaza para avanzar la secuencia de telemetría en tiempo real."}
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#ff2e3a]/30 bg-[#050203] shadow-[0_30px_70px_-24px_rgba(0,0,0,0.85)]">
          <canvas
            ref={canvasRef}
            width={1158}
            height={640}
            className="block h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}
