# captacion-web

Sitio de Rianex (Next.js 15 / App Router): web pública en castellano e inglés,
formulario de diagnóstico, blog y servidor MCP para agentes de IA, con Go High Level
como CRM y único registro de las solicitudes (sin base de datos propia).

## Desarrollo

```bash
npm install
cp .env.example .env.local   # rellenar segun docs/ADMIN-SETUP.md y docs/GHL-SETUP.md
npm run dev
```

## Comandos

| Comando | Qué hace |
|---|---|
| `npm run dev` / `build` / `start` | Ciclo normal de Next.js |
| `npm run lint` | ESLint (`next/core-web-vitals`) |
| `npm run blog` | Agente que redacta posts nuevos, como borrador (`scripts/blog-agent.ts`) |
| `npm run blog:check` | Valida los `.mdx` contra el contrato, sin escribir |
| `npm run indexnow` | Avisa a IndexNow de las URLs publicadas (tras desplegar) |

## Estructura

```
src/app/            rutas (App Router): publicas, /en (ingles), /api, /mcp
src/components/      componentes de UI, sections/ aparte
src/lib/             integraciones (GHL, scoring, i18n, consentimiento...)
src/content/blog/    posts en .mdx
scripts/             agentes y utilidades de mantenimiento (tsx)
docs/                notas internas: despliegue, GHL, generacion de videos con IA
```

## Documentación

- [`docs/BLOG.md`](docs/BLOG.md) — contrato del contenido, clusters, RSS, llms.txt e IndexNow.
- [`docs/ADMIN-SETUP.md`](docs/ADMIN-SETUP.md) — límites, analítica y despliegue (el panel de admin se quitó el 18-dic-2026).
- [`docs/GHL-SETUP.md`](docs/GHL-SETUP.md) — integración con Go High Level.
- [`docs/VIDEOS-IA.txt`](docs/VIDEOS-IA.txt) / [`docs/KLING-PROMPTS.md`](docs/KLING-PROMPTS.md) — generación de los vídeos antes/después con IA.
