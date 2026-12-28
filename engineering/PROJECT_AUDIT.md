# Auditoría Inicial del Proyecto — nyuk.hub

Fecha: 2026-12-28
Rama base: `main` (`c846b70`)
Rama de trabajo: `nyuk/mejora-integral`

## 1. Resumen ejecutivo

`nyuk.hub` es un sitio web corporativo/editorial para una agencia de soluciones tecnológicas y desarrollo de software para empresas, construido con **Next.js 16.5.3 (App Router, Turbopack)**, **React 19.3.1**, **TypeScript 6.0.3** y **Tailwind CSS 4.3.5**.

- **Líneas de código en `src/`**: 2,157
- **Rutas estáticas prerenderizadas**: 9 (`/`, `/servicios`, `/privacidad`, `/terminos`, `/_not-found`, `/icon.svg`, `/robots.txt`, `/sitemap.xml`)
- **Vulnerabilidades (`npm audit`)**: 0
- **Lint (`npm run lint`)**: 0 errores, 0 advertencias
- **Typecheck (`npx tsc --noEmit`)**: 0 errores
- **Tests automatizados**: Inexistentes (brecha crítica a cubrir antes/durante refactorizaciones)
- **CI/CD**: Inexistente (sin workflow `.github/workflows/`)
- **Seguridad HTTP**: Sin `headers()` de seguridad configurados en `next.config.ts` (CSP, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, X-Frame-Options).
- **SEO**: Sin datos estructurados JSON-LD (`Organization`, `WebSite`, `Service`, `FAQPage`), sin URLs `canonical` explícitas por ruta, sin `twitter:image` explícita.
- **Accesibilidad**: Sin skip-link (`Saltar al contenido`), falta `aria-controls` en `FaqAccordion`, sin gestión de retorno de foco ni focus-trap en el modal de `CaseShowcase` y en el drawer móvil de `Navbar`, `WhatsAppFloat` tiene animación `animate-ping` sin `motion-reduce:animate-none`.
- **Anti-generic / copy**: Placeholders en `src/lib/site.ts` (`573000000000`, `hola@nyukhub.com`, `cal.com/nyukhub/sesion-estrategica`, URLs sociales) y métricas editoriales que deben revisarse para claridad y transparencia.
- **Design System**: No existe `DESIGN.md` documentado ni tokens centralizados de espaciado/radios/sombras/elevación/motion en `globals.css`.

## 2. Flujos críticos identificados

1. Navegación principal desktop y menú móvil (`Navbar`).
2. Exploración interactiva de los 5 servicios (`ServicesIndex` acordeón) y enlaces profundos hacia `/servicios#<id>`.
3. Inspección de casos/blueprints (`CaseShowcase` modal con portal, teclado `Escape`, retorno de foco).
4. Conversión hacia agenda externa (Cal.com/Calendly) y WhatsApp (CTAs + botón flotante con mensajes contextuales).
5. Copia de correo electrónico al portapapeles (`CopyEmailButton`) con feedback accesible (`aria-live`).
6. Páginas legales (`/privacidad`, `/terminos`) y manejo de 404 (`not-found.tsx`).
