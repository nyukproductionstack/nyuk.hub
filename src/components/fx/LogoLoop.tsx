"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/i18n";
import { HOME_COPY, MARQUEE_ITEMS } from "@/data/siteCopy";

/**
 * LogoLoop interactivo con pausa en hover, arrastre horizontal, aceleración por scroll
 * y máscara de desvanecimiento lateral (sin dependencias externas).
 */
export function LogoLoop() {
  const { locale } = useLanguage();
  const items = MARQUEE_ITEMS[locale];
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [dragging, setDragging] = useState(false);

  const stateRef = useRef({
    offset: 0,
    speed: 52,
    hovered: false,
    dragging: false,
    dragStartX: 0,
    dragStartOffset: 0,
    scrollBoost: 0,
    lastScrollY: 0,
    lastTs: 0,
    halfWidth: 0,
  });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    const measure = () => {
      stateRef.current.halfWidth = track.scrollWidth / 2;
    };
    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(track);

    const onScroll = () => {
      const y = window.scrollY;
      const dy = Math.abs(y - stateRef.current.lastScrollY);
      stateRef.current.lastScrollY = y;
      stateRef.current.scrollBoost = Math.min(260, stateRef.current.scrollBoost + dy * 1.4);
    };
    stateRef.current.lastScrollY = window.scrollY;
    window.addEventListener("scroll", onScroll, { passive: true });

    let raf = 0;
    const tick = (now: number) => {
      const s = stateRef.current;
      const dt = s.lastTs ? Math.min(0.05, (now - s.lastTs) / 1000) : 0;
      s.lastTs = now;

      s.scrollBoost *= Math.exp(-dt * 4.5);

      if (!s.dragging && s.halfWidth > 0) {
        const base = s.hovered ? 0 : s.speed;
        s.offset += (base + s.scrollBoost) * dt;
        s.offset = ((s.offset % s.halfWidth) + s.halfWidth) % s.halfWidth;
        track.style.transform = `translate3d(${-s.offset}px, 0, 0)`;
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [items]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    s.dragging = true;
    s.dragStartX = e.clientX;
    s.dragStartOffset = s.offset;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    const track = trackRef.current;
    if (!s.dragging || !track || s.halfWidth <= 0) return;
    const dx = e.clientX - s.dragStartX;
    s.offset =
      (((s.dragStartOffset - dx) % s.halfWidth) + s.halfWidth) % s.halfWidth;
    track.style.transform = `translate3d(${-s.offset}px, 0, 0)`;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    stateRef.current.dragging = false;
    setDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Sin captura activa
    }
  };

  const renderList = (dup: boolean) => (
    <ul
      aria-hidden={dup || undefined}
      className="font-condensed flex shrink-0 items-center gap-9 pr-9 text-[0.88rem] font-semibold uppercase tracking-[0.14em] text-on-red"
    >
      {items.map((item) => (
        <li
          key={item}
          className="inline-flex items-center gap-9 whitespace-nowrap transition-transform duration-200 hover:scale-105"
        >
          <span>{item}</span>
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 rounded-full bg-[#ff2e3a]"
          />
        </li>
      ))}
    </ul>
  );

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label={HOME_COPY[locale].marqueeLabel}
      onPointerEnter={() => {
        stateRef.current.hovered = true;
      }}
      onPointerLeave={() => {
        stateRef.current.hovered = false;
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className={`relative select-none overflow-hidden border-y border-line-red bg-red-deep/45 py-4 ${
        dragging ? "cursor-grabbing" : "cursor-grab"
      }`}
      style={{
        WebkitMaskImage:
          "linear-gradient(90deg, transparent 0%, #000 10%, #000 90%, transparent 100%)",
        maskImage:
          "linear-gradient(90deg, transparent 0%, #000 10%, #000 90%, transparent 100%)",
      }}
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        {renderList(false)}
        {renderList(true)}
      </div>
    </div>
  );
}
