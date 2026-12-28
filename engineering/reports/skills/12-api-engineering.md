# Skill 12 — `api-engineering`

- **Estado**: `NOT_APPLICABLE`
- **Fuente de instrucciones**: Prompt Maestro v2 + `nyuk-hub-web/estandares/03-apis.md` + referencia `shieldfy/API-Security-Checklist`.
- **Fecha**: 2026-12-28

## Justificación

El proyecto no posee route handlers (`/api/*`), Server Actions, webhooks ni integración con APIs privadas con clave. Las conversiones redirigen directamente desde el cliente hacia enlaces externos saneados (`wa.me`, Cal.com/Calendly y `mailto:`), validados por `normalizeSafeUrl` y `normalizeWhatsAppNumber` en `src/lib/site.ts`.

Crear endpoints REST/webhooks sin requisito funcional real iría contra `nyuk-hub-web/AGENTS.md` (*"Sin abstracciones 'por si acaso'"*).

## Estándar para futuras APIs

Si en una fase futura se añade un formulario propio o webhook de leads, deberá cumplir `estandares/03-apis.md`: esquema tipado/validación de entrada en servidor, respuestas de error RFC 9457 sin trazas internas, rate limiting, idempotencia y protección anti-bot/CSRF.
