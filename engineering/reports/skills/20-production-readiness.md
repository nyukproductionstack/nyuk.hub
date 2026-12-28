# Skill 20 — `production-readiness`

- **Estado**: `COMPLETED`
- **Fuente de instrucciones**: Prompt Maestro v2 + `nyuk-hub-web/checklists/lanzamiento.md` + `checklists/pull-request.md`.
- **Fecha**: 2026-12-28

## Checklist de lanzamiento (con evidencia real)

- [x] **Seguridad y cabeceras HTTP verificadas en vivo (`next start -p 3012`)**:
  - `Content-Security-Policy`: presente (`default-src 'self'`, `frame-ancestors 'none'`, `object-src 'none'`). Nota: `script-src 'self' 'unsafe-inline'` es un trade-off aceptado para SSG estático; `upgrade-insecure-requests` aplica en producción sobre HTTPS.
  - `Strict-Transport-Security`: `max-age=63072000; includeSubDomains; preload`.
  - `X-Content-Type-Options`: `nosniff`.
  - `X-Frame-Options`: `DENY`.
  - `Referrer-Policy`: `strict-origin-when-cross-origin`.
  - `Permissions-Policy`: `camera=(), microphone=(), geolocation=(), payment=(), usb=()`.
  - `X-DNS-Prefetch-Control`: `off`.
  - `X-Powered-By`: ausente (`poweredByHeader: false`).
  - `npm audit --audit-level=low`: `0` vulnerabilidades.
- [x] **Rutas públicas y 404 verificadas en vivo**:
  - `/` (`200`), `/servicios` (`200`), `/privacidad` (`200`), `/terminos` (`200`), `/robots.txt` (`200`), `/sitemap.xml` (`200`), `/icon.svg` (`200`), `/ruta-inexistente` (`404`).
- [x] **SEO y accesibilidad en HTML servido**:
  - `HOME_HAS_JSONLD=True`, `SVC_HAS_JSONLD=True`, `HOME_HAS_CANONICAL=True`, `HOME_HAS_SKIP_LINK=True`.
- [x] **Calidad de código y pruebas**:
  - `npm test`: `12/12` pasando (`node:test`, `94ms`).
  - `npm run lint`: `0` errores / `0` advertencias.
  - `npm run typecheck`: `0` errores.
  - `npm run build`: `9/9` rutas estáticas prerenderizadas (`438ms`).
- [x] **Documentación**: `README.md`, `DESIGN.md`, `.env.example`, `.editorconfig`, `.github/workflows/ci.yml` y los 20 informes en `engineering/reports/skills/`.
- [ ] **Pendientes humanos antes del lanzamiento público**:
  - Sustituir datos de ejemplo en `src/lib/site.ts` / variables de entorno Vercel (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_CALENDAR_URL`, `email` y redes).
  - Revisar textos legales (`/privacidad`, `/terminos`) con asesoría legal según jurisdicción (y cookies si se añade analítica).
  - Fijar `actions/checkout` y `actions/setup-node` a SHAs de commit inmutables en `.github/workflows/ci.yml` al hacer push a GitHub.
  - Ejecutar Lighthouse / PageSpeed Insights tras desplegar en Vercel.
  - No aplica backup/restauración de BD (proyecto sin base de datos).

## Proceso temporal detenido

El servidor temporal `next start -p 3012` fue detenido en el bloque `finally` inmediatamente después de verificar las respuestas HTTP y cabeceras.
