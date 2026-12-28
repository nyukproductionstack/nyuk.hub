# Investigación de Repositorios GitHub — nyuk.hub (v3.0)

Fecha de consulta real: **2026-12-28**  
Fuente: API oficial de GitHub (`gh api repos/<owner>/<repo>`, solo lectura; **0 repositorios clonados o instalados**).

## Resumen

- Repositorios consultados: **84**
- Verificados con éxito: **81**
- Con error / no encontrados: **3**

## SHAs inmutables verificados para GitHub Actions

- `actions/checkout@v4` → `11d5960a326750d5838078e36cf38b85af677262`
- `actions/setup-node@v4` → `49933ea5288caeca8642d1e84afbd3f7d6820020`

## Repositorios con error o no encontrados en API

- `awesome-lists/awesome-lists` (4.1): `gh: Not Found (HTTP 404)`
- `OWASP/juice-shop` (4.3): `gh: Not Found (HTTP 404)`
- `atlassian/design-system` (4.5): `gh: Not Found (HTTP 404)`

## 4.1 Método, arquitectura y agentes

| Repositorio | Estrellas | Push | Licencia | Lenguaje | Decisión | Motivo |
| --- | ---: | --- | --- | --- | --- | --- |
| [sindresorhus/awesome](https://github.com/sindresorhus/awesome) | 559,893 | 2026-09-02 | CC0-1.0 | NONE | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [donnemartin/system-design-primer](https://github.com/donnemartin/system-design-primer) | 381,827 | 2026-09-15 | NOASSERTION | Python | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [obra/superpowers](https://github.com/obra/superpowers) | 344,830 | 2026-12-25 | MIT | Shell | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [anthropics/skills](https://github.com/anthropics/skills) | 213,004 | 2026-12-22 | NONE | Python | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [github/spec-kit](https://github.com/github/spec-kit) | 157,349 | 2026-12-24 | MIT | Python | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [agentsmd/agents.md](https://github.com/agentsmd/agents.md) | 26,252 | 2026-09-10 | MIT | TypeScript | **ADOPTAR** | AGENTS.md ya presente en el repositorio |

## 4.10 SEO, frontend y producción

| Repositorio | Estrellas | Push | Licencia | Lenguaje | Decisión | Motivo |
| --- | ---: | --- | --- | --- | --- | --- |
| [react/react](https://github.com/react/react) | 251,679 | 2026-12-25 | MIT | JavaScript | **ADOPTAR** | Runtime UI actual del proyecto (v19.3.1; redirigido desde `facebook/react`) |
| [vercel/next.js](https://github.com/vercel/next.js) | 144,156 | 2026-12-28 | MIT | JavaScript | **ADOPTAR** | Framework actual del proyecto (v16.5.3) |
| [renovatebot/renovate](https://github.com/renovatebot/renovate) | 23,668 | 2026-12-28 | AGPL-3.0 | TypeScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [11ty/buildawesome](https://github.com/11ty/buildawesome) | 20,109 | 2026-12-25 | MIT | JavaScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [changesets/changesets](https://github.com/changesets/changesets) | 12,643 | 2026-12-27 | MIT | TypeScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |

## 4.2 Código limpio y arquitectura

| Repositorio | Estrellas | Push | Licencia | Lenguaje | Decisión | Motivo |
| --- | ---: | --- | --- | --- | --- | --- |
| [airbnb/javascript](https://github.com/airbnb/javascript) | 148,031 | 2026-04-16 | MIT | JavaScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [goldbergyoni/nodebestpractices](https://github.com/goldbergyoni/nodebestpractices) | 105,814 | 2026-06-15 | CC-BY-SA-4.0 | Dockerfile | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [ryanmcdermott/clean-code-javascript](https://github.com/ryanmcdermott/clean-code-javascript) | 94,643 | 2024-07-29 | MIT | JavaScript | **REFERENCIA** | Principios aplicados en refactorizaciones |
| [pmndrs/zustand](https://github.com/pmndrs/zustand) | 59,177 | 2026-12-27 | MIT | TypeScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [prettier/prettier](https://github.com/prettier/prettier) | 52,872 | 2026-12-28 | MIT | JavaScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [alan2207/bulletproof-react](https://github.com/alan2207/bulletproof-react) | 36,156 | 2026-05-14 | MIT | TypeScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [eslint/eslint](https://github.com/eslint/eslint) | 27,835 | 2026-12-28 | MIT | JavaScript | **ADOPTAR** | Ya instalado en el proyecto (v9.39.5) |
| [biomejs/biome](https://github.com/biomejs/biome) | 26,595 | 2026-12-28 | Apache-2.0 | Rust | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [webpro-nl/knip](https://github.com/webpro-nl/knip) | 12,920 | 2026-12-27 | ISC | TypeScript | **EVALUAR** | Útil cuando el repo supere ~100 archivos |
| [sverweij/dependency-cruiser](https://github.com/sverweij/dependency-cruiser) | 7,583 | 2026-12-27 | MIT | JavaScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |

## 4.3 Seguridad

| Repositorio | Estrellas | Push | Licencia | Lenguaje | Decisión | Motivo |
| --- | ---: | --- | --- | --- | --- | --- |
| [OWASP/CheatSheetSeries](https://github.com/OWASP/CheatSheetSeries) | 34,676 | 2026-12-28 | CC-BY-SA-4.0 | JavaScript | **REFERENCIA** | Guía aplicada en cabeceras HTTP, sanitización y JSON-LD |
| [gitleaks/gitleaks](https://github.com/gitleaks/gitleaks) | 32,210 | 2026-12-09 | MIT | Go | **EVALUAR** | Recomendado para CI si el repo crece o suma secretos |
| [trufflesecurity/trufflehog](https://github.com/trufflesecurity/trufflehog) | 30,397 | 2026-12-28 | AGPL-3.0 | Go | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [shieldfy/API-Security-Checklist](https://github.com/shieldfy/API-Security-Checklist) | 23,398 | 2026-12-28 | MIT | NONE | **REFERENCIA** | Referencia documental para futuras APIs |
| [semgrep/semgrep](https://github.com/semgrep/semgrep) | 18,565 | 2026-12-28 | LGPL-2.1 | C | **EVALUAR** | Recomendado para CI al añadir backend/auth |
| [zaproxy/zaproxy](https://github.com/zaproxy/zaproxy) | 16,590 | 2026-12-28 | Apache-2.0 | Java | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [anchore/grype](https://github.com/anchore/grype) | 13,557 | 2026-12-25 | Apache-2.0 | Go | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [DependencyTrack/dependency-track](https://github.com/DependencyTrack/dependency-track) | 4,675 | 2026-12-28 | Apache-2.0 | Java | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [OWASP/ASVS](https://github.com/OWASP/ASVS) | 3,939 | 2026-12-08 | CC-BY-SA-4.0 | HTML | **REFERENCIA** | Criterios de verificación de seguridad |
| [express-rate-limit/express-rate-limit](https://github.com/express-rate-limit/express-rate-limit) | 3,323 | 2026-12-24 | MIT | TypeScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [OWASP/NodeGoat](https://github.com/OWASP/NodeGoat) | 2,096 | 2024-06-15 | Apache-2.0 | HTML | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |

## 4.4 APIs, backend y bases de datos

| Repositorio | Estrellas | Push | Licencia | Lenguaje | Decisión | Motivo |
| --- | ---: | --- | --- | --- | --- | --- |
| [public-apis/public-apis](https://github.com/public-apis/public-apis) | 506,801 | 2026-12-27 | MIT | Python | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [supabase/supabase](https://github.com/supabase/supabase) | 116,549 | 2026-12-28 | Apache-2.0 | TypeScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [axios/axios](https://github.com/axios/axios) | 109,624 | 2026-12-28 | MIT | JavaScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [nestjs/nest](https://github.com/nestjs/nest) | 77,514 | 2026-12-28 | MIT | TypeScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [expressjs/express](https://github.com/expressjs/express) | 69,951 | 2026-12-01 | MIT | JavaScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [prisma/orm](https://github.com/prisma/orm) | 47,779 | 2026-12-28 | Apache-2.0 | TypeScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [colinhacks/zod](https://github.com/colinhacks/zod) | 44,738 | 2026-12-23 | MIT | TypeScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [trpc/trpc](https://github.com/trpc/trpc) | 41,138 | 2026-12-28 | MIT | TypeScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [fastify/fastify](https://github.com/fastify/fastify) | 37,577 | 2026-12-28 | MIT | JavaScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [swagger-api/swagger-ui](https://github.com/swagger-api/swagger-ui) | 29,130 | 2026-12-24 | Apache-2.0 | JavaScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [microsoft/api-guidelines](https://github.com/microsoft/api-guidelines) | 23,369 | 2026-10-30 | NOASSERTION | NONE | **REFERENCIA** | Estándar REST futuro (licencia NOASSERTION) |
| [openapi-ts/openapi-typescript](https://github.com/openapi-ts/openapi-typescript) | 8,453 | 2026-11-29 | MIT | TypeScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |

## 4.5 UX/UI, diseño y sistemas visuales

| Repositorio | Estrellas | Push | Licencia | Lenguaje | Decisión | Motivo |
| --- | ---: | --- | --- | --- | --- | --- |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 174,391 | 2026-12-27 | MIT | Python | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 147,611 | 2026-12-21 | MIT | NONE | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | 134,460 | 2026-12-28 | MIT | JavaScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 132,004 | 2026-12-28 | Apache-2.0 | Rust | **REFERENCIA** | Única guía principal de diseño UX/UI (sin instalar) |
| [shadcn-ui/ui](https://github.com/shadcn-ui/ui) | 131,841 | 2026-12-28 | MIT | TypeScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [storybookjs/storybook](https://github.com/storybookjs/storybook) | 92,112 | 2026-12-28 | MIT | TypeScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [saadeghi/daisyui](https://github.com/saadeghi/daisyui) | 43,292 | 2026-12-10 | MIT | JavaScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | 36,465 | 2026-12-11 | NONE | JavaScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [tailwindlabs/headlessui](https://github.com/tailwindlabs/headlessui) | 28,878 | 2026-04-13 | MIT | TypeScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [radix-ui/primitives](https://github.com/radix-ui/primitives) | 19,890 | 2026-12-28 | MIT | TypeScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [adobe/react-spectrum](https://github.com/adobe/react-spectrum) | 16,180 | 2026-12-27 | Apache-2.0 | TypeScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [mui/base-ui](https://github.com/mui/base-ui) | 11,766 | 2026-12-28 | MIT | TypeScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [argyleink/open-props](https://github.com/argyleink/open-props) | 5,639 | 2026-12-28 | MIT | HTML | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [primer/react](https://github.com/primer/react) | 3,963 | 2026-12-27 | MIT | TypeScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |

## 4.6 Diseño genérico y patrones de IA

| Repositorio | Estrellas | Push | Licencia | Lenguaje | Decisión | Motivo |
| --- | ---: | --- | --- | --- | --- | --- |
| [blader/humanizer](https://github.com/blader/humanizer) | 85,247 | 2026-12-24 | MIT | Python | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [funboy322/avoid-ai-design](https://github.com/funboy322/avoid-ai-design) | 200 | 2026-12-22 | MIT | JavaScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [LeonardNJU/code-humanizer](https://github.com/LeonardNJU/code-humanizer) | 119 | 2026-07-26 | MIT | NONE | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [dabit3/deslop](https://github.com/dabit3/deslop) | 39 | 2026-02-13 | NONE | JavaScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |

## 4.7 Animación, scroll y efectos visuales

| Repositorio | Estrellas | Push | Licencia | Lenguaje | Decisión | Motivo |
| --- | ---: | --- | --- | --- | --- | --- |
| [juliangarnier/anime](https://github.com/juliangarnier/anime) | 76,638 | 2026-12-16 | MIT | JavaScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits) | 55,251 | 2026-12-26 | NOASSERTION | JavaScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [motiondivision/motion](https://github.com/motiondivision/motion) | 37,578 | 2026-12-27 | MIT | TypeScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [airbnb/lottie-web](https://github.com/airbnb/lottie-web) | 33,513 | 2025-09-01 | MIT | JavaScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [greensock/GSAP](https://github.com/greensock/GSAP) | 33,242 | 2026-11-04 | NONE | JavaScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [michalsnik/aos](https://github.com/michalsnik/aos) | 28,050 | 2024-03-26 | MIT | JavaScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [magicuidesign/magicui](https://github.com/magicuidesign/magicui) | 24,617 | 2026-12-28 | MIT | MDX | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [darkroomengineering/lenis](https://github.com/darkroomengineering/lenis) | 18,064 | 2026-12-28 | MIT | TypeScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [theatre-js/theatre](https://github.com/theatre-js/theatre) | 13,462 | 2024-08-14 | Apache-2.0 | TypeScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [14islands/r3f-scroll-rig](https://github.com/14islands/r3f-scroll-rig) | 997 | 2026-12-27 | MIT | TypeScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |

## 4.8 3D y gráficos interactivos

| Repositorio | Estrellas | Push | Licencia | Lenguaje | Decisión | Motivo |
| --- | ---: | --- | --- | --- | --- | --- |
| [mrdoob/three.js](https://github.com/mrdoob/three.js) | 123,173 | 2026-12-28 | MIT | JavaScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [pmndrs/react-three-fiber](https://github.com/pmndrs/react-three-fiber) | 34,737 | 2026-12-08 | MIT | TypeScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |

## 4.9 Testing, accesibilidad y rendimiento

| Repositorio | Estrellas | Push | Licencia | Lenguaje | Decisión | Motivo |
| --- | ---: | --- | --- | --- | --- | --- |
| [microsoft/playwright](https://github.com/microsoft/playwright) | 103,695 | 2026-12-28 | Apache-2.0 | TypeScript | **EVALUAR** | E2E futuro (no instalado sin aprobación de binarios) |
| [cypress-io/cypress](https://github.com/cypress-io/cypress) | 51,128 | 2026-12-28 | MIT | TypeScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [GoogleChrome/lighthouse](https://github.com/GoogleChrome/lighthouse) | 31,451 | 2026-12-24 | Apache-2.0 | JavaScript | **EVALUAR** | Medición CWV tras despliegue en Vercel |
| [vitest-dev/vitest](https://github.com/vitest-dev/vitest) | 17,703 | 2026-12-28 | MIT | TypeScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
| [GoogleChrome/web-vitals](https://github.com/GoogleChrome/web-vitals) | 8,730 | 2026-11-12 | Apache-2.0 | JavaScript | **EVALUAR** | Telemetría RUM opcional post-despliegue |
| [dequelabs/axe-core](https://github.com/dequelabs/axe-core) | 8,093 | 2026-12-24 | MPL-2.0 | HTML | **EVALUAR** | Auditoría a11y automática futura en CI |
| [pa11y/pa11y](https://github.com/pa11y/pa11y) | 4,618 | 2026-12-26 | LGPL-3.0 | JavaScript | **DESCARTAR** | No requerido por el stack/alcance actual (evita duplicidad o sobrepeso) |
