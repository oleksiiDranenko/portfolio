# portfolio

Bun monorepo.

## Structure

```
apps/
  web/   React + TypeScript + Vite + HeroUI v3
```

## Getting started

```bash
bun install
bun dev          # runs apps/web
```

Root scripts (`build`, `lint`, `format`, `typecheck`) run across all workspaces via `bun --filter`.
To run something in a single app: `bun --filter web <script>` or `cd apps/web && bun run <script>`.

## UI

`apps/web` uses [HeroUI v3](https://heroui.com/docs/react/getting-started) (`@heroui/react` + `@heroui/styles`) on Tailwind CSS v4.
No provider is needed; components use the compound API (`<Card><Card.Header>…`).
