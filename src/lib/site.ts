/**
 * Normaliza URLs públicas para evitar protocolos inseguros (javascript:, data:, etc.)
 * o valores inválidos que rompan metadataBase o enlaces externos.
 */
export function normalizeSafeUrl(
  rawValue: string | undefined,
  fallback: string
): string {
  const candidate = rawValue?.trim();
  if (!candidate) return fallback;

  try {
    const parsed = new URL(candidate);
    const hasValidProtocol =
      parsed.protocol === "https:" || parsed.protocol === "http:";
    const hasCredentials = Boolean(parsed.username || parsed.password);
    if (hasValidProtocol && !hasCredentials) {
      const serialized = parsed.toString();
      return parsed.search || parsed.hash
        ? serialized
        : serialized.replace(/\/$/, "");
    }
  } catch {
    // Fallback controlado si la variable de entorno contiene una URL malformada
  }

  return fallback;
}

/**
 * Conserva solo dígitos para el enlace oficial wa.me (sin '+', espacios ni guiones).
 */
export function normalizeWhatsAppNumber(
  rawValue: string | undefined,
  fallback: string
): string {
  const digits = rawValue?.replace(/\D/g, "") ?? "";
  if (digits.length >= 8 && digits.length <= 15) {
    return digits;
  }
  return fallback;
}

/**
 * Valida un ID de medición de Google Analytics 4 (ej. G-AB12CD34EF).
 * Si el formato no coincide o está vacío, devuelve undefined y no se carga ningún script.
 */
export function normalizeGaMeasurementId(
  rawValue: string | undefined
): string | undefined {
  const candidate = rawValue?.trim().toUpperCase();
  if (!candidate) return undefined;
  return /^G-[A-Z0-9]{6,12}$/.test(candidate) ? candidate : undefined;
}

/**
 * Valida un ID de contenedor de Google Tag Manager (ej. GTM-WWN7PLDZ).
 */
export function normalizeGtmId(
  rawValue: string | undefined,
  fallback?: string
): string | undefined {
  const candidate = rawValue?.trim().toUpperCase();
  if (candidate && /^GTM-[A-Z0-9]{5,12}$/.test(candidate)) {
    return candidate;
  }
  return fallback;
}

const DEFAULT_SITE_URL = "https://nyuk-hub.amplify.app";
const DEFAULT_WHATSAPP_NUMBER = "51934202560";
const DEFAULT_CALENDAR_URL = "https://cal.com/nyukhub/30min";
const DEFAULT_GTM_ID = "GTM-WWN7PLDZ";

/**
 * Configuración central de nyuk.hub.
 * Reemplaza estos valores por tus datos reales o usa variables de entorno antes de publicar.
 */
export const SITE = {
  name: "nyuk.hub",
  tagline: "Soluciones tecnológicas y desarrollo de software para empresas",
  description:
    "Agencia de ingeniería digital: diseñamos y construimos software a medida, automatización con IA, arquitectura cloud, apps móviles y estrategia tecnológica para empresas.",
  url: normalizeSafeUrl(process.env.NEXT_PUBLIC_SITE_URL, DEFAULT_SITE_URL),
  locale: "es_ES",
  edition: "EDICIÓN 2026",
  location: "LATAM · Remoto Global",
  email: "nyukhub@gmail.com",
  whatsappNumber: normalizeWhatsAppNumber(
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
    DEFAULT_WHATSAPP_NUMBER
  ),
  calendarUrl: normalizeSafeUrl(
    process.env.NEXT_PUBLIC_CALENDAR_URL,
    DEFAULT_CALENDAR_URL
  ),
  gaMeasurementId: normalizeGaMeasurementId(
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
  ),
  gtmId: normalizeGtmId(process.env.NEXT_PUBLIC_GTM_ID, DEFAULT_GTM_ID),
  gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim() || undefined,
  bingVerification:
    process.env.NEXT_PUBLIC_BING_VERIFICATION?.trim() || undefined,
  social: {
    linkedin: "https://linkedin.com/company/nyukhub",
    github: "https://github.com/nyukproductionstack",
    instagram: "https://instagram.com/nyukhub",
  },
} as const;

export function buildWhatsAppUrl(
  message?: string,
  phoneNumber: string = SITE.whatsappNumber
): string {
  const defaultMsg =
    "Hola equipo de nyuk.hub, me gustaría conversar sobre una solución tecnológica para mi empresa.";
  const safePhone = normalizeWhatsAppNumber(
    phoneNumber,
    DEFAULT_WHATSAPP_NUMBER
  );
  const rawText = message?.trim() || defaultMsg;
  const safeText = Array.from(rawText).slice(0, 600).join("");
  const text = encodeURIComponent(safeText);
  return `https://wa.me/${safePhone}?text=${text}`;
}
