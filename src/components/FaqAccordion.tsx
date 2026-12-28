"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { FAQS } from "@/data/content";

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  return (
    <div className="divide-y divide-line-red border-y border-line-red">
      {FAQS.map((item, idx) => {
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
              className="flex w-full items-center justify-between gap-6 py-6 text-left transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-on-red"
            >
              <div className="flex items-baseline gap-5">
                <span className="font-mono text-xs text-on-red-muted">
                  0{idx + 1}
                </span>
                <span className="font-display text-2xl leading-snug text-on-red sm:text-[1.9rem]">
                  {item.question}
                </span>
              </div>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line-red-strong text-on-red">
                {isOpen ? (
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </span>
            </button>
            {isOpen ? (
              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                className="animate-panel pb-6 pl-9 pr-12 text-sm leading-relaxed text-on-red-muted sm:text-[0.96rem]"
              >
                {item.answer}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
