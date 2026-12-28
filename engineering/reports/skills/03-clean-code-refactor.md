# Skill 03 — `clean-code-refactor` (v3.0)

- **Objetivo**: Eliminar APIs deprecadas de Next.js 16 y verificar limpieza de `src/`.
- **Archivos revisados**: `node_modules/next/dist/docs/.../image.md` (líneas 289–297), `src/app/page.tsx`.
- **Hallazgos**: **Baja** — `priority` en `<Image>` está deprecada desde Next.js 16.0.0; la documentación oficial recomienda combinar `preload` + `fetchPriority="high"`.
- **Gravedad**: Baja (deprecación de framework).
- **Cambios realizados**: Sustituido `priority` por `preload` (manteniendo `fetchPriority="high"`) en `src/app/page.tsx`.
- **Archivos modificados**: `src/app/page.tsx`, `engineering/reports/skills/03-clean-code-refactor.md`, `engineering/SKILL_EXECUTION_TRACKER.md`.
- **Dependencias añadidas/eliminadas**: Ninguna.
- **Comandos ejecutados**: `npm run lint`, `npm run typecheck`, `npm run build`.
- **Resultado de pruebas**: Validación verde (registrada a continuación).
- **Comparación antes/después**: Cero uso de props deprecadas en Next.js 16.
- **Pendientes**: Ninguno.
- **Riesgos**: Ninguno.
- **Estado final**: `COMPLETED`
