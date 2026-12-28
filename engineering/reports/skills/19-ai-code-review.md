# Skill 19 — `ai-code-review`

- **Estado**: `COMPLETED`
- **Método**: Subagente limpio independiente (`research`, solo lectura) sobre `git diff main...HEAD`.
- **Fecha**: 2026-12-28

## Hallazgos del revisor independiente y resolución

| # | Severidad | Hallazgo | Resolución |
| --- | --- | --- | --- |
| 1 | High | Drawer móvil `Navbar.tsx` con `role="dialog" aria-modal="true"` sin foco inicial, sin focus trap y sin cierre al redimensionar a desktop (`overflow: hidden` persistente). | **Corregido**: foco inicial al primer enlace, focus trap `Tab`/`Shift+Tab`, `matchMedia("(min-width: 768px)")` para cerrar y liberar scroll-lock. |
| 2 | Medium | `buildWhatsAppUrl` podía lanzar `URIError` si `.slice(0, 600)` cortaba un emoji (surrogate pair). | **Corregido**: recorte por puntos de código (`Array.from(rawText).slice(0, 600).join("")`) + test de regresión. |
| 3 | Medium | Focus trap de `CaseShowcase.tsx` no capturaba el caso `!dialogRef.current.contains(active)`. | **Corregido** (fondo `inert` queda como mejora menor futura al ser modal de lectura breve). |
| 4 | Medium | `script-src 'self' 'unsafe-inline'` en CSP (trade-off conocido de Next.js estático). | **Documentado** (migrar a nonce en middleware si se añaden rutas dinámicas/auth). |
| 5 | Medium | `CopyEmailButton` borraba el enlace `mailto:` de recuperación a los 2.6s y carecía de guarda `mountedRef`. | **Corregido**: solo el estado `"copied"` se auto-oculta; `"error"` permanece visible y `mountedRef` protege actualizaciones tras desmontar. |
| 6 | Medium | Acciones `@v4` flotantes en `.github/workflows/ci.yml`. | **Pendiente humano** (ya comentado en el workflow; no se inventan SHAs). |
| 7 | Low | `normalizeSafeUrl` no rechazaba credenciales embebidas ni respetaba barra con query string. | **Corregido** + tests de regresión. |
| 8 | Low | `serializeJsonLd` solo escapaba `<`. | **Corregido**: ahora escapa `<`, `>`, `\u2028` y `\u2029`. |
| 9 | Low | Nombre `GlobalError` engañoso en `src/app/error.tsx`. | **Corregido**: renombrado a `RouteError`. |
| 10 | Low | `aria-label` faltante en nav móvil, `aria-hidden="true"` faltante en iconos de `ServicesIndex`, `<h3>` sin `<h2>` en `Footer`. | **Corregidos**. |
| 11 | Low | Huecos de tests negativos, falta `engines.node` y `concurrency` en CI. | **Corregidos** (`12/12` tests en `tests/site.test.ts`, `"engines": { "node": ">=22.18.0" }`, `concurrency` en `ci.yml`). |

## Pruebas ejecutadas

- `npm test`: `12/12` pasando (`94ms`).
- `npm run lint` / `npm run typecheck` / `npm run build`: OK (`9/9` rutas estáticas, 438ms).
