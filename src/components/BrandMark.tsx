import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";

export function BrandMark({
  className = "",
  size = 42,
}: {
  tone?: "on-red" | "on-paper";
  className?: string;
  size?: number;
}) {
  return (
    <Link
      href="/"
      className={`group inline-flex shrink-0 items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-xl ${className}`}
      aria-label={`${SITE.name} — Inicio`}
    >
      <Image
        src="/images/nyuk-hub-logo.png"
        alt={SITE.name}
        width={size}
        height={size}
        preload
        className="rounded-xl ring-1 ring-white/12 transition-transform duration-300 group-hover:scale-105"
      />
    </Link>
  );
}
