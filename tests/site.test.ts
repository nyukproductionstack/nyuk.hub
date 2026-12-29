import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  SITE,
  normalizeSafeUrl,
  normalizeWhatsAppNumber,
  normalizeGaMeasurementId,
  normalizeGtmId,
  buildWhatsAppUrl,
} from "../src/lib/site.ts";
import { serializeJsonLd } from "../src/lib/jsonld.ts";
import {
  SERVICES,
  CASE_BLUEPRINTS,
  PROCESS_STAGES,
  FAQS,
} from "../src/data/content.ts";
import robots from "../src/app/robots.ts";
import sitemap from "../src/app/sitemap.ts";
import manifest from "../src/app/manifest.ts";

describe("normalizeSafeUrl", () => {
  const fallback = "https://nyukhub.com";

  it("acepta URLs https válidas y elimina barra final", () => {
    assert.equal(
      normalizeSafeUrl("https://ejemplo.com/agenda/", fallback),
      "https://ejemplo.com/agenda"
    );
  });

  it("conserva la barra si hay query string", () => {
    assert.equal(
      normalizeSafeUrl("https://ejemplo.com/?ref=nyuk", fallback),
      "https://ejemplo.com/?ref=nyuk"
    );
  });

  it("acepta URLs http válidas", () => {
    assert.equal(
      normalizeSafeUrl("http://localhost:3000/", fallback),
      "http://localhost:3000"
    );
  });

  it("rechaza protocolos peligrosos, relativos o credenciales embebidas", () => {
    assert.equal(normalizeSafeUrl("javascript:alert(1)", fallback), fallback);
    assert.equal(
      normalizeSafeUrl("  JavaScript:alert(1)", fallback),
      fallback
    );
    assert.equal(normalizeSafeUrl("vbscript:msgbox(1)", fallback), fallback);
    assert.equal(normalizeSafeUrl("//evil.com", fallback), fallback);
    assert.equal(
      normalizeSafeUrl("https://user:pass@ejemplo.com", fallback),
      fallback
    );
    assert.equal(
      normalizeSafeUrl("data:text/html,<script>alert(1)</script>", fallback),
      fallback
    );
    assert.equal(normalizeSafeUrl("ftp://ejemplo.com", fallback), fallback);
  });

  it("usa fallback con cadenas vacías o malformadas", () => {
    assert.equal(normalizeSafeUrl("", fallback), fallback);
    assert.equal(normalizeSafeUrl("no-es-una-url", fallback), fallback);
    assert.equal(normalizeSafeUrl(undefined, fallback), fallback);
  });
});

describe("normalizeWhatsAppNumber", () => {
  const fallback = "573000000000";

  it("limpia +, espacios y guiones y respeta límites 8–15 dígitos", () => {
    assert.equal(
      normalizeWhatsAppNumber("+57 300-123 4567", fallback),
      "573001234567"
    );
    assert.equal(normalizeWhatsAppNumber("12345678", fallback), "12345678");
    assert.equal(
      normalizeWhatsAppNumber("123456789012345", fallback),
      "123456789012345"
    );
  });

  it("rechaza números fuera de rango (7 o 16 dígitos) o sin dígitos", () => {
    assert.equal(normalizeWhatsAppNumber("1234567", fallback), fallback);
    assert.equal(
      normalizeWhatsAppNumber("1234567890123456", fallback),
      fallback
    );
    assert.equal(normalizeWhatsAppNumber("sin-numero", fallback), fallback);
  });
});

describe("buildWhatsAppUrl", () => {
  it("construye enlace wa.me codificado correctamente y usa default si se omite", () => {
    const url = buildWhatsAppUrl("Hola nyuk.hub & equipo", "+57 300 111 2233");
    assert.equal(
      url,
      "https://wa.me/573001112233?text=Hola%20nyuk.hub%20%26%20equipo"
    );
    const defaultUrl = buildWhatsAppUrl("   ", "bad");
    assert.match(defaultUrl, /^https:\/\/wa\.me\/51934202560\?text=.+/);
  });

  it("recorta mensajes excesivos a 600 puntos de código sin romper emojis (surrogate pairs)", () => {
    const emojiEdge = "a".repeat(599) + "🚀" + "b".repeat(50);
    const url = buildWhatsAppUrl(emojiEdge, "573001112233");
    const parsed = new URL(url);
    const decoded = parsed.searchParams.get("text") ?? "";
    assert.equal(Array.from(decoded).length, 600);
    assert.equal(decoded.endsWith("🚀"), true);
  });
});

describe("serializeJsonLd", () => {
  it("escapa '<', '>', U+2028 y U+2029 para prevenir ruptura de etiqueta script", () => {
    const output = serializeJsonLd({
      name: "Prueba </script><script>alert(1)</script>\u2028\u2029",
    });
    assert.equal(output.includes("<"), false);
    assert.equal(output.includes(">"), false);
    assert.equal(output.includes("\u2028"), false);
    assert.equal(output.includes("\u2029"), false);
    assert.equal(output.includes("\\u003c/script\\u003e"), true);
  });
});

describe("Integridad de datos editoriales (content.ts)", () => {
  it("mantiene servicios con IDs únicos, entregables, stack y prompt", () => {
    assert.ok(SERVICES.length >= 1);
    assert.equal(new Set(SERVICES.map((s) => s.id)).size, SERVICES.length);
    for (const service of SERVICES) {
      assert.ok(service.deliverables.length >= 3);
      assert.ok(service.stack.length >= 3);
      assert.ok(service.whatsappPrompt.length > 10);
    }
  });

  it("mantiene blueprints, fases y FAQs consistentes con IDs únicos", () => {
    assert.ok(CASE_BLUEPRINTS.length >= 1);
    assert.equal(
      new Set(CASE_BLUEPRINTS.map((c) => c.id)).size,
      CASE_BLUEPRINTS.length
    );
    for (const bp of CASE_BLUEPRINTS) {
      assert.ok(bp.impact.length >= 2);
      assert.ok(bp.stack.length >= 2);
    }
    assert.ok(PROCESS_STAGES.length >= 3);
    assert.ok(FAQS.length >= 4);
    assert.equal(new Set(FAQS.map((f) => f.id)).size, FAQS.length);
  });
});

describe("normalizeGaMeasurementId", () => {
  it("acepta IDs válidos de GA4 en mayúsculas o minúsculas", () => {
    assert.equal(normalizeGaMeasurementId("G-AB12CD34EF"), "G-AB12CD34EF");
    assert.equal(normalizeGaMeasurementId(" g-abc12345 "), "G-ABC12345");
  });

  it("rechaza IDs vacíos, inválidos o intentos de inyección", () => {
    assert.equal(normalizeGaMeasurementId(undefined), undefined);
    assert.equal(normalizeGaMeasurementId(""), undefined);
    assert.equal(normalizeGaMeasurementId("UA-12345-1"), undefined);
    assert.equal(normalizeGaMeasurementId("G-123';alert(1)//"), undefined);
  });
});

describe("normalizeGtmId", () => {
  it("acepta IDs GTM válidos y usa fallback si es inválido o vacío", () => {
    assert.equal(normalizeGtmId("gtm-wwn7pldz"), "GTM-WWN7PLDZ");
    assert.equal(normalizeGtmId("", "GTM-WWN7PLDZ"), "GTM-WWN7PLDZ");
    assert.equal(normalizeGtmId("INVALID", "GTM-WWN7PLDZ"), "GTM-WWN7PLDZ");
    assert.equal(normalizeGtmId("GTM-12';alert(1)", undefined), undefined);
  });
});

describe("Rutas SEO y AI (robots.ts, sitemap.ts y manifest.ts)", () => {
  it("robots permite rastreo general, crawlers IA y declara sitemap absoluto en SITE.url", () => {
    const config = robots();
    assert.equal(config.sitemap, `${SITE.url}/sitemap.xml`);
    assert.equal(config.host, SITE.url);
    assert.ok(Array.isArray(config.rules));
    assert.deepEqual(config.rules[0], {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    });
    const aiAgents = config.rules[1].userAgent as string[];
    for (const bot of ["GPTBot", "ClaudeBot", "PerplexityBot", "Google-Extended"]) {
      assert.ok(aiAgents.includes(bot));
    }
  });

  it("manifest expone metadatos mínimos válidos", () => {
    const m = manifest();
    assert.equal(m.short_name, SITE.name);
    assert.equal(m.start_url, "/");
    assert.ok(Array.isArray(m.icons) && m.icons.length >= 1);
  });

  it("sitemap incluye raíz y 3 subrutas únicas con metadatos válidos", () => {
    const entries = sitemap();
    const urls = entries.map((e) => e.url);
    assert.equal(urls.length, 4);
    assert.equal(new Set(urls).size, 4);
    assert.ok(urls.includes(SITE.url));
    assert.ok(urls.includes(`${SITE.url}/servicios`));
    assert.ok(urls.includes(`${SITE.url}/privacidad`));
    assert.ok(urls.includes(`${SITE.url}/terminos`));
    for (const entry of entries) {
      assert.ok(entry.lastModified instanceof Date);
      assert.ok(typeof entry.priority === "number" && entry.priority > 0 && entry.priority <= 1);
      assert.ok(Boolean(entry.changeFrequency));
    }
  });
});
