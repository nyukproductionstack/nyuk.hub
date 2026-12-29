"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Calendar } from "@/components/ui/ReiconMap";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { SITE, buildWhatsAppUrl } from "@/lib/site";
import { useLanguage } from "@/lib/i18n";
import { HOME_COPY } from "@/data/siteCopy";

export function ContactActionCards() {
  const { locale } = useLanguage();
  const copy = HOME_COPY[locale];

  const calRef = useRef<HTMLAnchorElement | null>(null);
  const waRef = useRef<HTMLAnchorElement | null>(null);
  const [activeCard, setActiveCard] = useState<"cal" | "wa" | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
      return;
    }

    const mq = window.matchMedia("(max-width: 1023px), (hover: none)");
    let observer: IntersectionObserver | null = null;

    const disconnect = () => {
      observer?.disconnect();
      observer = null;
    };

    const connect = () => {
      disconnect();
      if (!mq.matches) {
        setActiveCard(null);
        return;
      }

      const calEl = calRef.current;
      const waEl = waRef.current;
      if (!calEl || !waEl) return;

      const visible = { cal: false, wa: false };

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.target === calEl) visible.cal = entry.isIntersecting;
            if (entry.target === waEl) visible.wa = entry.isIntersecting;
          }
          if (visible.cal && visible.wa) {
            // Elige la tarjeta más cercana al centro exacto de la pantalla
            const mid = window.innerHeight / 2;
            const calRect = calEl.getBoundingClientRect();
            const waRect = waEl.getBoundingClientRect();
            const calDist = Math.abs(calRect.top + calRect.height / 2 - mid);
            const waDist = Math.abs(waRect.top + waRect.height / 2 - mid);
            setActiveCard(calDist <= waDist ? "cal" : "wa");
          } else if (visible.cal) {
            setActiveCard("cal");
          } else if (visible.wa) {
            setActiveCard("wa");
          } else {
            setActiveCard(null);
          }
        },
        {
          // Franja central de la pantalla (zona de lectura de los ojos)
          rootMargin: "-35% 0px -35% 0px",
          threshold: 0,
        }
      );

      observer.observe(calEl);
      observer.observe(waEl);
    };

    connect();
    mq.addEventListener?.("change", connect);

    return () => {
      mq.removeEventListener?.("change", connect);
      disconnect();
    };
  }, []);

  const calActive = activeCard === "cal";
  const waActive = activeCard === "wa";

  return (
    <div className="grid divide-y divide-line-paper border-t border-line-paper bg-paper-soft lg:col-span-5 lg:border-t-0 lg:border-l">
      <a
        ref={calRef}
        href={SITE.calendarUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`group flex flex-col justify-between p-7 transition-colors duration-300 sm:p-10 lg:hover:bg-red-ink lg:hover:text-paper ${
          calActive ? "bg-red-ink text-paper" : ""
        }`}
      >
        <div className="flex items-center justify-between">
          <span
            className={`font-condensed text-[0.76rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 lg:group-hover:text-on-red-muted ${
              calActive ? "text-on-red-muted" : "text-red-ink"
            }`}
          >
            {copy.contact.calEyebrow}
          </span>
          <Calendar
            size={22}
            weight="Filled"
            className={`transition-colors duration-300 lg:group-hover:text-paper ${
              calActive ? "text-paper" : "text-red-ink"
            }`}
          />
        </div>
        <div className="mt-8">
          <h3
            className={`font-display text-3xl leading-tight transition-colors duration-300 lg:group-hover:text-paper ${
              calActive ? "text-paper" : "text-ink"
            }`}
          >
            {copy.contact.calTitle}
          </h3>
          <p
            className={`mt-2 text-sm transition-colors duration-300 lg:group-hover:text-on-red-muted ${
              calActive ? "text-on-red-muted" : "text-ink-muted"
            }`}
          >
            {copy.contact.calDesc}
          </p>
          <span
            className={`mt-5 inline-flex items-center gap-1.5 font-condensed text-[0.8rem] font-semibold uppercase tracking-[0.12em] transition-colors duration-300 lg:group-hover:text-paper ${
              calActive ? "text-paper" : "text-red-ink"
            }`}
          >
            <span>{copy.contact.calCta}</span>
            <ArrowUpRight
              className={`h-4 w-4 transition-transform duration-300 lg:group-hover:translate-x-0.5 lg:group-hover:-translate-y-0.5 ${
                calActive ? "translate-x-0.5 -translate-y-0.5" : ""
              }`}
            />
          </span>
        </div>
      </a>

      <a
        ref={waRef}
        href={buildWhatsAppUrl(copy.whatsappFloat.defaultMsg)}
        target="_blank"
        rel="noopener noreferrer"
        className={`group flex flex-col justify-between p-7 transition-all duration-300 sm:p-10 lg:hover:bg-[#25D366] lg:hover:text-[#062412] lg:hover:shadow-[inset_0_0_40px_rgba(255,255,255,0.12)] ${
          waActive
            ? "bg-[#25D366] text-[#062412] shadow-[inset_0_0_40px_rgba(255,255,255,0.12)]"
            : ""
        }`}
      >
        <div className="flex items-center justify-between">
          <span
            className={`font-condensed text-[0.76rem] font-bold uppercase tracking-[0.14em] transition-colors duration-300 lg:group-hover:text-[#062412] ${
              waActive ? "text-[#062412]" : "text-[#0E6E36]"
            }`}
          >
            {copy.contact.waEyebrow}
          </span>
          <span
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 lg:group-hover:scale-110 lg:group-hover:bg-[#062412] lg:group-hover:text-[#25D366] ${
              waActive
                ? "scale-110 bg-[#062412] text-[#25D366] shadow-[0_0_20px_rgba(6,36,18,0.35)]"
                : "bg-[#25D366] text-[#062412] shadow-[0_0_20px_rgba(37,211,102,0.65)]"
            }`}
          >
            <WhatsAppIcon className="h-5 w-5" />
          </span>
        </div>
        <div className="mt-8">
          <h3
            className={`font-display text-3xl leading-tight transition-colors duration-300 lg:group-hover:text-[#062412] ${
              waActive ? "text-[#062412]" : "text-ink"
            }`}
          >
            {copy.contact.waTitle}
          </h3>
          <p
            className={`mt-2 text-sm transition-colors duration-300 lg:group-hover:text-[#062412]/90 ${
              waActive ? "text-[#062412]/90" : "text-ink-muted"
            }`}
          >
            {copy.contact.waDesc}
          </p>
          <span
            className={`mt-5 inline-flex items-center gap-1.5 font-condensed text-[0.8rem] font-bold uppercase tracking-[0.12em] transition-colors duration-300 lg:group-hover:text-[#062412] ${
              waActive ? "text-[#062412]" : "text-[#0E6E36]"
            }`}
          >
            <span>{copy.contact.waCta}</span>
            <ArrowUpRight
              className={`h-4 w-4 transition-transform duration-300 lg:group-hover:translate-x-0.5 lg:group-hover:-translate-y-0.5 ${
                waActive ? "translate-x-0.5 -translate-y-0.5" : ""
              }`}
            />
          </span>
        </div>
      </a>
    </div>
  );
}
