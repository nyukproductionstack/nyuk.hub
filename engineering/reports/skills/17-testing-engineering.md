# Skill 17 — `testing-engineering` (v3.0)

- **Objetivo**: Ampliar cobertura unitaria real hacia las rutas de metadatos SEO (`robots.ts` y `sitemap.ts`) sin añadir dependencias externas.
- **Archivos revisados**: `tests/site.test.ts`, `src/app/robots.ts`, `src/app/sitemap.ts`.
- **Hallazgos**: **Baja (`TEST-SEO`)** — las rutas `robots.ts` y `sitemap.ts` no estaban cubiertas por pruebas unitarias.
- **Gravedad**: Baja.
- **Cambios realizados**: Import relativo `../lib/site.ts` en `robots.ts` y `sitemap.ts` para compatibilidad directa con `node --test`, más 2 nuevos tests de regresión en `tests/site.test.ts`.
- **Archivos modificados**: `src/app/robots.ts`, `src/app/sitemap.ts`, `tests/site.test.ts`, `engineering/reports/skills/17-testing-engineering.md`, `engineering/SKILL_EXECUTION_TRACKER.md`.
- **Dependencias añadidas/eliminadas**: Ninguna.
- **Comandos ejecutados**: `npm test`, `npm run lint`, `npm run typecheck`, `npm run build`.
- **Resultado de pruebas**: `14/14` tests pasando (`6` suites, `0` fallos, `112ms`); lint/typecheck/build verdes.
- **Comparación antes/después**: Cobertura unitaria pasó de `12` a `14` pruebas (`5` → `6` suites).
- **Pendientes**: Pruebas E2E automatizadas con Playwright quedan opcionales para futuro (requieren aprobación para instalar binarios de navegador).
- **Riesgos**: Ninguno.
- **Estado final**: `COMPLETED`
