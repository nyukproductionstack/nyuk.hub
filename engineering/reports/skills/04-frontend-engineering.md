# Skill 04 — `frontend-engineering`

- **Estado**: `COMPLETED`
- **Fuente de instrucciones**: Prompt Maestro v2 + `nyuk-hub-web/estandares/04-ux-ui.md` + skill local `react-best-practices` (sin `SKILL.md` externo instalado).
- **Fecha**: 2026-12-28

## Hallazgos y cambios

| ID | Gravedad | Hallazgo | Resolución |
| --- | --- | --- | --- |
| FE-01 | Media | `CopyEmailButton` silenciaba errores de portapapeles y no limpiaba el `setTimeout` al desmontar. | Refactorizado con máquina de estado `"idle" \| "copied" \| "error"`, limpieza con `useRef` + `useEffect`, región `aria-live="polite"` y enlace `mailto:` de respaldo ante error. |
| FE-02 | Media | Ausencia de estado `loading` para transiciones del App Router. | Creado `src/app/loading.tsx` con esqueleto editorial y `motion-reduce:animate-none`. |
| FE-03 | Media | Acordeones `FaqAccordion` y `ServicesIndex` sin vínculo completo `aria-controls`/`role="region"`/`aria-labelledby` ni foco visible explícito. | Añadidos `id`, `aria-controls`, `role="region"`, `aria-labelledby` y `focus-visible:ring-2`. |
| FE-04 | Baja | Sin estado vacío defensivo en `CaseShowcase`. | Añadida guarda de estado vacío antes de renderizar la grilla. |

## Archivos modificados / creados

- `src/app/loading.tsx` (creado)
- `src/components/CopyEmailButton.tsx` (actualizado)
- `src/components/FaqAccordion.tsx` (actualizado)
- `src/components/ServicesIndex.tsx` (actualizado)
- `src/components/CaseShowcase.tsx` (actualizado)

## Pruebas ejecutadas

- `npm run lint`: OK (`0` errores / `0` advertencias).
- `npx tsc --noEmit`: OK (`0` errores).
- `npm run build`: OK (`9/9` rutas estáticas, 562ms).

## Pendientes

Focus-trap/restauración de foco en modal y drawer móvil + skip-link se completan en Skill 16 (`accessibility-audit`).
