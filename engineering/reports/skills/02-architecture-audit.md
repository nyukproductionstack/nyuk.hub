# Skill 02 — `architecture-audit`

- **Estado**: `COMPLETED`
- **Fuente de instrucciones**: Prompt Maestro v2 + `nyuk-hub-web/estandares/01-codigo.md` (sin `SKILL.md` externo instalado).
- **Fecha**: 2026-12-28

## Hallazgos

| ID | Gravedad | Hallazgo | Resolución |
| --- | --- | --- | --- |
| AR-01 | Alta | `src/lib/site.ts` no validaba URLs ni normalizaba número de WhatsApp desde variables de entorno. | Añadidas funciones puras `normalizeSafeUrl` y `normalizeWhatsAppNumber` con fallback seguro y límite de longitud (600 chars) en `buildWhatsAppUrl`. |
| AR-02 | Media | Ausencia de `src/app/error.tsx` para recuperación ante errores de runtime. | Creado error boundary editorial con `role="alert"`, código `digest` y acción `Reintentar`. |
| AR-03 | Media | Envoltorio visual idéntico duplicado entre `/privacidad` y `/terminos`. | Extraído `src/components/LegalPageShell.tsx` (reutilizado en ambas páginas). |
| AR-04 | Baja | Falta `canonical` explícito en páginas legales. | Añadido `alternates: { canonical: "/privacidad" }` y `"/terminos"`. |

## Archivos modificados / creados

- `src/app/error.tsx` (creado)
- `src/components/LegalPageShell.tsx` (creado)
- `src/app/privacidad/page.tsx` (actualizado)
- `src/app/terminos/page.tsx` (actualizado)
- `src/lib/site.ts` (endurecido)

## Pruebas ejecutadas

- `npm run lint`: OK (`0` errores / `0` advertencias).
- `npx tsc --noEmit`: OK (`0` errores).
- `npm run build`: OK (`9/9` rutas estáticas, compilado en 561ms).

## Pendientes

Mantener sin abstracciones innecesarias. Los tests unitarios de `normalizeSafeUrl` y `normalizeWhatsAppNumber` se añaden en Skill 17 (`testing-engineering`).
