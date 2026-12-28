# DESIGN.md — nyuk.hub

Sistema de diseño editorial para **nyuk.hub**, agencia de soluciones tecnológicas y desarrollo de software para empresas.

## Usuario y tarea principal

- **Audiencia**: Directores, gerentes de operaciones, fundadores y líderes técnicos (B2B) que evalúan un socio tecnológico para software a medida, IA/automatización, cloud/APIs, apps móviles o consultoría.
- **Tarea principal**: Entender en menos de un minuto las 5 capacidades de la agencia, inspeccionar un blueprint técnico relevante y convertir vía **agenda (Cal.com/Calendly)** o **WhatsApp**.

## Personalidad de marca

Editorial, precisa, sobria y contemporánea. Se aleja del clichés oscuro/neón del sector tech y apuesta por **modo claro editorial sobre lienzo rojo carmesí**, inspirado en revistas de arquitectura y tipografía suiza.

## Colores (tokens en `src/app/globals.css`)

| Token | Valor | Uso | Contraste verificado |
| --- | --- | --- | --- |
| `--color-red-canvas` | `#c11d1f` | Lienzo principal de toda la web | Base |
| `--color-red-deep` | `#961416` | Bandas de cierre, footer y drawer móvil | Base profunda |
| `--color-red-ink` | `#b21719` | Acento tipográfico y botones primarios sobre papel crema | `6.39:1` sobre `#faf5ee`, `5.85:1` sobre `#f2ebe0` |
| `--color-paper` | `#faf5ee` | Pliegos editoriales, modal y botones primarios sobre rojo | `17.32:1` con `#171010` |
| `--color-paper-soft` | `#f2ebe0` | Superficie secundaria en paneles expandidos y hover | `8.02:1` con `#524240` |
| `--color-ink` | `#171010` | Tinta primaria sobre papel crema | `17.32:1` sobre `#faf5ee` |
| `--color-ink-muted` | `#524240` | Texto secundario sobre papel crema | `8.75:1` sobre `#faf5ee`, `8.02:1` sobre `#f2ebe0` |
| `--color-on-red` | `#fffdf8` | Tinta primaria directa sobre lienzo rojo | `5.97:1` sobre `#c11d1f` |
| `--color-on-red-muted` | `#fde5df` | Texto secundario directo sobre lienzo rojo | `5.04:1` sobre `#c11d1f`, `7.25:1` sobre `#961416` |
| `--color-line-red` | `rgba(255, 253, 248, 0.24)` | Separadores finos sobre rojo | Decorativo |
| `--color-line-red-strong` | `rgba(255, 253, 248, 0.48)` | Contornos de botones y marcos sobre rojo | Estructural |
| `--color-line-paper` | `rgba(23, 16, 16, 0.14)` | Divisores finos sobre papel crema | Decorativo |
| `--color-line-paper-strong` | `rgba(23, 16, 16, 0.28)` | Contornos de chips, controles y modal | Estructural |

## Tipografía (`next/font/google`)

- **Display (`--font-serif` / `.font-display`)**: `Instrument Serif` (400 normal e italic), `letter-spacing: -0.02em`, `text-wrap: balance`. Uso: titulares `h1`, `h2`, `h3` editoriales y wordmark gigante del footer.
- **Cuerpo (`--font-sans`)**: `Plus Jakarta Sans` (400, 500, 600, 700). Uso: párrafos, botones y UI.
- **Metadatos (`--font-mono`)**: `JetBrains Mono` (400, 500). Uso: índices (`01 / 05`), etiquetas uppercase, plazos y stack técnico.

## Espaciado, superficies y radios

- **Contenedor máximo**: `max-w-7xl` con padding responsive `px-5 sm:px-8 lg:px-10`.
- **Breakpoint de navegación desktop**: `lg:` (`1024px`) para evitar solapamientos en tablet (`768px`).
- **Pliego editorial (`.editorial-sheet`)**: fondo `--color-paper`, tinta `--color-ink`, borde recto (`rounded-none`), sombra `--shadow-sheet` (`0 24px 60px -28px rgba(58, 5, 7, 0.55)`).
- **Botones de acción (CTAs)**: forma píldora (`rounded-full`) para diferenciarlos de los bloques editoriales rectos.
- **Chips técnicos y marcos de imagen**: bordes rectos con hairline (`border`).

## Movimiento, scroll y carrusel

- **Librerías adoptadas (MIT, verificadas en GitHub API 2026-12-28):**
  - `motion` (`motion/react` con `<LazyMotion features={domAnimation} strict>` y `<MotionConfig reducedMotion="user">`).
  - `embla-carousel-react` para el carrusel táctil/arrastrable/teclado de `CaseShowcase` (con vista alternativa en cuadrícula).
- **Curva editorial unificada:** `--ease-editorial: cubic-bezier(0.22, 1, 0.36, 1)` (`EDITORIAL_EASE`).
- **Primitivas (`src/components/motion/`):** `EditorialReveal`, `EditorialRule`, `EditorialStagger`, `EditorialStaggerItem` y `EditorialTiltCard` (`viewport={{ once: true, amount: "some" }}`, solo `transform` y `opacity`).
- **Hero y scroll:** `HeroPlateParallax` (parallax vertical `useScroll`/`useTransform` + inclinación sutil con puntero fino), `EditorialMarquee` (CSS puro GPU, pausa en hover) y `ProcessTimeline` (línea de progreso vinculada al scroll).
- **Acordeones y modales:** `AnimatePresence` con altura/opacidad fluida en `ServicesIndex` y `FaqAccordion`; drawer móvil y modal de blueprints en `createPortal` con `inert`, focus-trap y `Escape`.
- **Accesibilidad:** todo movimiento respeta `@media (prefers-reduced-motion: reduce)` y `<MotionConfig reducedMotion="user">`.

## Qué evitar

- No introducir gradientes neón, sombras de color artificial, glassmorphism sobre texto ni tarjetas anidadas dentro de tarjetas.
- No añadir métricas, logos o testimonios no verificados.
- No mezclar una segunda familia serif ni colores fuera de la paleta rojo/crema/tinta.
