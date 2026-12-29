"use client";

import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "motion/react";
import { ArrowRight, Menu, X, ArrowUpRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { BrandMark } from "./BrandMark";
import { SITE, buildWhatsAppUrl } from "@/lib/site";
import { useLanguage } from "@/lib/i18n";
import { HERO_COPY } from "@/components/hero/heroCopy";
import { EDITORIAL_EASE } from "./motion/MotionPrimitives";
import { Magnet } from "./fx/Magnet";

const emptySubscribe = () => () => {};

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { locale, setLocale } = useLanguage();
  const copy = HERO_COPY[locale].nav;

  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  const navLinks = [
    { href: isHome ? "#inicio" : "/", label: copy.home, active: isHome },
    { href: "/#servicios", label: copy.services, active: false },
    { href: "/#casos", label: copy.cases, active: false },
    { href: "/#enfoque", label: copy.about, active: false },
    { href: "/servicios", label: copy.projects, active: pathname === "/servicios" },
    { href: "/#contacto", label: copy.contact, active: false },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const drawerEl = drawerRef.current;
    if (!drawerEl) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const siblings = Array.from(document.body.children).filter(
      (el): el is HTMLElement =>
        el instanceof HTMLElement &&
        el !== drawerEl &&
        !el.contains(drawerEl) &&
        el.tagName !== "SCRIPT"
    );
    const prevInert = siblings.map((el) => ({
      el,
      inert: el.inert,
      ariaHidden: el.getAttribute("aria-hidden"),
    }));
    for (const el of siblings) {
      el.inert = true;
      el.setAttribute("aria-hidden", "true");
    }

    const firstLink = drawerEl.querySelector<HTMLElement>(
      "a[href], button:not([disabled])"
    );
    firstLink?.focus();

    const mq = window.matchMedia("(min-width: 1024px)");
    const onResize = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    mq.addEventListener("change", onResize);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleBtnRef.current?.focus();
        return;
      }

      if (e.key === "Tab" && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (!drawerRef.current.contains(active)) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        } else if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      for (const item of prevInert) {
        item.el.inert = item.inert;
        if (item.ariaHidden === null) {
          item.el.removeAttribute("aria-hidden");
        } else {
          item.el.setAttribute("aria-hidden", item.ariaHidden);
        }
      }
      mq.removeEventListener("change", onResize);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const headerClass = isHome
    ? scrolled
      ? "fixed top-0 inset-x-0 z-50 border-b border-white/10 bg-[#060304]/88 backdrop-blur-md transition-colors duration-300"
      : "fixed top-0 inset-x-0 z-50 border-b border-transparent bg-transparent transition-colors duration-300"
    : scrolled
      ? "sticky top-0 z-50 w-full border-b border-line-red bg-red-canvas/95 backdrop-blur-md transition-colors duration-300"
      : "sticky top-0 z-50 w-full border-b border-line-red/70 bg-red-canvas transition-colors duration-300";

  return (
    <header className={headerClass}>
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8 lg:h-20 lg:px-10">
        {/* Logo oficial original conservado */}
        <BrandMark tone="on-red" />

        {/* Navegación horizontal desktop */}
        <nav
          aria-label={locale === "en" ? "Primary navigation" : "Navegación principal"}
          className="hidden items-center gap-7 lg:flex xl:gap-8"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`group relative whitespace-nowrap py-1.5 text-[0.86rem] font-medium tracking-tight transition-colors ${
                link.active
                  ? "text-white"
                  : isHome
                    ? "text-white/75 hover:text-white"
                    : "text-on-red-muted hover:text-on-red"
              }`}
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left transition-transform duration-250 ease-out ${
                  isHome ? "bg-[#ff2432]" : "bg-on-red"
                } ${
                  link.active
                    ? "scale-x-100"
                    : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </Link>
          ))}
        </nav>

        {/* Controles derecha desktop: ES / EN + Hablemos → */}
        <div className="hidden shrink-0 items-center gap-5 lg:flex">
          <div
            role="group"
            aria-label="Selector de idioma"
            className="inline-flex items-center gap-1.5 text-[0.78rem] font-semibold tracking-wider"
          >
            <button
              type="button"
              onClick={() => setLocale("es")}
              aria-pressed={locale === "es"}
              className={`cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2432] ${
                locale === "es"
                  ? "text-white"
                  : "text-white/50 hover:text-white/85"
              }`}
            >
              ES
            </button>
            <span aria-hidden="true" className="text-white/35">
              /
            </span>
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className={`cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2432] ${
                locale === "en"
                  ? "text-white"
                  : "text-white/50 hover:text-white/85"
              }`}
            >
              EN
            </button>
          </div>

          <Magnet padding={36} magnetStrength={4.5}>
            <Link
              href="/#contacto"
              className={`group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-5 py-2 text-[0.84rem] font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                isHome
                  ? "border-white/35 bg-white/[0.04] text-white hover:border-[#ff2432] hover:bg-[#ff2432]/15"
                  : "border-line-red-strong bg-paper text-red-ink hover:bg-paper-soft"
              }`}
            >
              <span>{copy.cta}</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </Magnet>
        </div>

        {/* Botón menú móvil tipo píldora como en la referencia */}
        <button
          ref={toggleBtnRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={open ? "mobile-menu" : undefined}
          aria-label={open ? copy.closeMenu : copy.menu}
          className="inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-[#0d0607]/60 px-4 py-2 text-[0.85rem] font-medium text-white backdrop-blur-xs transition-colors hover:border-[#ff2432] focus:outline-none focus-visible:ring-2 focus-visible:ring-white lg:hidden"
        >
          <span>{open ? copy.closeMenu : copy.menu}</span>
          {open ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      <div
        aria-hidden="true"
        className={`scroll-progress-bar pointer-events-none absolute inset-x-0 bottom-0 h-[2px] ${
          isHome ? "bg-[#ff2432]" : "bg-paper/85"
        }`}
      />

      {/* Mobile Drawer vía Portal con aislamiento inert */}
      {isClient
        ? createPortal(
            <AnimatePresence>
              {open ? (
                <m.div
                  key="mobile-drawer"
                  ref={drawerRef}
                  id="mobile-menu"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Menú de navegación móvil"
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                  className="fixed inset-0 z-[100] flex flex-col overflow-y-auto bg-[#070304] text-white lg:hidden"
                >
                  <div className="mx-auto flex h-18 w-full max-w-7xl shrink-0 items-center justify-between border-b border-white/10 px-5 sm:px-8">
                    <BrandMark tone="on-red" />
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        toggleBtnRef.current?.focus();
                      }}
                      aria-label={copy.closeMenu}
                      className="inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-2 text-[0.85rem] font-medium text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <span>{copy.closeMenu}</span>
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col justify-between px-6 py-8">
                    <div>
                      <div
                        role="group"
                        aria-label="Selector de idioma"
                        className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 text-xs font-semibold tracking-wider"
                      >
                        <button
                          type="button"
                          onClick={() => setLocale("es")}
                          aria-pressed={locale === "es"}
                          className={
                            locale === "es" ? "text-[#ff2e3a]" : "text-white/55"
                          }
                        >
                          ES
                        </button>
                        <span aria-hidden="true" className="text-white/30">
                          /
                        </span>
                        <button
                          type="button"
                          onClick={() => setLocale("en")}
                          aria-pressed={locale === "en"}
                          className={
                            locale === "en" ? "text-[#ff2e3a]" : "text-white/55"
                          }
                        >
                          EN
                        </button>
                      </div>

                      <nav
                        aria-label="Navegación móvil"
                        className="flex flex-col border-t border-white/12"
                      >
                        {navLinks.map((link, idx) => (
                          <m.div
                            key={link.href}
                            initial={{ opacity: 0, x: -12 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: 0.28,
                              delay: 0.04 + idx * 0.04,
                              ease: EDITORIAL_EASE,
                            }}
                          >
                            <Link
                              href={link.href}
                              onClick={() => setOpen(false)}
                              className="flex items-center justify-between border-b border-white/12 py-4.5 text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2432]"
                            >
                              <span className="text-2xl font-bold tracking-tight">
                                {link.label}
                              </span>
                              <span className="font-mono text-xs text-[#ff2e3a] tabular-nums">
                                0{idx + 1}
                              </span>
                            </Link>
                          </m.div>
                        ))}
                      </nav>
                    </div>

                    <div className="space-y-3 pt-8">
                      <a
                        href={SITE.calendarUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setOpen(false)}
                        className="flex w-full items-center justify-between rounded-full bg-gradient-to-r from-[#e51220] to-[#ff1f2d] px-6 py-4 text-sm font-semibold text-white shadow-[0_12px_32px_-8px_rgba(255,31,45,0.65)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <span>{HERO_COPY[locale].primaryCta}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <a
                        href={buildWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setOpen(false)}
                        className="flex w-full items-center justify-between rounded-full bg-[#25D366] px-6 py-4 text-sm font-bold text-[#062412] shadow-[0_0_24px_rgba(37,211,102,0.55)] transition-colors hover:bg-[#1ebe5d] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5ef295]"
                      >
                        <span>WhatsApp</span>
                        <WhatsAppIcon className="h-5 w-5" />
                      </a>
                    </div>
                  </div>
                </m.div>
              ) : null}
            </AnimatePresence>,
            document.body
          )
        : null}
    </header>
  );
}
