# Skill 18 — `devops-engineering` (v3.0)

- **Objetivo**: Cerrar el riesgo de etiquetas flotantes (`@v4`) en CI fijando acciones de terceros a SHA inmutables reales (según `estandares/08-git-entregas.md`).
- **Archivos revisados**: `.github/workflows/ci.yml`, `README.md`, `package.json`, `.editorconfig`.
- **Hallazgos**: **Media (`CI-SHA`)** — `actions/checkout@v4` y `actions/setup-node@v4` usaban etiquetas mutables.
- **Gravedad**: Media (seguridad de cadena de suministro).
- **Cambios realizados**: Fijadas ambas acciones a los SHAs reales consultados vía GitHub API:
  - `actions/checkout@11d5960a326750d5838078e36cf38b85af677262 # v4`
  - `actions/setup-node@49933ea5288caeca8642d1e84afbd3f7d6820020 # v4`
- **Archivos modificados**: `.github/workflows/ci.yml`, `engineering/reports/skills/18-devops-engineering.md`, `engineering/SKILL_EXECUTION_TRACKER.md`.
- **Dependencias añadidas/eliminadas**: Ninguna.
- **Comandos ejecutados**: Consulta de tags reales vía `gh api repos/actions/*/git/ref/tags/v4`; verificación CI en GitHub Actions (`nyuk/mejora-integral-v3`).
- **Resultado de pruebas**: CI previo en `main` (`52311907638`) `success`; nuevo run con SHAs fijados se comprueba en Skill 20.
- **Comparación antes/después**: Etiquetas mutables `@v4` → SHAs criptográficos inmutables.
- **Pendientes**: Monitoreo/alertas post-despliegue en Vercel.
- **Riesgos**: Ninguno; las actualizaciones de acciones requerirán actualizar el SHA (se puede evaluar Renovate/Dependabot).
- **Estado final**: `COMPLETED`
