# Skill 04 — `frontend-engineering` (v3.0)

- **Objetivo**: Eliminar referencias `aria-controls` colgantes cuando los paneles de acordeón y menú móvil están desmontados.
- **Archivos revisados**: `src/components/ServicesIndex.tsx`, `src/components/FaqAccordion.tsx`, `src/components/Navbar.tsx`, `src/components/CopyEmailButton.tsx`, `src/app/loading.tsx`.
- **Hallazgos**: **Baja** — `aria-controls` apuntaba a IDs inexistentes en el DOM mientras los paneles estaban colapsados (detectado en revisión independiente v2).
- **Gravedad**: Baja.
- **Cambios realizados**: `aria-controls` ahora solo se emite cuando el panel correspondiente está montado (`isOpen ? panelId : undefined` / `open ? "mobile-menu" : undefined`).
- **Archivos modificados**: `src/components/ServicesIndex.tsx`, `src/components/FaqAccordion.tsx`, `src/components/Navbar.tsx`, `engineering/reports/skills/04-frontend-engineering.md`, `engineering/SKILL_EXECUTION_TRACKER.md`.
- **Dependencias añadidas/eliminadas**: Ninguna.
- **Comandos ejecutados**: `npm run lint`, `npm run typecheck`, `npm run build`.
- **Resultado de pruebas**: Validación verde (`0` errores/advertencias, `9/9` rutas estáticas).
- **Comparación antes/después**: Cero referencias ARIA rotas en DOM colapsado sin añadir nodos ocultos.
- **Pendientes**: Ninguno en frontend.
- **Riesgos**: Ninguno.
- **Estado final**: `COMPLETED`
