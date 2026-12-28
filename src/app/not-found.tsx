import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-start justify-center px-5 py-24 sm:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-on-red-muted">
        ERROR 404 · PÁGINA NO ENCONTRADA
      </p>
      <h1 className="font-display mt-4 text-6xl leading-[0.95] text-on-red sm:text-8xl">
        Esta página no está en esta <em className="italic">edición</em>.
      </h1>
      <p className="mt-6 max-w-md text-base text-on-red-muted">
        Es posible que el enlace haya cambiado o que la dirección no exista.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 text-sm font-semibold text-red-ink transition-transform hover:-translate-y-0.5"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Volver a nyuk.hub</span>
      </Link>
    </section>
  );
}
