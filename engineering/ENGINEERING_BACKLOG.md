# Backlog de Ingeniería — nyuk.hub

| ID | Severidad | Skill | Descripción |
| --- | --- | --- | --- |
| B-01 | Alta | 11 | Configurar security headers HTTP en `next.config.ts` (CSP, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy) y sanitizar URLs/teléfono de entorno en `src/lib/site.ts`. |
| B-02 | Alta | 16 | Accesibilidad WCAG 2.2 AA: skip-link, `aria-controls` en FAQ, `aria-live` en `CopyEmailButton`, focus trap + restauración de foco en modal `CaseShowcase` y drawer móvil `Navbar`, `motion-reduce` en `animate-ping`. |
| B-03 | Alta | 17 | Sin suite de pruebas automatizadas. Agregar tests unitarios/negativos para utilidades (`site.ts`, integridad de `content.ts`, `robots.ts`, `sitemap.ts`) y verificación E2E de rutas y flujos críticos. |
| B-04 | Media | 02 | Agregar `src/app/error.tsx` (error boundary editorial), reutilizar componente de cabecera legal y `SectionEyebrow` / `ActionButtons` donde elimine duplicación real, y tipar/validar configuración externa. |
| B-05 | Media | 15 | SEO técnico: `canonical` por página, `twitter:image`, datos estructurados JSON-LD (`Organization`, `WebSite`, `Service`, `FAQPage`) con escapado seguro de `<`. |
| B-06 | Media | 04 | Estados de interfaz: fallback en `CopyEmailButton` cuando falla `navigator.clipboard` (error visible y accesible), feedback visual claro y `aria-live`, control de teclado en `ServicesIndex` y `FaqAccordion`. |
| B-07 | Media | 07 | Crear `DESIGN.md` documentando tokens, tipografía, paleta editorial roja/crema, sombras, radios, reglas de contraste y variantes de botones. |
| B-08 | Media | 18 | Agregar workflow CI de GitHub Actions (`.github/workflows/ci.yml`: lint, typecheck, test, build) y documentación de variables/rollback. |
| B-09 | Baja | 08/10 | Mejorar microinteracciones y experiencia de scroll: indicador de progreso de lectura editorial ligero en CSS/scroll-driven, `prefers-reduced-motion` global más completo y `scroll-padding-top` consistente para anclas y botón Atrás. |
| B-10 | Baja | 06 | Revisar copy y métricas para evitar vaguedades o placeholders engañosos; dejar explícito qué datos de `site.ts` requieren reemplazo antes de publicar. |
| B-11 | Baja | 14 | Optimizar carga de imagen `editorial-hero.jpg` (comprobar peso, `sizes`, `quality`), revisión de `content-visibility` y medición de tamaños de build/chunks. |
