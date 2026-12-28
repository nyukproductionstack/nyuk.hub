# Skill 08 — `advanced-web-motion`

- **Estado**: `COMPLETED`
- **Fuente de instrucciones**: Prompt Maestro v2 + `nyuk-hub-web/estandares/06-animacion-scroll.md`.
- **Fecha**: 2026-12-28

## Decisión técnica

Según `estandares/06-animacion-scroll.md`, se prioriza **CSS puro** (`transform` y `opacity`) antes de añadir Motion, GSAP o Anime.js. No se instala ninguna librería de animación externa (0 kB de JS adicional).

## Hallazgos y cambios

| ID | Gravedad | Hallazgo | Resolución |
| --- | --- | --- | --- |
| MO-01 | Baja | El indicador `animate-ping` de `WhatsAppFloat` no tenía `motion-reduce:animate-none` ni `aria-hidden="true"`. | Corregido en `src/components/WhatsAppFloat.tsx`. |
| MO-02 | Baja | Paneles desplegables de `ServicesIndex` y `FaqAccordion` aparecían de golpe sin transición editorial. | Añadido `.animate-panel` (solo `opacity` + `transform`, 240ms con `--ease-editorial`). |
| MO-03 | Media | La media query `prefers-reduced-motion: reduce` solo cubría las clases del hero. | Ampliada globalmente para reducir animaciones y transiciones a `0.01ms` y neutralizar iteraciones infinitas. |

## Archivos modificados

- `src/app/globals.css`
- `src/components/WhatsAppFloat.tsx`
- `src/components/ServicesIndex.tsx`
- `src/components/FaqAccordion.tsx`

## Pruebas ejecutadas

- `npm run lint`: OK.
- `npx tsc --noEmit`: OK.
- `npm run build`: OK (`9/9` rutas estáticas, 363ms).
