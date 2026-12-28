"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw, ArrowLeft } from "lucide-react";

export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Error de aplicación en nyuk.hub:", error.digest ?? error.message);
  }, [error]);

  return (
    <section
      role="alert"
      className="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-start justify-center px-5 py-24 sm:px-8"
    >
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-on-red-muted">
        ERROR INESPERADO{error.digest ? ` · REF ${error.digest}` : ""}
      </p>
      <h1 className="font-display mt-4 text-5xl leading-[0.98] text-on-red sm:text-7xl">
        Ocurrió un fallo <em className="italic">técnico</em> al cargar esta vista.
      </h1>
      <p className="mt-5 max-w-lg text-base leading-relaxed text-on-red-muted">
        Puedes reintentar ahora mismo o volver a la portada. Si el problema
        persiste, escríbenos por WhatsApp indicando el código de referencia.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 text-sm font-semibold text-red-ink transition-transform hover:-translate-y-0.5"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Reintentar</span>
        </button>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-line-red-strong px-6 py-3 text-sm font-medium text-on-red transition-colors hover:bg-on-red/10"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Volver al inicio</span>
        </Link>
      </div>
    </section>
  );
}
