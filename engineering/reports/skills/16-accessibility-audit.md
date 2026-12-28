# Skill 16 — `accessibility-audit` (v3.0)

- **Objetivo**: Cerrar la brecha de aislamiento de fondo (`inert` + `aria-hidden`) en el modal de `CaseShowcase` para lectores de pantalla (WCAG 2.2 AA).
- **Archivos revisados**: `src/components/CaseShowcase.tsx`, `src/components/Navbar.tsx`, `src/app/layout.tsx`.
- **Hallazgos**: **Media (`A11Y-BG`)** — aunque `CaseShowcase` tenía focus trap y `aria-modal="true"`, los nodos hermanos del fondo seguían alcanzables en modo exploración de lectores de pantalla.
- **Gravedad**: Media.
- **Cambios realizados**: Añadido `portalRef` y bloqueo temporal con `inert = true` + `aria-hidden="true"` sobre todos los hermanos de `document.body` distintos al portal mientras el modal está abierto, restaurando su estado exacto antes de devolver foco a `lastTriggerRef`.
- **Archivos modificados**: `src/components/CaseShowcase.tsx`, `engineering/reports/skills/16-accessibility-audit.md`, `engineering/SKILL_EXECUTION_TRACKER.md`.
- **Dependencias añadidas/eliminadas**: Ninguna.
- **Comandos ejecutados**: `npm run lint`, `npm run typecheck`, `npm run build`.
- **Resultado de pruebas**: Validación verde (`0` errores/advertencias, `9/9` rutas estáticas).
- **Comparación antes/después**: Aislamiento completo de teclado y lectores de pantalla mientras el modal está abierto.
- **Pendientes**: `axe-core` automatizado opcional en CI futuro.
- **Riesgos**: Ninguno.
- **Estado final**: `COMPLETED`
