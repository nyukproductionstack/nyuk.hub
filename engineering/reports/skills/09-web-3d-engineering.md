# Skill 09 — `web-3d-engineering`

- **Estado**: `NOT_APPLICABLE`
- **Fuente de instrucciones**: Prompt Maestro v2 + `nyuk-hub-web/estandares/06-animacion-scroll.md`.
- **Fecha**: 2026-12-28

## Justificación

`nyuk.hub` es un sitio editorial B2B de servicios tecnológicos y conversión directa (agenda y WhatsApp). Su lenguaje visual está resuelto con fotografía arquitectónica estática de alta calidad (`editorial-hero.jpg`) sobre lienzo rojo carmesí y pliegos crema.

Incorporar `three.js` o `@react-three/fiber`:
- No aporta valor funcional ni comercial al usuario objetivo.
- Incrementaría drásticamente el peso del bundle JS, el uso de GPU en móviles de gama media y el riesgo sobre LCP/INP.
- Contradice el principio de `estandares/05-diseno-y-texto-sin-genericos.md` (sin adornos por inercia).

## Cambios aplicados

Ninguno. `0` dependencias instaladas.
