# Skill 02 — `architecture-audit` (v3.0)

- **Objetivo**: Cerrar la brecha de resiliencia en el segmento raíz (`layout.tsx`) sin añadir capas innecesarias.
- **Archivos revisados**: `src/app/layout.tsx`, `src/app/error.tsx`, `src/components/LegalPageShell.tsx`, `src/lib/site.ts`.
- **Hallazgos**: **Media** — existía `error.tsx` (que solo captura errores bajo `layout.tsx`), pero faltaba `src/app/global-error.tsx` con `<html>`/`<body>` propios para fallos en el layout raíz.
- **Gravedad**: Media.
- **Cambios realizados**: Creado `src/app/global-error.tsx` con estilos inline editoriales autocontenidos (resiste incluso fallos de carga CSS), `role="alert"`, referencia `digest` y acción `Reintentar`.
- **Archivos modificados**: `src/app/global-error.tsx` (creado), `engineering/reports/skills/02-architecture-audit.md`, `engineering/SKILL_EXECUTION_TRACKER.md`.
- **Dependencias añadidas/eliminadas**: Ninguna.
- **Comandos ejecutados**: `npm run lint`, `npm run typecheck`, `npm run build`.
- **Resultado de pruebas**: `0` errores/advertencias; `9/9` rutas estáticas prerenderizadas (`1771ms` compilación).
- **Comparación antes/después**: Antes, un fallo en `layout.tsx` mostraba la pantalla genérica de error de Next.js; ahora muestra una recuperación coherente con la marca `nyuk.hub`.
- **Pendientes**: Ninguno en arquitectura.
- **Riesgos**: Ninguno.
- **Estado final**: `COMPLETED`
