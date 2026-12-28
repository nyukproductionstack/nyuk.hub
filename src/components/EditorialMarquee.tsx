"use client";

import { useLanguage } from "@/lib/i18n";
import { HOME_COPY, MARQUEE_ITEMS } from "@/data/siteCopy";

export function EditorialMarquee() {
  const { locale } = useLanguage();
  const items = MARQUEE_ITEMS[locale];

  const track = (
    <ul className="font-condensed flex shrink-0 items-center gap-8 pr-8 text-[0.82rem] font-semibold uppercase tracking-[0.14em] text-on-red">
      {items.map((item) => (
        <li
          key={item}
          className="inline-flex items-center gap-8 whitespace-nowrap"
        >
          <span>{item}</span>
          <span
            aria-hidden="true"
            className="inline-block h-1 w-1 rounded-full bg-on-red/55"
          />
        </li>
      ))}
    </ul>
  );

  return (
    <div
      aria-label={HOME_COPY[locale].marqueeLabel}
      className="group relative overflow-hidden border-y border-line-red bg-red-deep/40 py-3.5"
    >
      <div className="editorial-marquee-track flex w-max group-hover:[animation-play-state:paused]">
        {track}
        <div aria-hidden="true" className="flex shrink-0">
          {track}
        </div>
      </div>
    </div>
  );
}
