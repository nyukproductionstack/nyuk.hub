# Skill 14 — `web-performance-audit` (v3.0)

- **Objetivo**: Medir con evidencia real el peso servido de HTML, imagen optimizada (`/_next/image`), CSS y chunks JS sobre `next start` (producción).
- **Archivos revisados**: `.next/static/`, `public/images/editorial-hero.jpg`, `src/app/page.tsx` (`preload` + `fetchPriority="high"`).
- **Hallazgos**:
  - Imagen hero fuente: `557,894 bytes` (`544.8 kB`) → servida optimizada (`w=640, q=75`) en **`image/avif` de `12,648 bytes` (`97.7%` de reducción)**.
  - HTML sin comprimir: `/` (`132,510 B`), `/servicios` (`117,658 B`), `/privacidad` (`43,586 B`), `/terminos` (`43,422 B`).
  - CSS total (sin comprimir): `47.0 kB`.
  - Chunks JS totales (sin comprimir, incluye runtime React 19 + Next.js 16): `636.0 kB`.
  - Lighthouse / CrUX: no ejecutado localmente (CLI no instalada); no se inventan cifras LCP/INP/CLS.
- **Gravedad**: Info.
- **Cambios realizados**: Sin cambios adicionales en código (optimizaciones `preload` + `fetchPriority="high"` + `contain: strict` ya aplicadas).
- **Archivos modificados**: `engineering/reports/skills/14-web-performance-audit.md`, `engineering/SKILL_EXECUTION_TRACKER.md`.
- **Dependencias añadidas/eliminadas**: Ninguna.
- **Comandos ejecutados**: Medición HTTP en vivo contra `next start -p 3013` (detenido inmediatamente en `finally`).
- **Resultado de pruebas**: Todas las rutas HTTP `200`; negociación AVIF confirmada.
- **Comparación antes/después**: Primera medición real de imagen negociada AVIF (`544.8 kB` → `12.3 kB` a `640px`).
- **Pendientes**: Medir Lighthouse / Web Vitals tras desplegar en Vercel.
- **Riesgos**: Ninguno.
- **Estado final**: `COMPLETED`
