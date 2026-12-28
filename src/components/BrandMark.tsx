import Link from "next/link";
import { SITE } from "@/lib/site";

export function BrandMark({
  tone = "on-red",
  className = "",
}: {
  tone?: "on-red" | "on-paper";
  className?: string;
}) {
  const textColor = tone === "on-red" ? "text-on-red" : "text-ink";
  const boxBorder =
    tone === "on-red" ? "border-on-red/50" : "border-red-ink/30";
  const dotBg = tone === "on-red" ? "bg-on-red" : "bg-red-ink";

  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2.5 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-on-red ${className}`}
      aria-label={`${SITE.name} — Inicio`}
    >
      <span
        className={`flex h-7 w-7 items-center justify-center border ${boxBorder} font-mono text-xs font-medium tracking-tighter ${textColor} transition-transform duration-300 group-hover:scale-105`}
      >
        n.
      </span>
      <span
        className={`text-[1.125rem] font-semibold tracking-[-0.03em] ${textColor}`}
      >
        nyuk<span className={`mx-[1px] inline-block h-1.5 w-1.5 rounded-full ${dotBg}`} />hub
      </span>
    </Link>
  );
}
