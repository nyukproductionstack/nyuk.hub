# Arquitectura General — nyuk.hub

## 1. Estructura de directorios

```text
src/
├── app/
│   ├── globals.css          # Tokens Tailwind v4, textura papel, utilidades editoriales, keyframes
│   ├── icon.svg             # Favicon vectorial de marca
│   ├── layout.tsx           # RootLayout: fuentes, metadata OG/Twitter, Navbar, Footer, WhatsAppFloat
│   ├── not-found.tsx        # Página 404 editorial
│   ├── page.tsx             # Landing principal (Server Component)
│   ├── robots.ts            # Generación dinámica de robots.txt
│   ├── sitemap.ts           # Generación dinámica de sitemap.xml
│   ├── privacidad/page.tsx  # Página legal de privacidad
│   ├── servicios/page.tsx   # Catálogo detallado de los 5 servicios
│   └── terminos/page.tsx    # Página legal de términos
├── components/
│   ├── BrandMark.tsx        # Logotipo reutilizable (tonos on-red / on-paper)
│   ├── CaseShowcase.tsx     # Client: grilla de 4 blueprints + modal con createPortal
│   ├── CopyEmailButton.tsx  # Client: copia de correo con feedback visual
│   ├── FaqAccordion.tsx     # Client: acordeón de preguntas frecuentes
│   ├── Footer.tsx           # Server: navegación, wordmark gigante, legales
│   ├── Navbar.tsx           # Client: encabezado fijo + drawer móvil
│   ├── ServicesIndex.tsx    # Client: acordeón interactivo de servicios
│   └── WhatsAppFloat.tsx    # Server: botón flotante de WhatsApp
├── data/
│   └── content.ts           # Datos editoriales (métricas, servicios, principios, casos, proceso, stack, FAQs)
└── lib/
    └── site.ts              # Configuración central y helper buildWhatsAppUrl()
```

## 2. Separación Server vs Client

- **Server Components**: `layout.tsx`, `page.tsx`, `servicios/page.tsx`, `privacidad/page.tsx`, `terminos/page.tsx`, `not-found.tsx`, `BrandMark.tsx`, `Footer.tsx`, `WhatsAppFloat.tsx`.
- **Client Components**: `Navbar.tsx`, `ServicesIndex.tsx`, `CaseShowcase.tsx`, `FaqAccordion.tsx`, `CopyEmailButton.tsx`.

## 3. Observaciones de arquitectura iniciales

1. **Acoplamiento de datos**: Los Client Components importan arrays completos desde `src/data/content.ts` directamente (`ServicesIndex`, `CaseShowcase`, `FaqAccordion`). Es aceptable para contenido estático pequeño, aunque separar tipos (`src/types/content.ts` o mantener tipos puros) y centralizar constantes/acciones externas (`CtaLink`) mejora claridad.
2. **Validación de entorno**: `src/lib/site.ts` acepta cualquier cadena en `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WHATSAPP_NUMBER` y `NEXT_PUBLIC_CALENDAR_URL` sin sanitización de protocolo (`http:`/`https:`) ni normalización numérica del teléfono de WhatsApp.
3. **Repetición de patrones UI**: Los botones tipo píldora (`Agendar` / `WhatsApp`) y cabeceras legales (`/privacidad`, `/terminos`) repiten clases largas en múltiples archivos; un componente ligero de primitivas o tokens semánticos evitará deriva visual.
4. **Error boundary**: Falta `src/app/error.tsx` para capturar fallos inesperados de runtime en el segmento raíz.
