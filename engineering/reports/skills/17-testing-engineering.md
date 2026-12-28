# Skill 17 — `testing-engineering`

- **Estado**: `COMPLETED`
- **Fuente de instrucciones**: Prompt Maestro v2 + `nyuk-hub-web/estandares/07-pruebas-rendimiento.md`.
- **Fecha**: 2026-12-28

## Decisión técnica

Se utiliza el corredor nativo de Node.js (`node:test` + `node:assert/strict` en Node `v26.13.1`) ejecutando TypeScript directamente sin instalar dependencias externas (`vitest`/`playwright` no instalados sin aprobación).

## Cobertura añadida (`tests/site.test.ts`)

- `normalizeSafeUrl`: HTTPS/HTTP válidos, barra final, rechazo de `javascript:`, `data:`, `ftp:`, cadenas vacías, malformadas y `undefined`.
- `normalizeWhatsAppNumber`: limpieza de `+`/espacios/guiones, rechazo de números cortos/largos/no numéricos.
- `buildWhatsAppUrl`: codificación URL y recorte defensivo a 600 caracteres.
- `serializeJsonLd`: escape de `<` a `\u003c` (prevención de ruptura de `<script type="application/ld+json">`).
- Integridad de `src/data/content.ts`: 5 servicios, 4 blueprints, 4 fases y FAQs con IDs únicos y campos requeridos.

## Archivos modificados / creados

- `tests/site.test.ts` (creado)
- `package.json` (scripts `typecheck` y `test`)
- `tsconfig.json` (`allowImportingTsExtensions: true` compatible con `noEmit: true`)

## Pruebas ejecutadas

- `npm test`: `11/11` tests pasando (`5` suites, `0` fallos, `147ms`).
- `npm run lint`: OK.
- `npm run typecheck`: OK.
- `npm run build`: OK (`9/9` rutas estáticas, 498ms).

## Pendientes

Pruebas E2E automatizadas con Playwright quedan como mejora futura opcional (requieren aprobación para descargar binarios de navegador); el flujo visual se verifica manualmente en el navegador integrado en Skill 20.
