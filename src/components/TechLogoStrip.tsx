"use client";

import { useMemo } from "react";
import { LogoLoop, type LogoLoopItem } from "@/components/fx/LogoLoop";
import { useLanguage } from "@/lib/i18n";

const iconClass = "h-[1em] w-[1em] shrink-0";

const TECH_LOGOS: LogoLoopItem[] = [
  {
    node: (
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="10" ry="4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
      </svg>
    ),
    title: "React",
    href: "https://react.dev",
    hoverColor: "#61dafb",
  },
  {
    node: (
      <svg className={iconClass} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 1 0 7.75 16.33L9.9 5.95V16H8.3V5.4h1.78l10.17 12.66A10 10 0 0 0 12 2Zm2.3 3.4h1.6V12h-1.6V5.4Z" />
      </svg>
    ),
    title: "Next.js",
    href: "https://nextjs.org",
    hoverColor: "#ffffff",
  },
  {
    node: (
      <svg className={iconClass} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M3 3h18v18H3V3Zm10.8 10.6v-1.7H9.1v1.7h1.5v5.1h1.7v-5.1h1.5Zm5.5 2.7c0-1.3-.8-1.9-2.2-2.4-.9-.3-1.2-.5-1.2-1 0-.4.4-.7 1-.7.6 0 1 .2 1.3.7l1.2-.8c-.5-.8-1.3-1.3-2.5-1.3-1.6 0-2.7.9-2.7 2.2 0 1.2.7 1.9 2 2.3 1 .3 1.4.6 1.4 1.1 0 .5-.5.8-1.2.8-.8 0-1.3-.4-1.6-1l-1.3.8c.5 1 1.5 1.7 2.9 1.7 1.8 0 2.9-.9 2.9-2.4Z" />
      </svg>
    ),
    title: "TypeScript",
    href: "https://www.typescriptlang.org",
    hoverColor: "#3178c6",
  },
  {
    node: (
      <svg className={iconClass} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.5 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C8.39 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.5 12 7 12Z" />
      </svg>
    ),
    title: "Tailwind CSS",
    href: "https://tailwindcss.com",
    hoverColor: "#38bdf8",
  },
  {
    node: (
      <svg className={iconClass} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2 3.5 6.9v9.8L12 21.6l8.5-4.9V6.9L12 2Zm0 2.2 6.6 3.8v7.6L12 19.4l-6.6-3.8V8L12 4.2Z" />
        <path d="M12 7.5 8 9.8v4.6l4 2.3 4-2.3V9.8L12 7.5Z" opacity="0.65" />
      </svg>
    ),
    title: "Node.js",
    href: "https://nodejs.org",
    hoverColor: "#5fa04e",
  },
  {
    node: (
      <svg className={iconClass} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 3 2 20h20L12 3Zm0 4.1 6.4 10.9H5.6L12 7.1Z" />
      </svg>
    ),
    title: "Vercel",
    href: "https://vercel.com",
    hoverColor: "#ffffff",
  },
  {
    node: (
      <svg className={iconClass} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.5 2 5 13h6l-1 9 9-11h-6l.5-9Z" />
      </svg>
    ),
    title: "Supabase",
    href: "https://supabase.com",
    hoverColor: "#3ecf8e",
  },
  {
    node: (
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <ellipse cx="12" cy="6" rx="7.5" ry="3" />
        <path d="M4.5 6v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" />
        <path d="M4.5 12v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6" />
      </svg>
    ),
    title: "PostgreSQL",
    href: "https://www.postgresql.org",
    hoverColor: "#4169e1",
  },
  {
    node: (
      <svg className={iconClass} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4 11h3V8H4v3Zm3.5 0h3V8h-3v3Zm3.5 0h3V8h-3v3Zm0-3.5h3v-3h-3v3ZM2 12.5c0 4.2 3.1 7.5 8.5 7.5 5 0 8.8-2.6 10.1-7.2 1 0 2.1-.4 2.7-1.4-.9-.5-2-.6-2.9-.3-.1-1-.6-1.8-1.5-2.3-.7.9-.9 2-.5 3.1-1 .6-2.4.6-3.9.6H2Z" />
      </svg>
    ),
    title: "Docker",
    href: "https://www.docker.com",
    hoverColor: "#2496ed",
  },
  {
    node: (
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <rect x="6" y="3" width="6" height="6" rx="3" />
        <rect x="12" y="3" width="6" height="6" rx="3" />
        <rect x="6" y="9" width="6" height="6" rx="3" />
        <circle cx="15" cy="12" r="3" />
        <path d="M9 15a3 3 0 1 0 3 3v-3H9Z" />
      </svg>
    ),
    title: "Figma",
    href: "https://www.figma.com",
    hoverColor: "#f24e1e",
  },
];

export function TechLogoStrip() {
  const { locale } = useLanguage();
  const logos = useMemo(() => TECH_LOGOS, []);

  return (
    <div className="border-y border-white/15 bg-black/20 py-6 backdrop-blur-xs">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <LogoLoop
          logos={logos}
          speed={85}
          direction="left"
          logoHeight={34}
          gap={56}
          hoverSpeed={0}
          scaleOnHover
          fadeOut
          fadeOutWidth={0.12}
          labels="inline"
          scrollBoost={0.14}
          draggable
          intro
          className="text-white/85"
          ariaLabel={
            locale === "en"
              ? "Technologies we build with"
              : "Tecnologías con las que construimos"
          }
        />
      </div>
    </div>
  );
}
