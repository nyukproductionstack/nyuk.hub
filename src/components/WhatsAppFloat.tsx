"use client";

import { buildWhatsAppUrl } from "@/lib/site";
import { useLanguage } from "@/lib/i18n";
import { HOME_COPY } from "@/data/siteCopy";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function WhatsAppFloat() {
  const { locale } = useLanguage();
  const copy = HOME_COPY[locale].whatsappFloat;

  return (
    <a
      href={buildWhatsAppUrl(copy.defaultMsg)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={copy.ariaLabel}
      className="group fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#5ef295]/40 bg-[#25D366] px-4 py-3 text-sm font-bold text-[#062412] shadow-[0_0_24px_rgba(37,211,102,0.55),0_14px_34px_-12px_rgba(0,0,0,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1ebe5d] hover:shadow-[0_0_34px_rgba(37,211,102,0.8),0_16px_38px_-12px_rgba(0,0,0,0.7)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5ef295] sm:right-7 sm:bottom-7"
    >
      <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/80 motion-reduce:animate-none" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white" />
      </span>
      <WhatsAppIcon className="h-5 w-5 transition-transform duration-200 group-hover:scale-110" />
      <span className="hidden sm:inline">{copy.label}</span>
    </a>
  );
}
