# Skill 18 — `devops-engineering`

- **Estado**: `COMPLETED`
- **Fuente de instrucciones**: Prompt Maestro v2 + `nyuk-hub-web/estandares/08-git-entregas.md`.
- **Fecha**: 2026-12-28

## Cambios aplicados

| ID | Gravedad | Hallazgo | Resolución |
| --- | --- | --- | --- |
| DO-01 | Media | Sin pipeline CI automatizado. | Creado `.github/workflows/ci.yml` (`npm ci`, `lint`, `typecheck`, `test`, `build`, `npm audit --omit=dev --audit-level=high`) con `permissions: { contents: read }` y `node-version: 24` (soporte nativo de `node --test` con `.ts`). |
| DO-02 | Baja | Sin `.editorconfig` estándar del equipo. | Creado `.editorconfig` alineado con `nyuk-hub-web/.editorconfig` (UTF-8, LF, 2 espacios). |
| DO-03 | Baja | `README.md` desactualizado respecto a `DESIGN.md`, `test`, `typecheck`, seguridad y rollback. | Actualizado `README.md`. |

## Archivos modificados / creados

- `.editorconfig` (creado)
- `.github/workflows/ci.yml` (creado)
- `README.md` (actualizado)

## Pendientes (requiere GitHub / humano)

- El workflow `.github/workflows/ci.yml` no se ha ejecutado aún en GitHub Actions porque no se ha hecho `push` (prohibido sin aprobación humana).
- Antes de activarlo en producción, fijar `actions/checkout` y `actions/setup-node` a sus SHA de commit inmutables (no se inventan SHAs locales).
- Configurar monitoreo/alertas en Vercel tras el despliegue (Vercel Analytics / Speed Insights si se desea).
