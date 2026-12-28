# Auditoría de Dependencias — nyuk.hub

Fecha: 2026-12-28

## 1. Resultado de `npm audit`

- **Estado**: `found 0 vulnerabilities` (criticas: 0, altas: 0, moderadas: 0, bajas: 0).

## 2. Dependencias de producción

| Paquete | Versión | Uso real | Estado |
| --- | --- | --- | --- |
| `next` | `^16.5.3` | Framework principal | Necesaria |
| `react` | `^19.3.1` | Runtime UI | Necesaria |
| `react-dom` | `^19.3.1` | Renderizado DOM y `createPortal` | Necesaria |
| `lucide-react` | `^1.96.0` | Iconos UI en toda la app | Necesaria |

## 3. Dependencias de desarrollo

| Paquete | Versión | Última disponible (`npm outdated`) | Estado |
| --- | --- | --- | --- |
| `@tailwindcss/postcss` | `^4.3.5` | `4.3.5` | Actualizada |
| `tailwindcss` | `^4.3.5` | `4.3.5` | Actualizada |
| `postcss` | `^8.5.35` | `8.5.35` | Actualizada |
| `eslint` | `^9.39.5` | `10.17.0` | Mantener en v9 (compatibilidad con `eslint-config-next 16.5.3`) |
| `eslint-config-next` | `^16.5.3` | `16.5.3` | Actualizada |
| `typescript` | `^6.0.3` | `7.1.2` | Mantener en v6 (sin autorización para salto mayor) |
| `@types/node` | `^26.6.12` | `26.6.12` | Actualizada |
| `@types/react` | `^19.3.4` | `19.3.4` | Actualizada |
| `@types/react-dom` | `^19.3.0` | `19.3.0` | Actualizada |

## 4. Política de nuevas dependencias

- No se instala ninguna dependencia sin necesidad real verificada, revisión de licencia y fijación de versión.
- Para pruebas (Skill 17) se usará el test runner nativo de Node.js (`node:test` + `node:assert/strict`) si cubre lógica sin añadir paquetes, evitando riesgo innecesario de red/instalación; solo se solicitará permiso si se requiere instalar Playwright/Vitest/axe-core.
