# Piné UI Monorepo

Monorepo for **Piné UI** (`@risewise/pine-ui`), a lightweight, accessible, minimalist React UI component library built on `@base-ui/react`, Tailwind CSS, and CVA.

## Workspace Structure

```txt
pine-ui/
├─ packages/
│  └─ ui/           # @risewise/pine-ui (v0.1.0) — component library, theme.css, Storybook, Vitest
├─ apps/
│  ├─ docs/         # @pine/docs — Next.js App Router documentation site (port 3000)
│  └─ playground/   # @pine/playground — visual testing sandbox (port 3001)
├─ pnpm-workspace.yaml
└─ package.json
```

## Development Workflow

```bash
# Install all workspace dependencies
pnpm install

# Build @risewise/pine-ui library
pnpm build:ui

# Run documentation site (http://localhost:3000)
pnpm dev:docs

# Run visual playground (http://localhost:3001)
pnpm dev:playground

# Run Storybook (http://localhost:6006)
pnpm storybook

# Run tests and typecheck across all workspaces
pnpm test
pnpm typecheck
```

## Versioning & Publishing

- Stay on `0.x.x` (starting from `0.1.0`) while component APIs and theme tokens evolve.
- Test locally in `apps/playground` and `apps/docs` using `"@risewise/pine-ui": "workspace:*"`.
- Publish to npm only when components and tokens are stable:

```bash
pnpm publish:ui
```

Once published, install in production projects with:

```bash
pnpm add @risewise/pine-ui @base-ui/react lucide-react
```
