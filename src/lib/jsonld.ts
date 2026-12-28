/**
 * Serializa datos estructurados JSON-LD escapando caracteres que podrían
 * romper la etiqueta <script type="application/ld+json"> o parsers JS (guía OWASP).
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
