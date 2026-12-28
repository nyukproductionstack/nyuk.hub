import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface LegalPageShellProps {
  title: string;
  updatedLabel: string;
  children: React.ReactNode;
}

export function LegalPageShell({
  title,
  updatedLabel,
  children,
}: LegalPageShellProps) {
  return (
    <div className="mx-auto max-w-4xl px-5 pt-10 pb-24 sm:px-8 lg:pt-14">
      <Link
        href="/"
        className="inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-on-red-muted transition-colors hover:text-on-red"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Volver al inicio</span>
      </Link>

      <article className="editorial-sheet mt-8 border border-paper/40 p-7 sm:p-12">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-red-ink">
          {updatedLabel}
        </p>
        <h1 className="font-display mt-3 text-4xl leading-tight text-ink sm:text-5xl">
          {title}
        </h1>
        <div className="mt-8 space-y-6 border-t border-line-paper pt-8 text-sm leading-relaxed text-ink-muted">
          {children}
        </div>
      </article>
    </div>
  );
}
