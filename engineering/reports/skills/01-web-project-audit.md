# Skill 01 — `web-project-audit`

- **Estado**: `COMPLETED`
- **Fuente de instrucciones**: Definición del Prompt Maestro v2 + biblioteca `nyuk-hub-web` (no existe `SKILL.md` externo instalado para esta skill).
- **Fecha**: 2026-12-28

## Hallazgos priorizados

| ID | Gravedad | Área | Hallazgo | Skill que lo resuelve |
| --- | --- | --- | --- | --- |
| A-01 | Alta | Seguridad | `next.config.ts` no define headers de seguridad HTTP (`CSP`, `HSTS`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`). | 11 |
| A-02 | Alta | Seguridad | `src/lib/site.ts` no valida protocolo de `NEXT_PUBLIC_SITE_URL`/`NEXT_PUBLIC_CALENDAR_URL` ni normaliza `NEXT_PUBLIC_WHATSAPP_NUMBER`. | 02 / 11 |
| A-03 | Alta | Accesibilidad | Sin skip-link (`Saltar al contenido`), sin focus-trap ni restauración de foco en modal `CaseShowcase` y drawer `Navbar`, sin `aria-controls` en `FaqAccordion`, sin `aria-live` en `CopyEmailButton`. | 16 |
| A-04 | Alta | Testing | Sin suite de pruebas automatizadas (`npm test` no existe). | 17 |
| A-05 | Media | Arquitectura | Falta `src/app/error.tsx`; cabecera legal duplicada entre `/privacidad` y `/terminos`; `CopyEmailButton` silencia error cuando falla el portapapeles. | 02 / 04 |
| A-06 | Media | SEO | Sin `canonical` explícitos por ruta, sin `twitter:image`, sin JSON-LD estructurado (`Organization`, `WebSite`, `Service`, `FAQPage`). | 15 |
| A-07 | Media | Design System | Falta `DESIGN.md` documentado y tokens explícitos de movimiento/radios/elevación. | 07 |
| A-08 | Media | DevOps | Sin CI (`.github/workflows/ci.yml`) ni `.editorconfig` alineado con `nyuk-hub-web`. | 18 |
| A-09 | Baja | Motion/Scroll | `animate-ping` en `WhatsAppFloat` carece de `motion-reduce:animate-none`; falta `scroll-padding-top` global y progreso de lectura sutil con `@supports (animation-timeline: scroll())`. | 08 / 10 |
| A-10 | Baja | Anti-generic | Revisar frases de copy y dejar explícitos los placeholders en `src/lib/site.ts` (`573000000000`, `hola@nyukhub.com`, agenda y redes). | 06 |
| A-11 | Baja | Rendimiento | `public/images/editorial-hero.jpg` pesa 557,894 bytes en disco (optimizado por `next/image`, se medirá peso real en Skill 14). | 14 |

## Verificaciones ejecutadas

- `Select-String` en `src/`, `.env.example`, `README.md`: `0` `console.log`, `0` `TODO`/`FIXME`, `0` `: any`, `0` `dangerouslySetInnerHTML`, `0` secretos detectados.
- `npm audit --audit-level=low`: `found 0 vulnerabilities`.
- `npm run lint`: salida limpia (`0` errores/advertencias).
- `npx tsc --noEmit`: salida limpia (`0` errores).
- Revisión visual previa en navegador real (`1280x800`): `/` y `/servicios` HTTP 200, `0` errores de consola, `0` requests fallidos.

## Cambios aplicados

Solo auditoría documental e inventario priorizado (sin modificar código de producción).

## Pendientes

Resolver A-01 a A-11 en el orden estricto de las skills 02–20.
