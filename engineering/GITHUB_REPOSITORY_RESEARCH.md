# Investigación de Repositorios y Biblioteca Nyuk Hub — nyuk.hub

Fecha: 2026-12-28
Fuentes:
- Biblioteca oficial `nyuk-hub-web` (`nyuk-hub-web_(1).zip`: `AGENTS.md`, `estandares/01..08.md`, `checklists/`, `catalogo/repos.json`).
- Consulta directa de solo lectura a `https://api.github.com/repos/<owner>/<repo>` (sin clonar ni instalar nada).

## 1. Ranking verificado de los repos del catálogo (GitHub API, 2026-12-28)

| Área | Repositorio | Estrellas | Licencia | Último push | Decisión en `nyuk.hub` |
| --- | --- | ---: | --- | --- | --- |
| Diseño UX/UI (principal) | `pbakaus/impeccable` | 131,992 | Apache-2.0 | 2026-12-28 | **Referencia principal de criterio** (sin instalar; una sola skill de diseño para evitar reglas contradictorias) |
| Pruebas E2E | `microsoft/playwright` | 103,692 | Apache-2.0 | 2026-12-28 | No instalado (sin permiso para bajar binarios); se verifica en navegador real integrado + tests HTTP |
| Código limpio | `ryanmcdermott/clean-code-javascript` | 94,643 | MIT | 2024-07-29 | Guía conceptual aplicada manualmente en Skills 02–03 |
| Animación / UI | `DavidHDev/react-bits` | 55,246 | NOASSERTION | 2026-12-26 | Descartado (no encaja con estética editorial sobria; licencia no estándar) |
| Validación | `colinhacks/zod` | 44,738 | MIT | 2026-12-23 | Descartado por ahora (sin APIs/formularios; validación TS nativa evita bundle extra) |
| Animación | `motiondivision/motion` | 37,577 | MIT | 2026-12-27 | Descartado por ahora (CSS + `prefers-reduced-motion` cubren las microinteracciones según `estandares/06`) |
| Revisión UI | `vercel-labs/agent-skills` | 36,466 | `null` | 2026-12-11 | No instalado (se usa `react-best-practices` local del plugin Vercel) |
| Seguridad | `OWASP/CheatSheetSeries` | 34,675 | CC-BY-SA-4.0 | 2026-12-28 | **Adoptado como guía** (Skill 11: headers HTTP, sanitización URLs, JSON-LD seguro) |
| Secretos | `gitleaks/gitleaks` | 32,210 | MIT | 2026-12-09 | Recomendado para CI futuro; en este entorno se ejecuta escaneo local regex/git |
| Linter/formatter | `biomejs/biome` | 26,594 | Apache-2.0 | 2026-12-28 | Descartado (ESLint 9 + `eslint-config-next` ya operan limpios) |
| Animación / UI | `magicuidesign/magicui` | 24,618 | MIT | 2026-12-28 | Descartado (riesgo de aspecto genérico según `estandares/05`) |
| Seguridad API | `shieldfy/API-Security-Checklist` | 23,398 | MIT | 2026-12-28 | Referencia documental para Skill 12 (sin APIs propias actualmente) |
| Diseño REST | `microsoft/api-guidelines` | 23,369 | NOASSERTION | 2026-10-30 | Referencia documental para futuras APIs (RFC 9457 / `estandares/03`) |
| SAST | `semgrep/semgrep` | 18,565 | LGPL-2.1 | 2026-12-28 | Recomendado para CI si el proyecto incorpora backend/auth |
| Tests unitarios | `vitest-dev/vitest` | 17,702 | MIT | 2026-12-28 | Alternativa nativa: `node:test` + `node:assert/strict` en Node 26 (0 deps nuevas) |
| Código muerto | `webpro-nl/knip` | 12,920 | ISC | 2026-12-27 | No instalado (auditoría manual + TS `strict` en 30 archivos) |
| Accesibilidad | `dequelabs/axe-core` | 8,092 | MPL-2.0 | 2026-12-24 | No instalado (revisión manual + chequeos DOM/contraste WCAG 2.2 AA) |
| Rastro IA (nicho) | `LeonardNJU/code-humanizer` | 119 | MIT | 2026-07-26 | Descartado (baja adopción / nicho) |
| Rastro IA (nicho) | `dabit3/deslop` | 39 | `null` | 2026-02-13 | Descartado (baja adopción / sin licencia) |

## 2. Repositorios citados en `catalogo/repos.json` no consultados por API en esta sesión

Se conservan como referencia histórica del archivo subido (cifras NO re-verificadas por API aquí): `airbnb/javascript`, `goldbergyoni/nodebestpractices`, `public-apis/public-apis`, `donnemartin/system-design-primer`, `obra/superpowers`, `anthropics/skills`, `blader/humanizer`, `nextlevelbuilder/ui-ux-pro-max-skill`, `Leonxlnx/taste-skill`, `shadcn-ui/ui`, `VoltAgent/awesome-design-md`, `juliangarnier/anime`, `greensock/GSAP`, `darkroomengineering/lenis`.

## 3. Estándares adoptados de `nyuk-hub-web`

- `estandares/01-codigo.md` → Skills 02, 03
- `estandares/02-seguridad.md` → Skill 11
- `estandares/03-apis.md` → Skill 12
- `estandares/04-ux-ui.md` → Skills 04, 05, 07, 16
- `estandares/05-diseno-y-texto-sin-genericos.md` → Skill 06
- `estandares/06-animacion-scroll.md` → Skills 08, 10
- `estandares/07-pruebas-rendimiento.md` → Skills 14, 17
- `estandares/08-git-entregas.md` → Skill 18, commits por skill y flujo en `nyuk/mejora-integral`
- `checklists/lanzamiento.md` y `checklists/pull-request.md` → Skills 19, 20
