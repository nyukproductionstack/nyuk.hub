"use client";

import { useRef } from "react";
import { m, useScroll, useTransform, type MotionValue } from "motion/react";
import { useLanguage } from "@/lib/i18n";

const PILLARS = {
  es: [
    {
      index: "01",
      title: "Arquitectura de alto rendimiento",
      text: "Plataformas rápidas, escalables y limpias construidas en Next.js, TypeScript y PostgreSQL listas para crecer sin deuda técnica.",
      bg: "linear-gradient(145deg, #2d060a 0%, #8e1216 100%)",
    },
    {
      index: "02",
      title: "Automatización e IA con retorno real",
      text: "Agentes, flujos entre CRM/ERP y copilotos privados conectados a tus propios datos para eliminar tareas repetitivas.",
      bg: "linear-gradient(145deg, #7c1016 0%, #c11d1f 100%)",
    },
    {
      index: "03",
      title: "Cloud confiable e integraciones API",
      text: "Sincronización en tiempo real, colas de reintento, CI/CD, cabeceras de seguridad y observabilidad sin caídas silenciosas.",
      bg: "linear-gradient(145deg, #1b0508 0%, #5e0c12 100%)",
    },
    {
      index: "04",
      title: "Diseño digital memorable (UX/UI)",
      text: "Interfaces claras, sistemas de diseño con tokens, microinteracciones fluidas y foco absoluto en conversión.",
      bg: "linear-gradient(145deg, #961416 0%, #e12633 100%)",
    },
  ],
  en: [
    {
      index: "01",
      title: "High-performance architecture",
      text: "Fast, scalable, clean platforms built on Next.js, TypeScript, and PostgreSQL ready to grow without tech debt.",
      bg: "linear-gradient(145deg, #2d060a 0%, #8e1216 100%)",
    },
    {
      index: "02",
      title: "Automation & AI with real ROI",
      text: "Agents, CRM/ERP workflows, and private copilots wired to your own data to remove repetitive manual work.",
      bg: "linear-gradient(145deg, #7c1016 0%, #c11d1f 100%)",
    },
    {
      index: "03",
      title: "Reliable cloud & API integrations",
      text: "Real-time sync, retry queues, CI/CD, security headers, and observability without silent outages.",
      bg: "linear-gradient(145deg, #1b0508 0%, #5e0c12 100%)",
    },
    {
      index: "04",
      title: "Memorable digital design (UX/UI)",
      text: "Crisp interfaces, token-based design systems, fluid micro-interactions, and relentless conversion focus.",
      bg: "linear-gradient(145deg, #961416 0%, #e12633 100%)",
    },
  ],
} as const;

function StackedCard({
  item,
  idx,
  progress,
}: {
  item: (typeof PILLARS)["es"][number] | (typeof PILLARS)["en"][number];
  idx: number;
  progress: MotionValue<number>;
}) {
  const start = idx * 0.18;
  const end = start + 0.34;
  const scale = useTransform(progress, [start, end], [1, 0.94 - (3 - idx) * 0.015]);
  const y = useTransform(progress, [start, end], [0, -14]);

  return (
    <m.article
      style={{
        background: item.bg,
        scale,
        y,
        top: `calc(5.5rem + ${idx * 1.15}rem)`,
      }}
      className="sticky mx-auto w-full max-w-3xl rounded-2xl border border-white/18 p-6 shadow-[0_28px_50px_-18px_rgba(0,0,0,0.65)] will-change-transform sm:p-9"
    >
      <div className="flex items-center justify-between gap-4">
        <span className="font-block text-xs text-white/85">{item.index}</span>
        <span className="font-condensed text-[0.72rem] uppercase tracking-[0.16em] text-white/70">
          nyuk.hub
        </span>
      </div>
      <h3 className="font-impact mt-4 text-3xl uppercase leading-[1.03] text-white sm:text-4xl">
        {item.title}
      </h3>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
        {item.text}
      </p>
    </m.article>
  );
}

/**
 * Tarjetas apilables estilo acordeón vinculadas al scroll nativo (sin ScrollSmoother).
 */
export function StackAccordionCards() {
  const { locale } = useLanguage();
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  const items = PILLARS[locale];

  return (
    <section
      ref={wrapperRef}
      className="relative bg-gradient-to-b from-[#1a0406] via-[#310609] to-[#680d10] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-12 text-center">
          <p className="font-condensed text-[0.82rem] font-semibold uppercase tracking-[0.16em] text-[#ff4a55]">
            {locale === "en" ? "CORE PILLARS" : "PILARES CLAVE"}
          </p>
          <h2 className="font-impact mt-3 text-[clamp(2.3rem,4.8vw,4rem)] uppercase leading-[1.0] text-white">
            {locale === "en"
              ? "Built to stack together."
              : "Cuatro capas que trabajan juntas."}
          </h2>
        </div>

        <div className="space-y-8 pb-12 sm:space-y-12">
          {items.map((item, idx) => (
            <StackedCard
              key={item.index}
              item={item}
              idx={idx}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
