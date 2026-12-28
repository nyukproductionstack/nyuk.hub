# Skill 14 — `web-performance-audit`

- **Estado**: `COMPLETED`
- **Fuente de instrucciones**: Prompt Maestro v2 + `nyuk-hub-web/estandares/07-pruebas-rendimiento.md` + skill local `react-best-practices`.
- **Fecha**: 2026-12-28

## Mediciones reales de build (sin simular Core Web Vitals)

- **Chunks JS totales** (`.next/static/chunks`, sin comprimir, incluye runtime React 19 + Next.js 16): `630.8 kB` (`10` chunks).
- **CSS total** (`.next/static`, sin comprimir): `45.9 kB` (`1` archivo).
- **Imagen fuente**: `public/images/editorial-hero.jpg` = `544.8 kB` en disco, servida vía `next/image` con formatos modernos `image/avif` y `image/webp` y `sizes="(max-width: 1024px) 100vw, 420px"`.
- **Fuentes**: `next/font/google` con `display: "swap"` (autoalojadas en build, cero peticiones externas en runtime).
- **Lighthouse / CrUX**: No ejecutado en este entorno (CLI no instalada); no se inventan cifras de LCP/INP/CLS.

## Hallazgos y cambios

| ID | Gravedad | Hallazgo | Resolución |
| --- | --- | --- | --- |
| PF-01 | Baja | El pseudo-elemento fijo `body::before` con `feTurbulence` SVG no aislaba su capa de composición. | Añadidos `contain: strict;` y `transform: translateZ(0);` para evitar repintados durante el scroll en móviles. |
| PF-02 | Baja | Imagen principal del hero sin atributo explícito `fetchPriority="high"`. | Añadido `fetchPriority="high"` junto a `priority` en `src/app/page.tsx`. |

## Archivos modificados

- `src/app/globals.css`
- `src/app/page.tsx`

## Pruebas ejecutadas

- `npm run lint` / `npx tsc --noEmit` / `npm run build`: OK (`9/9` rutas estáticas, 424ms, CSS `45.9 kB`).

## Pendientes (humano / post-despliegue)

Ejecutar Lighthouse y PageSpeed Insights tras desplegar en Vercel para medir LCP ≤ 2,5 s, INP ≤ 200 ms y CLS ≤ 0,1 en condiciones reales.
