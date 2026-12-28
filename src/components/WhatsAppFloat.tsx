import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/site";

export function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar a nyuk.hub por WhatsApp"
      className="group fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-ink/10 bg-paper px-4 py-3 text-sm font-semibold text-red-ink shadow-[0_14px_34px_-12px_rgba(38,4,5,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-paper-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-paper sm:right-7 sm:bottom-7"
    >
      <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-ink/40 motion-reduce:animate-none" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-ink" />
      </span>
      <MessageCircle className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
