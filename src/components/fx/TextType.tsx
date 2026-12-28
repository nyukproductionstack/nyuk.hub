"use client";

import { useEffect, useMemo, useState } from "react";

interface TextTypeProps {
  text: readonly string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  cursorCharacter?: string;
  className?: string;
  cursorClassName?: string;
  prefix?: string;
}

function splitGraphemes(value: string): string[] {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const seg = new Intl.Segmenter(undefined, { granularity: "grapheme" });
    return Array.from(seg.segment(value), (p) => p.segment);
  }
  return Array.from(value);
}

/**
 * Efecto máquina de escribir con cursor parpadeante y soporte Unicode / reduced-motion.
 */
export function TextType({
  text,
  typingSpeed = 68,
  deletingSpeed = 40,
  pauseDuration = 1600,
  cursorCharacter = "_",
  className = "",
  cursorClassName = "text-[#ff2e3a]",
  prefix = "",
}: TextTypeProps) {
  const joined = text.join("\u0000");
  const phrases = useMemo(() => joined.split("\u0000").filter(Boolean), [joined]);

  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const safeIndex = phrases.length > 0 ? phraseIdx % phrases.length : 0;
  const currentChars = useMemo(
    () => splitGraphemes(phrases[safeIndex] ?? ""),
    [phrases, safeIndex]
  );

  useEffect(() => {
    if (phrases.length === 0) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let timer: ReturnType<typeof setTimeout>;
    if (!isDeleting && charCount < currentChars.length) {
      timer = setTimeout(() => setCharCount((c) => c + 1), typingSpeed);
    } else if (!isDeleting && charCount === currentChars.length) {
      timer = setTimeout(() => setIsDeleting(true), pauseDuration);
    } else if (isDeleting && charCount > 0) {
      timer = setTimeout(() => setCharCount((c) => c - 1), deletingSpeed);
    } else {
      timer = setTimeout(() => {
        setIsDeleting(false);
        setPhraseIdx((i) => (i + 1) % phrases.length);
      }, 220);
    }

    return () => clearTimeout(timer);
  }, [
    charCount,
    currentChars.length,
    deletingSpeed,
    isDeleting,
    pauseDuration,
    phrases.length,
    typingSpeed,
  ]);

  const visible =
    charCount === 0 && !isDeleting
      ? ""
      : currentChars.slice(0, charCount).join("");

  return (
    <span className={`inline-flex items-baseline ${className}`}>
      <span className="sr-only">{prefix + phrases.join(" / ")}</span>
      <span aria-hidden="true">
        {prefix}
        <span>{visible}</span>
        <span
          className={`ml-0.5 inline-block animate-pulse font-mono motion-reduce:hidden ${cursorClassName}`}
        >
          {cursorCharacter}
        </span>
      </span>
    </span>
  );
}
