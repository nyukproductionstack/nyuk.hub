# Skill 01 — `web-project-audit` (v3.0)

- **Objetivo**: Re-auditar íntegramente `nyuk.hub` tras la publicación v2 en `origin/main` (`61cb46a`) y priorizar las brechas reales pendientes para la ejecución v3.0.
- **Fuente**: Especificación interna del Prompt Maestro v3.0 (no existe `SKILL.md` externo instalado para `web-project-audit`).
- **Archivos revisados**: `package.json`, `next.config.ts`, `tsconfig.json`, `src/app/*`, `src/components/*`, `src/lib/*`, `src/data/*`, `tests/site.test.ts`, `.github/workflows/ci.yml`, `DESIGN.md`, `README.md`, salida de CI `52311907638`.
- **Hallazgos y gravedad**:
  1. **Media (`A11Y-BG`)**: Modal `CaseShowcase` no aplica `inert` al fondo cuando está abierto; lectores de pantalla en modo exploración pueden alcanzar el contenido detrás del overlay. → Skill 16.
  2. **Media (`CI-SHA`)**: `.github/workflows/ci.yml` mantiene etiquetas flotantes `@v4`; ahora se tienen los SHA reales verificados por GitHub API (`actions/checkout`: `11d5960a...`, `actions/setup-node`: `49933ea5...`). → Skill 18.
  3. **Media (`ROOT-ERR`)**: Existe `src/app/error.tsx`, pero falta `src/app/global-error.tsx` para capturar fallos en `src/app/layout.tsx`. → Skill 02.
  4. **Baja (`SEC-COOP`)**: Cabeceras HTTP carecen de `Cross-Origin-Opener-Policy` y `Cross-Origin-Resource-Policy`. → Skill 11.
  5. **Baja (`IMG-DEP`)**: `src/app/page.tsx` usa `priority` junto a `fetchPriority="high"` en Next.js 16 (revisar docs locales `node_modules/next/dist/docs` para `preload`). → Skill 03.
  6. **Baja (`DS-RATIO`)**: Ratios de contraste en `DESIGN.md` son aproximaciones (`~4.7:1`); reemplazar por los valores exactos verificados (`5.04:1`, `5.97:1`, `6.39:1`, `8.75:1`, `17.32:1`). → Skill 07.
  7. **Baja (`TEST-SEO`)**: `robots.ts` y `sitemap.ts` no tienen cobertura en `tests/site.test.ts`. → Skill 17.
  8. **Baja (`UX-320`)**: Falta verificación real en navegador a `320px` (móvil estrecho) y `768px` (tablet). → Skill 05.
  9. **Info (`HUMAN-DATA`)**: `src/lib/site.ts` mantiene valores de ejemplo (`573000000000`, `hola@nyukhub.com`, Cal.com/redes) pendientes de reemplazo humano antes del lanzamiento público.
- **Cambios realizados**: Auditoría y priorización v3.0 documentadas; sin modificaciones a código de producción en esta etapa.
- **Archivos modificados**: `engineering/reports/skills/01-web-project-audit.md`, `engineering/SKILL_EXECUTION_TRACKER.md`.
- **Dependencias añadidas/eliminadas**: Ninguna.
- **Comandos ejecutados**: `gh run view 52311907638` (`conclusion: success`), `git diff --stat main origin/main` (árbol idéntico), `Get-Command knip/biome/gitleaks/semgrep/lighthouse/playwright` (ausentes).
- **Resultado de pruebas**: Línea base CI en GitHub Actions `success` (Ubuntu + Node 24: `npm ci`, `lint`, `typecheck`, `test`, `build`, `npm audit`).
- **Comparación antes/después**: Se confirma línea base verde en CI real y se identifican 8 mejoras concretas verificables para v3.0.
- **Pendientes**: Ejecutar mejoras en Skills 02, 03, 05, 07, 11, 16, 17 y 18.
- **Riesgos**: Sin CLIs locales `knip`, `semgrep`, `gitleaks`, `lighthouse` ni `playwright`; no se instalan sin autorización.
- **Estado final**: `COMPLETED`
