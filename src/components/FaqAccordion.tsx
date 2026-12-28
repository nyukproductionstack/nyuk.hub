"use client";

import { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Plus } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { getLocalizedContent } from "@/data/siteCopy";
import { EDITORIAL_EASE } from "./motion/MotionPrimitives";

export function FaqAccordion() {
  const { locale } = useLanguage();
  const faqs = getLocalizedContent(locale).faqs;
  const [openId, setOpenId] = useState<string>(faqs[0].id);

  return (
    <div className="divide-y divide-line-red border-y border-line-red">
      {faqs.map((item, idx) => {
        const isOpen = openId === item.id;
        const triggerId = `faq-trigger-${item.id}`;
        const panelId = `faq-panel-${item.id}`;
        return (
          <div key={item.id}>
            <button
              id={triggerId}
              type="button"
              onClick={() => setOpenId(isOpen ? "" : item.id)}
              aria-expanded={isOpen}
              aria-controls={isOpen ? panelId : undefined}
              className="group flex w-full items-center justify-between gap-6 py-6 text-left transition-opacity hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-on-red"
            >
              <div className="flex items-baseline gap-5">
                <span className="font-mono text-xs text-on-red-muted tabular-nums">
                  0{idx + 1}
                </span>
                <span className="font-display text-2xl leading-snug text-on-red sm:text-[1.9rem]">
                  {item.question}
                </span>
              </div>
              <m.span
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  isOpen
                    ? "border-on-red bg-on-red text-red-ink"
                    : "border-line-red-strong text-on-red group-hover:border-on-red"
                }`}
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              </m.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <m.div
                  key={panelId}
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 pl-9 pr-12 text-sm leading-relaxed text-on-red-muted sm:text-[0.96rem]">
                    {item.answer}
                  </p>
                </m.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
