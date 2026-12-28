# Skill 06 — `anti-generic-design`

- **Estado**: `COMPLETED`
- **Fuente de instrucciones**: Prompt Maestro v2 + `nyuk-hub-web/estandares/05-diseno-y-texto-sin-genericos.md` (sin `SKILL.md` externo instalado).
- **Fecha**: 2026-12-28

## Auditoría contra patrones genéricos

- **Visual**: Sin degradados decorativos, sin orbes/brillos neón, sin vidrio esmerilado por inercia, sin emojis de relleno, sin héroe centrado con 3 tarjetas iguales. Identidad propia: lienzo rojo carmesí con pliegos editoriales crema y fotografía arquitectónica en travertino/vidrio esmerilado.
- **Honestidad de métricas/casos**: Cero testimonios inventados, cero logos falsos, cero porcentajes ficticios. Los `CASE_BLUEPRINTS` están etiquetados explícitamente como *Modelos de implementación* / *Blueprints*.

## Hallazgos y cambios

| ID | Gravedad | Hallazgo | Resolución |
| --- | --- | --- | --- |
| AG-01 | Baja | Frase genérica *"entrega sin fricción"* en el párrafo del hero (`src/app/page.tsx`). | Sustituida por *"entregas semanales verificables"*. |
| AG-02 | Baja | Frase *"eliminar fricción operativa y acelerar ventas"* en `SERVICES[0]` (`src/data/content.ts`). | Sustituida por *"reducir trabajo manual y acortar el ciclo comercial"*. |
| AG-03 | Baja | Adjetivo vago *"Reducción drástica"* en `CASE_BLUEPRINTS[0]` (`src/data/content.ts`). | Sustituido por *"Reducción de reprocesos en captura y validación de pedidos"*. |
| AG-04 | Info (humano) | `src/lib/site.ts` mantiene valores de ejemplo (`573000000000`, `hola@nyukhub.com`, agenda Cal.com y URLs sociales) que deben reemplazarse antes del lanzamiento real. | Registrado como riesgo humano en informe final. |

## Archivos modificados

- `src/app/page.tsx`
- `src/data/content.ts`

## Pruebas ejecutadas

- `npm run lint`: OK.
- `npx tsc --noEmit`: OK.
- `npm run build`: OK (`9/9` rutas estáticas, 384ms).
