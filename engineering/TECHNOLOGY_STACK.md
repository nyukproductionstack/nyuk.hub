# Stack Tecnológico — nyuk.hub

## 1. Runtime y framework

| Capa | Tecnología | Versión instalada | Observaciones |
| --- | --- | --- | --- |
| Node.js | Node.js | `v26.13.1` | Entorno local de ejecución |
| Package Manager | npm | `11.20.0` | `package-lock.json` presente (`pnpm 10.18.0` disponible, no usado) |
| Framework web | Next.js (App Router + Turbopack) | `16.5.3` | `"type": "module"` en `package.json` |
| UI | React / React DOM | `19.3.1` | Server Components por defecto |
| Lenguaje | TypeScript | `6.0.3` | `strict: true` en `tsconfig.json` (última disponible: `7.1.2`, no actualizar sin aprobación) |
| Estilos | Tailwind CSS + `@tailwindcss/postcss` | `4.3.5` | Tokens en `@theme inline` (`src/app/globals.css`) |
| Iconografía | `lucide-react` | `1.96.0` | Imports directos por icono |
| Tipografía | `next/font/google` | Integrado | `Instrument Serif`, `Plus Jakarta Sans`, `JetBrains Mono` |
| Linting | ESLint + `eslint-config-next` | `9.39.5` / `16.5.3` | Flat config (`eslint.config.mjs`); `eslint 10.17.0` existe pero no se actualiza sin validar compatibilidad |

## 2. Backend, APIs, base de datos y autenticación

- **APIs propias**: No existen route handlers (`/api/*`) actualmente. Todo el contenido es estático y las conversiones salen a WhatsApp, agenda externa y correo.
- **Base de datos**: No aplica (sin persistencia ni migraciones).
- **Autenticación**: No aplica (sitio público informativo y de captación).

## 3. Hosting, despliegue y CI/CD

- **Destino previsto**: Vercel (configuración estándar Next.js, sin `vercel.json` requerido).
- **CI/CD**: Sin workflow automatizado aún (se evaluará en skill 18).
- **Variables de entorno** (`.env.example`): `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_CALENDAR_URL`.
