"use client";

import { useState, useRef, useEffect } from "react";
import { Check, Copy, AlertCircle } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { HOME_COPY } from "@/data/siteCopy";

type CopyStatus = "idle" | "copied" | "error";

export function CopyEmailButton({ email }: { email: string }) {
  const { locale } = useLanguage();
  const copy = HOME_COPY[locale].contact;

  const [status, setStatus] = useState<CopyStatus>("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const scheduleCopiedReset = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      if (mountedRef.current) setStatus("idle");
    }, 2600);
  };

  const handleCopy = async () => {
    if (timerRef.current) clearTimeout(timerRef.current);

    if (typeof navigator === "undefined" || !navigator.clipboard?.writeText) {
      setStatus("error");
      return;
    }

    try {
      await navigator.clipboard.writeText(email);
      if (!mountedRef.current) return;
      setStatus("copied");
      scheduleCopiedReset();
    } catch {
      if (!mountedRef.current) return;
      setStatus("error");
    }
  };

  return (
    <div className="inline-flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copy.copyAria(email)}
        className="inline-flex min-h-9 items-center gap-2 border-b border-ink/30 pb-1 font-mono text-xs text-ink transition-colors hover:border-red-ink hover:text-red-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-red-ink"
      >
        <span>{email}</span>
        {status === "copied" ? (
          <Check className="h-3.5 w-3.5 text-red-ink" aria-hidden="true" />
        ) : status === "error" ? (
          <AlertCircle className="h-3.5 w-3.5 text-red-ink" aria-hidden="true" />
        ) : (
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>

      <span
        role="status"
        aria-live="polite"
        className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-red-ink"
      >
        {status === "copied"
          ? copy.copied
          : status === "error"
            ? copy.copyError
            : ""}
      </span>

      {status === "error" ? (
        <a
          href={`mailto:${email}`}
          className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-ink underline underline-offset-4 hover:text-red-ink"
        >
          {copy.openMail}
        </a>
      ) : null}
    </div>
  );
}
