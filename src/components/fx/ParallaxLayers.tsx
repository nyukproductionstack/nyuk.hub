"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { m, useScroll, useTransform } from "motion/react";
import { useLanguage } from "@/lib/i18n";

/**
 * Escena parallax multicapa (inspirada en Unfold) usando los recursos propios de nyuk.hub.
 */
export function ParallaxLayers() {
  const { locale } = useLanguage();
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-8%", "12%"]);
  const ringY = useTransform(scrollYProgress, [0, 1], [55, -75]);
  const laptopY = useTransform(scrollYProgress, [0, 1], [35, -50]);
  const rocketY = useTransform(scrollYProgress, [0, 1], [90, -110]);
  const rockY = useTransform(scrollYProgress, [0, 1], [15, -35]);
  const wordScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1.04, 0.96]);

  return (
    <section
      ref={ref}
      aria-label={locale === "en" ? "Explore further" : "Explora más allá"}
      className="relative h-[78vh] min-h-[520px] max-h-[780px] overflow-hidden bg-[#040405]"
    >
      <m.div style={{ y: bgY }} className="absolute inset-[-10%] will-change-transform">
        <Image
          src="/images/hero/hero-bg-desktop.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-85"
        />
      </m.div>

      <m.div
        style={{ scale: wordScale }}
        className="pointer-events-none absolute inset-x-0 top-[14%] z-10 text-center will-change-transform"
      >
        <p className="font-impact text-[clamp(3.6rem,11vw,9.2rem)] uppercase leading-none tracking-tight text-white/95 drop-shadow-[0_10px_40px_rgba(0,0,0,0.8)]">
          {locale === "en" ? "BUILD." : "CONSTRUYE."}{" "}
          <span className="font-brush normal-case text-[#ff2432]">
            {locale === "en" ? "scale." : "escala."}
          </span>
        </p>
      </m.div>

      <m.div
        style={{ y: ringY }}
        className="pointer-events-none absolute left-1/2 bottom-[14%] z-20 w-[72%] max-w-[680px] -translate-x-1/2 will-change-transform"
      >
        <div className="relative aspect-[1044/567] w-full">
          <Image
            src="/images/hero/orbital-ring.webp"
            alt=""
            fill
            sizes="680px"
            className="object-contain opacity-90"
          />
        </div>
      </m.div>

      <m.div
        style={{ y: laptopY }}
        className="pointer-events-none absolute left-1/2 bottom-[18%] z-30 w-[56%] max-w-[440px] -translate-x-1/2 will-change-transform"
      >
        <div className="relative aspect-[975/712] w-full">
          <Image
            src="/images/hero/laptop-dashboard.webp"
            alt=""
            fill
            sizes="440px"
            className="object-contain"
          />
        </div>
      </m.div>

      <m.div
        style={{ y: rocketY }}
        className="pointer-events-none absolute right-[8%] top-[24%] z-30 w-[20%] max-w-[180px] will-change-transform"
      >
        <div className="relative aspect-[640/633] w-full">
          <Image
            src="/images/hero/rocket.webp"
            alt=""
            fill
            sizes="180px"
            className="object-contain"
          />
        </div>
      </m.div>

      <m.div
        style={{ y: rockY }}
        className="pointer-events-none absolute inset-x-[-10%] bottom-[-6%] z-40 will-change-transform"
        >
        <div
          className="relative mx-auto aspect-[1224/356] w-full max-w-6xl"
          style={{
            WebkitMaskImage:
              "linear-gradient(180deg, #000 0%, #000 60%, transparent 100%)",
            maskImage:
              "linear-gradient(180deg, #000 0%, #000 60%, transparent 100%)",
          }}
        >
          <Image
            src="/images/hero/rock-base.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-contain object-bottom"
          />
        </div>
      </m.div>

      <a
        href="#contacto"
        aria-label={locale === "en" ? "Go to contact" : "Ir a contacto"}
        className="group absolute bottom-8 left-1/2 z-50 inline-flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border border-white/35 bg-black/50 text-white backdrop-blur-xs transition-all hover:scale-110 hover:border-[#ff2432] hover:bg-[#ff2432]/20"
      >
        <ArrowDown className="h-5 w-5 transition-transform group-hover:translate-y-0.5" />
      </a>
    </section>
  );
}
