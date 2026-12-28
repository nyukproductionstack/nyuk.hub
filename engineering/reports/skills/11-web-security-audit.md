# Skill 11 — `web-security-audit`

- **Estado**: `COMPLETED`
- **Fuente de instrucciones**: Prompt Maestro v2 + `OWASP/CheatSheetSeries` + `nyuk-hub-web/estandares/02-seguridad.md`.
- **Fecha**: 2026-12-28

## Hallazgos y cambios

| ID | Gravedad | Hallazgo | Resolución |
| --- | --- | --- | --- |
| SEC-01 | Alta | Ausencia de cabeceras de seguridad HTTP en `next.config.ts`. | Añadidas `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `X-DNS-Prefetch-Control: off` y `Strict-Transport-Security` (en producción). |
| SEC-02 | Baja | Cabecera `X-Powered-By: Next.js` expuesta por defecto. | `poweredByHeader: false` en `next.config.ts`. |
| SEC-03 | Info | `script-src` usa `'unsafe-inline'` porque el sitio es 100% estático (SSG) y Next.js inyecta scripts inline de hidratación sin nonce por petición. | Riesgo documentado; si se añaden rutas dinámicas/auth en el futuro, migrar a CSP con nonce vía middleware (`proxy.ts`). |
| SEC-04 | Info | Validación de `target="_blank"`: todos los enlaces externos incluyen `rel="noopener noreferrer"`. | Verificado por script (`0` faltantes). |
| SEC-05 | Info | Escaneo de secretos en `src/`, `.env.example` y `README.md`: `0` coincidencias. `npm audit`: `0` vulnerabilidades. | Confirmado. |
| SEC-06 | Info | Autenticación, CSRF, sesiones, SQLi y CORS no aplican (sitio estático público sin login, BD ni `/api/*`). | Confirmado. |

## Archivos modificados

- `next.config.ts`

## Pruebas ejecutadas

- Script de verificación `rel="noopener noreferrer"`: `0` faltantes.
- `npm audit --audit-level=low`: `found 0 vulnerabilities`.
- `npm run lint` / `npx tsc --noEmit` / `npm run build`: OK (`9/9` rutas estáticas, 350ms).

## Pendientes

Verificar las cabeceras HTTP reales sobre el servidor `next start` actualizado en Skill 20 (`production-readiness`).
