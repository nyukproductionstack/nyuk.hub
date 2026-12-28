# nyuk.hub

Sitio web editorial de **nyuk.hub**, agencia de soluciones tecnológicas y desarrollo de software para empresas.

## Stack

- **Next.js 16 (App Router, Turbopack)** + **React 19** + **TypeScript 6 (`strict`)**
- **Tailwind CSS v4**
- **Instrument Serif** + **Plus Jakarta Sans** + **JetBrains Mono** (`next/font/google`)
- **Lucide React**
- Pruebas unitarias nativas con **`node:test`**
- Listo para desplegar en **Vercel**

## Documentación del sistema

- [`DESIGN.md`](DESIGN.md) — Sistema de diseño editorial, tokens, contraste WCAG y reglas visuales.
- [`engineering/`](engineering/) — Auditoría inicial, arquitectura, dependencias, investigación de repositorios, tracker y reportes de las 20 skills.

## Configuración antes de desplegar

Edita tus datos reales en [`src/lib/site.ts`](src/lib/site.ts) o configura estas variables de entorno en Vercel (ver `.env.example`):

- `NEXT_PUBLIC_SITE_URL` — Dominio final de producción (HTTPS)
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — Número internacional sin `+` ni espacios (8–15 dígitos)
- `NEXT_PUBLIC_CALENDAR_URL` — Enlace real de Cal.com o Calendly (HTTPS)

Actualiza también `email` y enlaces sociales (`LinkedIn`, `GitHub`, `Instagram`) en `src/lib/site.ts`.

## Comandos

```bash
npm ci               # Instalación reproducible desde lockfile
npm run dev          # Desarrollo local en http://localhost:3000
npm run lint         # Revisión ESLint
npm run typecheck    # Verificación TypeScript (sin emitir)
npm test             # Pruebas unitarias y casos negativos (node:test)
npm run build        # Compilación estática de producción
npm run start        # Servidor local de producción
```

## Despliegue, seguridad y reversión

- **CI**: [`.github/workflows/ci.yml`](.github/workflows/ci.yml) ejecuta `npm ci`, `lint`, `typecheck`, `test`, `build` y `npm audit`. Antes de activar en GitHub, fija las acciones externas a sus SHA de commit inmutables.
- **Cabeceras de seguridad**: configuradas en [`next.config.ts`](next.config.ts) (`CSP`, `HSTS`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `poweredByHeader: false`).
- **Rollback**: en Vercel, cada despliegue es inmutable; ante cualquier incidente, promueve el despliegue anterior estable desde el panel de Deployments (*Instant Rollback*) o ejecuta `git revert` sobre el commit afectado.
