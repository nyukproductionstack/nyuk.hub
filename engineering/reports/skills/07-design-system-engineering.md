# Skill 07 — `design-system-engineering`

- **Estado**: `COMPLETED`
- **Fuente de instrucciones**: Prompt Maestro v2 + `nyuk-hub-web/plantillas/DESIGN.md` + `nyuk-hub-web/estandares/04-ux-ui.md`.
- **Fecha**: 2026-12-28

## Hallazgos y cambios

| ID | Gravedad | Hallazgo | Resolución |
| --- | --- | --- | --- |
| DS-01 | Media | El proyecto no contaba con `DESIGN.md`. | Creado `DESIGN.md` en la raíz con usuario objetivo, personalidad, paleta + contrastes WCAG, tipografía, radios/espaciado, movimiento y restricciones. |
| DS-02 | Baja | Sombra de `.editorial-sheet` y curva editorial estaban hardcodeadas en `globals.css`. | Promovidas a tokens `--shadow-sheet` y `--ease-editorial` en `@theme inline` y consumidas en las clases correspondientes. |

## Archivos modificados / creados

- `DESIGN.md` (creado)
- `src/app/globals.css` (actualizado)

## Pruebas ejecutadas

- `npm run lint`: OK.
- `npx tsc --noEmit`: OK.
- `npm run build`: OK (`9/9` rutas estáticas, 381ms).
