# Skill 13 — `database-engineering`

- **Estado**: `NOT_APPLICABLE`
- **Fuente de instrucciones**: Prompt Maestro v2 + `nyuk-hub-web/estandares/02-seguridad.md`.
- **Fecha**: 2026-12-28

## Justificación

El proyecto `nyuk.hub` no utiliza base de datos, ORM, almacén clave-valor ni migraciones. Todo el contenido editorial reside en `src/data/content.ts` y la configuración en `src/lib/site.ts`.

No se introducen dependencias ni esquemas de BD sin requisito real.
