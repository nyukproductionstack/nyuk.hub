# Skill 16 — `accessibility-audit`

- **Estado**: `COMPLETED`
- **Fuente de instrucciones**: Prompt Maestro v2 + `nyuk-hub-web/estandares/04-ux-ui.md` (WCAG 2.2 AA).
- **Fecha**: 2026-12-28

## Hallazgos y mejoras

| ID | Gravedad | Hallazgo | Resolución |
| --- | --- | --- | --- |
| A11Y-01 | Alta | Ausencia de enlace para saltar navegación (*skip link*). | Añadido `<a href="#contenido-principal">Saltar al contenido principal</a>` en `src/app/layout.tsx` y `id="contenido-principal" tabIndex={-1}` en `<main>`. |
| A11Y-02 | Alta | El modal de `CaseShowcase` no atrapaba el foco ni lo restauraba al cerrar. | Implementado focus trap (`Tab` / `Shift+Tab`), foco inicial en botón cerrar, cierre con `Escape` y restauración de foco al card disparador. |
| A11Y-03 | Media | El drawer móvil de `Navbar` no cerraba con `Escape` ni vinculaba `aria-controls="mobile-menu"` / `role="dialog"`. | Añadidos `Escape` con restauración de foco al botón hamburguesa, `aria-controls="mobile-menu"`, `role="dialog"`, `aria-modal="true"` y `aria-label`. |
| A11Y-04 | Media | Foco visible explícito en tarjetas disparadoras y botón cerrar del modal. | Añadidos `focus-visible:ring-2` con alto contraste. |
| A11Y-05 | Info | Revisión previa de contraste en `DESIGN.md`: `on-red` (`~6.0:1`), `on-red-muted` (`~4.7:1`), `ink` sobre `paper` (`>15:1`), `red-ink` sobre `paper` (`~6.2:1`). Todos cumplen AA. | Documentado. |

## Archivos modificados

- `src/app/layout.tsx`
- `src/components/CaseShowcase.tsx`
- `src/components/Navbar.tsx`

## Pruebas ejecutadas

- `npm run lint` / `npx tsc --noEmit` / `npm run build`: OK (`9/9` rutas estáticas, 439ms).
- `axe-core` automático no se instaló (requiere nueva dependencia dev); se registró como mejora opcional futura.
