import Link from "next/link";
import { ArrowUpRight, Calendar, Mail, MessageCircle } from "lucide-react";
import { SITE, buildWhatsAppUrl } from "@/lib/site";
import { SERVICES } from "@/data/content";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-line-red bg-red-deep text-on-red">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-10 sm:px-8 lg:px-10 lg:pt-24">
        <div className="grid gap-12 border-b border-line-red pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-on-red-muted">
              {SITE.edition} · {SITE.location}
            </p>
            <p className="font-display mt-5 text-4xl leading-[1.05] text-on-red sm:text-5xl">
              Tecnología con <em className="italic">claridad editorial</em> para
              empresas que deciden avanzar.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={SITE.calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-paper px-5 py-2.5 text-xs font-semibold text-red-ink transition-transform hover:-translate-y-0.5"
              >
                <Calendar className="h-3.5 w-3.5" />
                <span>Reservar agenda</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line-red-strong px-5 py-2.5 text-xs font-medium text-on-red transition-colors hover:bg-on-red/10"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-on-red-muted">
                Servicios
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {SERVICES.map((service) => (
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
                Sitio
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/"
                    className="text-on-red/90 transition-colors hover:text-on-red hover:underline hover:underline-offset-4"
                  >
                    Inicio
                  </Link>
                </li>
                <li>
                  <Link
                    href="/servicios"
                    className="text-on-red/90 transition-colors hover:text-on-red hover:underline hover:underline-offset-4"
                  >
                    Catálogo completo
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#casos"
                    className="text-on-red/90 transition-colors hover:text-on-red hover:underline hover:underline-offset-4"
                  >
                    Casos representativos
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#metodo"
                    className="text-on-red/90 transition-colors hover:text-on-red hover:underline hover:underline-offset-4"
                  >
                    Metodología
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#faq"
                    className="text-on-red/90 transition-colors hover:text-on-red hover:underline hover:underline-offset-4"
                  >
                    Preguntas frecuentes
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-on-red-muted">
                Contacto directo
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

        {/* Masthead wordmark gigante de cierre editorial */}
        <div className="border-b border-line-red pt-6 pb-8 sm:pt-8 sm:pb-12">
          <div className="font-display select-none text-[clamp(4.2rem,17vw,13.5rem)] leading-[0.9] tracking-[-0.04em] text-on-red/95">
            nyuk<span className="italic">.</span>hub
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 pt-6 pb-14 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-on-red-muted sm:flex-row sm:items-center sm:pr-44 sm:pb-2">
          <p>© {year} {SITE.name}. Todos los derechos reservados.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/privacidad"
              className="transition-colors hover:text-on-red"
            >
              Privacidad
            </Link>
            <Link
              href="/terminos"
              className="transition-colors hover:text-on-red"
            >
              Términos
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
