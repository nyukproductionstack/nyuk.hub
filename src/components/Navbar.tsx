"use client";

import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import { Calendar, Menu, MessageCircle, X, ArrowUpRight } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { SITE, buildWhatsAppUrl } from "@/lib/site";
import { EDITORIAL_EASE } from "./motion/MotionPrimitives";

const NAV_LINKS = [
  { href: "/#servicios", label: "Servicios" },
  { href: "/#enfoque", label: "Enfoque" },
  { href: "/#casos", label: "Casos" },
  { href: "/#metodo", label: "Método" },
  { href: "/servicios", label: "Catálogo" },
];

const emptySubscribe = () => () => {};

export function Navbar() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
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

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        scrolled
          ? "border-b border-line-red bg-red-canvas/95 backdrop-blur-md"
          : "border-b border-line-red/70 bg-red-canvas"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <BrandMark tone="on-red" />

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative whitespace-nowrap py-1 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-on-red-muted transition-colors hover:text-on-red"
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-on-red transition-transform duration-250 ease-out group-hover:scale-x-100"
              />
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Escribir por WhatsApp"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line-red-strong text-on-red transition-colors hover:bg-on-red hover:text-red-ink"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={SITE.calendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-paper px-4 py-2 text-xs font-semibold tracking-tight text-red-ink transition-transform duration-200 hover:-translate-y-0.5 hover:bg-paper-soft"
          >
            <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Agendar llamada</span>
          </a>
        </div>

        <button
          ref={toggleBtnRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={open ? "mobile-menu" : undefined}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="inline-flex h-10 w-10 items-center justify-center border border-line-red-strong text-on-red focus:outline-none focus-visible:ring-2 focus-visible:ring-on-red lg:hidden"
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>
      <div
        aria-hidden="true"
        className="scroll-progress-bar pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-paper/85"
      />

      {/* Mobile Drawer vía Portal (evita recorte por backdrop-blur-md y permite inert en fondo) */}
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
                  className="fixed inset-0 z-[100] flex flex-col overflow-y-auto bg-red-deep lg:hidden"
                >
                  <div className="mx-auto flex h-18 w-full max-w-7xl shrink-0 items-center justify-between border-b border-line-red px-5 sm:px-8">
                    <BrandMark tone="on-red" />
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        toggleBtnRef.current?.focus();
                      }}
                      aria-label="Cerrar menú"
                      className="inline-flex h-10 w-10 items-center justify-center border border-line-red-strong text-on-red focus:outline-none focus-visible:ring-2 focus-visible:ring-on-red"
                    >
                      <X className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col justify-between px-6 py-8">
                    <nav
                      aria-label="Navegación móvil"
                      className="flex flex-col border-t border-line-red"
                    >
                      {NAV_LINKS.map((link, idx) => (
                        <m.div
                          key={link.href}
                          initial={{ opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.28,
                            delay: 0.04 + idx * 0.045,
                            ease: EDITORIAL_EASE,
                          }}
                        >
                          <Link
                            href={link.href}
                            onClick={() => setOpen(false)}
                            className="flex items-center justify-between border-b border-line-red py-5 text-on-red focus:outline-none focus-visible:ring-2 focus-visible:ring-on-red"
                          >
                            <span className="font-display text-4xl leading-none">
                              {link.label}
                            </span>
                            <span className="font-mono text-xs text-on-red-muted tabular-nums">
                              0{idx + 1}
                            </span>
                          </Link>
                        </m.div>
                      ))}
                    </nav>

                    <div className="space-y-3 pt-6">
                      <a
                        href={SITE.calendarUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setOpen(false)}
                        className="flex w-full items-center justify-between bg-paper px-5 py-4 text-sm font-semibold text-red-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-on-red"
                      >
                        <span>Agendar sesión estratégica</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <a
                        href={buildWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setOpen(false)}
                        className="flex w-full items-center justify-between border border-line-red-strong px-5 py-4 text-sm font-medium text-on-red focus:outline-none focus-visible:ring-2 focus-visible:ring-on-red"
                      >
                        <span>Escribir por WhatsApp</span>
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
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
