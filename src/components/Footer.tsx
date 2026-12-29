"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar, Mail } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { SITE, buildWhatsAppUrl } from "@/lib/site";
import { useLanguage } from "@/lib/i18n";
import { HOME_COPY, getLocalizedContent } from "@/data/siteCopy";

export function Footer() {
  const { locale } = useLanguage();
  const copy = HOME_COPY[locale].footer;
  const services = getLocalizedContent(locale).services;
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-line-red/60 bg-gradient-to-b from-[#160305] via-[#2b0507] to-[#080203] text-on-red">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-10 sm:px-8 lg:px-10 lg:pt-24">
        <div className="grid gap-12 border-b border-line-red pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <Image
                src="/images/nyuk-hub-logo.png"
                alt={SITE.name}
                width={44}
                height={44}
                className="rounded-xl ring-1 ring-white/15"
              />
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-on-red-muted">
                {copy.editionLocation}
              </p>
            </div>
            <p className="font-display mt-5 text-4xl leading-[1.05] text-on-red sm:text-5xl">
              {copy.taglineStart}{" "}
              <em className="italic">{copy.taglineAccent}</em>{" "}
              {copy.taglineEnd}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={SITE.calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-paper px-5 py-2.5 text-xs font-semibold text-red-ink transition-transform hover:-translate-y-0.5"
              >
                <Calendar className="h-3.5 w-3.5" />
                <span>{copy.bookBtn}</span>
              </a>
              <a
                href={buildWhatsAppUrl(HOME_COPY[locale].whatsappFloat.defaultMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-bold text-[#062412] shadow-[0_0_20px_rgba(37,211,102,0.5)] transition-all hover:-translate-y-0.5 hover:bg-[#1ebe5d] hover:shadow-[0_0_28px_rgba(37,211,102,0.75)]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-on-red-muted">
                {copy.servicesHeading}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {services.map((service) => (
                  <li key={service.id}>
                    <Link
                      href={`/servicios#${service.id}`}
                      className="text-on-red/90 transition-colors hover:text-on-red hover:underline hover:underline-offset-4"
                    >
                      {service.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-on-red-muted">
                {copy.siteHeading}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/"
                    className="text-on-red/90 transition-colors hover:text-on-red hover:underline hover:underline-offset-4"
                  >
                    {copy.links.home}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/servicios"
                    className="text-on-red/90 transition-colors hover:text-on-red hover:underline hover:underline-offset-4"
                  >
                    {copy.links.catalog}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#casos"
                    className="text-on-red/90 transition-colors hover:text-on-red hover:underline hover:underline-offset-4"
                  >
                    {copy.links.cases}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#metodo"
                    className="text-on-red/90 transition-colors hover:text-on-red hover:underline hover:underline-offset-4"
                  >
                    {copy.links.method}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#faq"
                    className="text-on-red/90 transition-colors hover:text-on-red hover:underline hover:underline-offset-4"
                  >
                    {copy.links.faq}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-on-red-muted">
                {copy.contactHeading}
              </h2>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="inline-flex items-center gap-2 text-on-red/90 transition-colors hover:text-on-red"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0" />
                    <span>{SITE.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={SITE.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-on-red/90 transition-colors hover:text-on-red"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={SITE.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-on-red/90 transition-colors hover:text-on-red"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={SITE.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-on-red/90 transition-colors hover:text-on-red"
                  >
                    <span>Instagram</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Masthead wordmark gigante de cierre editorial (Anton OFL) */}
        <div className="border-b border-line-red pt-6 pb-8 sm:pt-8 sm:pb-12">
          <div className="font-impact select-none text-[clamp(4.2rem,17vw,13.5rem)] uppercase leading-[0.88] tracking-[-0.01em] text-on-red/95">
            nyuk<span className="font-brush text-[#ff2432]">.</span>hub
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 pt-6 pb-14 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-on-red-muted sm:flex-row sm:items-center sm:pr-44 sm:pb-2">
          <p>
            © {year} {SITE.name}. {copy.rights}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/privacidad"
              className="transition-colors hover:text-on-red"
            >
              {copy.privacy}
            </Link>
            <Link
              href="/terminos"
              className="transition-colors hover:text-on-red"
            >
              {copy.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
