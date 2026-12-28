"use client";

import { useRef } from "react";
import { Background } from "./Background";
import { HeroContent } from "./HeroContent";
import { Laptop } from "./Laptop";
import { OrbitalRing } from "./OrbitalRing";
import { Rocket } from "./Rocket";
import { RocketThrust } from "./RocketThrust";
import { RockBase } from "./RockBase";
import { FloatingCards } from "./FloatingCards";
import { BenefitsBar } from "./BenefitsBar";
import { useHeroScrollValues } from "./ScrollAnimationController";

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const scroll = useHeroScrollValues(heroRef);

  return (
    <section
      ref={heroRef}
      id="inicio"
      aria-label="Presentación principal de nyuk.hub"
      className="relative overflow-hidden bg-[#040405] pt-20 pb-8 sm:pt-24 sm:pb-10 lg:min-h-[min(100svh,880px)] lg:pt-28 lg:pb-12"
    >
      {/* Capa 0: Fondo atmosférico negro/rojo independiente */}
      <Background bgY={scroll.bgY} glowOpacity={scroll.glowOpacity} />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col px-5 sm:px-8 lg:min-h-[calc(min(100svh,880px)-9rem)] lg:justify-between lg:px-10">
        {/* Desktop: 2 columnas (texto izquierda + escena 3D derecha) | Móvil: texto arriba + escena 3D abajo */}
        <div className="grid items-center gap-5 lg:grid-cols-12 lg:gap-4">
          <div className="lg:col-span-5 lg:py-8">
            <HeroContent
              textY={scroll.textY}
              textOpacity={scroll.textOpacity}
            />
          </div>

          {/* Escena 3D multicapa independiente */}
          <div className="relative mx-auto aspect-[4/3.7] w-full max-w-[560px] sm:aspect-[4/3.4] lg:col-span-7 lg:mx-0 lg:aspect-[16/11.5] lg:max-w-none">
            <RockBase y={scroll.rockY} />
            <OrbitalRing
              part="back"
              y={scroll.ringY}
              rotate={scroll.ringRotate}
            />
            <RocketThrust
              x={scroll.rocketX}
              y={scroll.rocketY}
              scale={scroll.thrustScale}
            />
            <Rocket
              x={scroll.rocketX}
              y={scroll.rocketY}
              scale={scroll.rocketScale}
            />
            <Laptop y={scroll.laptopY} scale={scroll.laptopScale} />
            <OrbitalRing
              part="front"
              y={scroll.ringY}
              rotate={scroll.ringRotate}
            />
            <FloatingCards
              growthY={scroll.growthY}
              efficiencyY={scroll.efficiencyY}
              clientsY={scroll.clientsY}
            />
          </div>
        </div>

        {/* Barra de beneficios (horizontal en desktop, 3 columnas en móvil) */}
        <div className="mt-4 lg:mt-0">
          <BenefitsBar />
        </div>
      </div>
    </section>
  );
}
