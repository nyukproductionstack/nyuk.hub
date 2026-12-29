import type { Metadata } from "next";
import { LegalPageShell } from "@/components/LegalPageShell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: `Información sobre el tratamiento de datos en ${SITE.name}.`,
  alternates: { canonical: "/privacidad" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: SITE.locale,
    title: `Política de privacidad | ${SITE.name}`,
    description: `Información sobre el tratamiento de datos en ${SITE.name}.`,
    url: `${SITE.url}/privacidad`,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${SITE.name} — Política de privacidad`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Política de privacidad | ${SITE.name}`,
    description: `Información sobre el tratamiento de datos en ${SITE.name}.`,
    images: ["/twitter-image"],
  },
};

export default function PrivacidadPage() {
  return (
    <LegalPageShell
      title="Política de privacidad"
      updatedLabel="DOCUMENTO LEGAL · ACTUALIZADO 2026"
    >
      <section>
        <h2 className="font-display text-2xl text-ink">
          1. Responsable del sitio
        </h2>
        <p className="mt-2">
          Este sitio web es operado por{" "}
          <strong className="text-ink">{SITE.name}</strong>. Para consultas
          relacionadas con tus datos personales puedes escribirnos a{" "}
          <a
            href={`mailto:${SITE.email}`}
            className="text-red-ink underline underline-offset-4"
          >
            {SITE.email}
          </a>
          .
        </p>
      </section>

      <section>
        <h2 className="font-display text-2xl text-ink">
          2. Información que recibimos
        </h2>
        <p className="mt-2">
          Al contactarnos mediante WhatsApp, correo electrónico o al agendar una
          sesión en nuestra plataforma de reservas externa, nos proporcionas
          voluntariamente tus datos de contacto y el contexto general de tu
          proyecto para poder responder a tu solicitud.
        </p>
      </section>

      <section>
        <h2 className="font-display text-2xl text-ink">
          3. Finalidad y confidencialidad
        </h2>
        <p className="mt-2">
          Utilizamos esa información únicamente para coordinar reuniones,
          elaborar propuestas técnicas y dar seguimiento comercial a tu
          consulta. No vendemos ni cedemos datos a terceros con fines
          publicitarios.
        </p>
      </section>

      <section>
        <h2 className="font-display text-2xl text-ink">
          4. Servicios externos y derechos
        </h2>
        <p className="mt-2">
          Los enlaces hacia WhatsApp y nuestra agenda de citas operan bajo sus
          propias políticas de privacidad. Puedes solicitar en cualquier momento
          el acceso, actualización o eliminación de la información que hayas
          compartido con nosotros escribiendo a {SITE.email}.
        </p>
      </section>
    </LegalPageShell>
  );
}
