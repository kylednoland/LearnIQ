# Copilot Instructions for LearnIQ

## Build & Run

```bash
npm run dev          # Start Next.js dev server on localhost:3000
npm run build        # Production build
npm run lint         # ESLint (Next.js config)
npm run mcp          # Start MCP server (stdio transport)
```

There are no tests configured in this project.

## Architecture

LearnIQ is a Next.js 16 App Router application (React 19, TypeScript) with a companion MCP server. Both share the same `lib/` layer.

### Two entry points, one shared core

- **Web app** (`app/`): Next.js pages that call API routes (`app/api/`), which delegate to `lib/`.
- **MCP server** (`mcp-server/`): Standalone stdio process that also delegates to `lib/`. It has its own `tsconfig.json` targeting CommonJS/ES2020 (vs the main app's ESNext/bundler config).

The `lib/` directory is the single source of truth for business logic:

- `types.ts` — All shared TypeScript interfaces (`Profile`, `Skill`, `CatalogModule`, `LearningPath`, `TrendingTopic`)
- `store.ts` — Reads/writes JSON files in `data/` (profile.json, skills.json). No database.
- `catalog.ts` — Client for the Microsoft Learn Catalog API (public, no auth required)
- `skills-catalog.ts` — Static skill catalog with category mappings and related-skill suggestions

### Data flow

API routes and MCP tool handlers are thin wrappers. They call the same `lib/` functions:
- `store.ts` for profile/skills CRUD
- `catalog.ts` for learning path generation and trending topics

### MCP server structure

- `tools.ts` — Tool definitions with Zod input schemas
- `handlers.ts` — `handleTool()` switch that dispatches to `lib/` functions
- `index.ts` — Registers tools on `McpServer` and connects via `StdioServerTransport`

## Key Conventions

- **Path alias**: Use `@/` to import from project root (e.g., `@/lib/store`, `@/components/Navbar`).
- **Client components**: Pages that use hooks or browser APIs must have `"use client"` at the top. Layout and server components do not.
- **Styling**: Tailwind CSS 4 via `@tailwindcss/postcss` plugin — no `tailwind.config` file. Dark mode uses the `dark:` variant with class-based toggling managed by `ThemeProvider`.
- **API routes**: Use Next.js Route Handlers (`app/api/*/route.ts`) exporting `GET`, `POST`, `PUT`, `DELETE` functions that return `NextResponse.json()`.
- **Data storage**: Local JSON files in `data/` (gitignored). No database, no environment variables needed.
- **No secrets**: This project uses zero API keys. The Microsoft Learn Catalog API is public. See `SECURITY.md` before adding any external service.
- **MCP tool schemas**: Defined with Zod in `mcp-server/tools.ts`. When adding a new tool, add the schema there and the handler in `handlers.ts`.
