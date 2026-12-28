# Skill 11 — `web-security-audit` (v3.0)

- **Objetivo**: Endurecer aislamiento de origen con cabeceras `COOP` y `CORP` siguiendo OWASP Cheat Sheet Series y re-verificar dependencias.
- **Archivos revisados**: `next.config.ts`, `src/lib/site.ts`, `src/lib/jsonld.ts`, `package-lock.json`.
- **Hallazgos**: **Baja (`SEC-COOP`)** — faltaban `Cross-Origin-Opener-Policy: same-origin` y `Cross-Origin-Resource-Policy: same-origin` para aislamiento adicional contra ataques cross-origin.
- **Gravedad**: Baja.
- **Cambios realizados**: Añadidas ambas cabeceras en `securityHeaders` de `next.config.ts`.
- **Archivos modificados**: `next.config.ts`, `engineering/reports/skills/11-web-security-audit.md`, `engineering/SKILL_EXECUTION_TRACKER.md`.
- **Dependencias añadidas/eliminadas**: Ninguna.
- **Comandos ejecutados**: `npm audit --audit-level=low`, `npm run lint`, `npm run typecheck`, `npm run build`.
- **Resultado de pruebas**: `0` vulnerabilidades; build verde (`9/9` rutas estáticas).
- **Comparación antes/después**: Aislamiento de contexto (`COOP`) y recursos (`CORP`) reforzados sin romper enlaces externos (`rel="noopener noreferrer"`).
- **Pendientes**: Trade-off conocido de `script-src 'self' 'unsafe-inline'` en Next.js estático (migrar a nonce si se añaden rutas dinámicas/auth).
- **Riesgos**: Ninguno nuevo; `COOP: same-origin` es compatible con enlaces externos `wa.me`/`cal.com`.
- **Estado final**: `COMPLETED`
