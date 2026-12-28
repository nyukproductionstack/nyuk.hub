# Skill 15 — `seo-technical-audit`

- **Estado**: `COMPLETED`
- **Fuente de instrucciones**: Prompt Maestro v2 + `OWASP/CheatSheetSeries` (escapado seguro JSON-LD).
- **Fecha**: 2026-12-28

## Hallazgos y cambios

| ID | Gravedad | Hallazgo | Resolución |
| --- | --- | --- | --- |
| SEO-01 | Media | Sin datos estructurados JSON-LD en páginas públicas. | Creado `src/lib/jsonld.ts` (`serializeJsonLd` con escape de `<`) y añadido JSON-LD `Organization` + `WebSite` + `OfferCatalog` + `FAQPage` en `/` y `ItemList`/`Service` en `/servicios`. |
| SEO-02 | Media | Faltaban URLs `canonical` explícitas en `/` y `/servicios` (las legales ya se añadieron en Skill 02). | Añadido `alternates: { canonical }` en ambas rutas. |
| SEO-03 | Baja | `twitter.images` no estaba declarada explícitamente en `layout.tsx`. | Añadida `images: ["/images/editorial-hero.jpg"]`. |
| SEO-04 | Info | `robots.ts`, `sitemap.ts` e `icon.svg` ya presentes y prerenderizados en build. | Verificados en salida de `next build`. |

## Archivos modificados / creados

- `src/lib/jsonld.ts` (creado)
- `src/app/layout.tsx` (actualizado)
- `src/app/page.tsx` (actualizado)
- `src/app/servicios/page.tsx` (actualizado)

## Pruebas ejecutadas

- `npm run lint` / `npx tsc --noEmit` / `npm run build`: OK (`9/9` rutas estáticas, 377ms).
