import type { Metadata } from "next";
import { LegalPageShell } from "@/components/LegalPageShell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description: `Condiciones de uso del sitio web de ${SITE.name}.`,
  alternates: { canonical: "/terminos" },
};

export default function TerminosPage() {
  return (
    <LegalPageShell
      title="Términos y condiciones"
      updatedLabel="DOCUMENTO LEGAL · ACTUALIZADO 2026"
    >
      <section>
        <h2 className="font-display text-2xl text-ink">
          1. Alcance informativo
        </h2>
        <p className="mt-2">
          El contenido publicado en este sitio describe de forma general las
          capacidades, metodologías y modelos de implementación ofrecidos por{" "}
          <strong className="text-ink">{SITE.name}</strong>. Toda contratación
          se formaliza mediante propuesta y contrato específico con alcance,
          plazos y entregables acordados por escrito.
        </p>
      </section>

      <section>
        <h2 className="font-display text-2xl text-ink">
          2. Propiedad intelectual
        </h2>
        <p className="mt-2">
          Los textos, identidad visual, maquetación y recursos gráficos de este
          sitio pertenecen a {SITE.name}. En los proyectos contratados, la
          propiedad del código y diseños desarrollados a medida se transfiere al
          cliente conforme a lo estipulado en su acuerdo comercial.
        </p>
      </section>

      <section>
        <h2 className="font-display text-2xl text-ink">
          3. Casos representativos
        </h2>
        <p className="mt-2">
          Los blueprints mostrados en la sección de casos ilustran
          arquitecturas de referencia para distintos sectores y sirven como
          punto de partida para diseñar la solución particular de cada empresa.
        </p>
      </section>

      <section>
        <h2 className="font-display text-2xl text-ink">4. Contacto</h2>
        <p className="mt-2">
          Para cualquier aclaración sobre estos términos, escríbenos a{" "}
          <a
            href={`mailto:${SITE.email}`}
            className="text-red-ink underline underline-offset-4"
          >
            {SITE.email}
          </a>
          .
        </p>
      </section>
    </LegalPageShell>
  );
}
