# Skill 10 — `scroll-experience-engineering`

- **Estado**: `COMPLETED`
- **Fuente de instrucciones**: Prompt Maestro v2 + `nyuk-hub-web/estandares/06-animacion-scroll.md`.
- **Fecha**: 2026-12-28

## Decisión técnica

Se conserva el **scroll nativo** del navegador (sin Lenis ni GSAP ScrollTrigger) para no romper teclado, botón Atrás, anclas ni inercia táctil en móviles.

## Hallazgos y cambios

| ID | Gravedad | Hallazgo | Resolución |
| --- | --- | --- | --- |
| SC-01 | Baja | `html` carecía de `scroll-padding-top`, pudiendo ocultar destinos de ancla o foco tras el header fijo (`h-18`). | Añadido `scroll-padding-top: 5.5rem;` en `src/app/globals.css`. |
| SC-02 | Baja | Oportunidad de feedback sutil de lectura sin coste JS. | Añadida barra editorial de 2px `.scroll-progress-bar` en el borde inferior de `Navbar.tsx` usando `@supports (animation-timeline: scroll())`, oculta automáticamente bajo `prefers-reduced-motion: reduce`. |

## Archivos modificados

- `src/app/globals.css`
- `src/components/Navbar.tsx`

## Pruebas ejecutadas

- `npm run lint`: OK.
- `npx tsc --noEmit`: OK.
- `npm run build`: OK (`9/9` rutas estáticas, 434ms).
