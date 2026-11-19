# Portfolio

Personal developer portfolio for **Oleksii Dranenko**, a full stack web developer (Node.js, React). The site's job is to give recruiters and potential clients a quick, credible picture of who he is, what he has done, and how to reach him.

## Design direction

- **Clean, simple, professional.** No flashy or "designed" look: no custom palettes, display fonts, gradients, or decorative load animations.
- **Use HeroUI's default theme as-is.** Don't override theme variables in `index.css` or add fonts without asking.
- Build with HeroUI components first, Tailwind utilities for layout. UI icons come from `lucide-react`. Brand/social icons come from `react-social-icons`: import `SocialIcon` from `react-social-icons/component` and register each network with a side-effect import (`import "react-social-icons/github"`) so only those icons are bundled. Inside a button-styled `<a>`, render it with `as="span"` to avoid nested links.
- Light and dark mode must both work. Use HeroUI's semantic color utilities (`bg-background`, `text-foreground`, `text-muted`, `bg-surface`, `border-separator`) instead of raw colors.

## Content facts

All basic info lives in **`apps/web/src/lib/constants.ts`**: `NAME`, `ROLE`, `INTRO`, `EMAIL`, `SOCIALS` (GitHub, LinkedIn), the start dates, and the details data `EMPLOYMENT`, `UNIVERSITY`, `EDUCATION` (`level`, `field`, years) and `SKILLS` (`name`, optional `tools`). Components import from there; never hard-code these values in JSX. Durations are calculated live from the dates, never hard-coded.

- **Role:** full stack web developer
- **Contact email:** oleksiidranenko@gmail.com (`EMAIL`)
- **Commercial work started:** 18 June 2025 (`WORK_START`)
- **Profitable side project started:** 28 March 2025 (`PROJECT_START`). It's one project, still maintained: **Gift Charts** (giftcharts.com), built solo. **Never mention income or that it is profitable on the site**; if shown, only the start date and a hardcoded monthly-users number (not given yet).
- **Employment:** full stack web developer at ConnectyCube since June 2025 (current)
- **Education:** Kharkiv National University of Radio Electronics. Bachelor's in Computer Science 2022–2026 (finished); Master's in Architecture of Software Systems, 2026–present

`yearsSince()` in `src/lib/experience.ts` returns years with one decimal, **rounded down** so the site never overstates experience (e.g. "1.4 years").

## Current state

- **Layout:** everything sits in a shared `max-w-6xl px-6` container, left-aligned (not centered in the viewport).
- **Navbar** (`navbar.tsx`): only the theme toggle, `fixed` in the top-right corner as a plain button (no surface, border or shadow around it). GitHub and LinkedIn are not in it; they live in the hero. (Earlier variants: island with socials in the corner, full-width island with the name; both replaced on request.)
- **Home:** the hero, then the details card.
  - **Hero** (`hero.tsx`, single column, no right-hand card): name, role, `INTRO` line, then a row with a large primary **Download CV** button (intentionally inert until a CV file is added) followed by, in this order, a large tertiary button showing the email address itself (`copy-email-button.tsx`): press copies it (mail icon swaps to a check for 2s, text stays so the width does not change; falls back to `mailto:`), hover shows a "Copy to clipboard" `Tooltip` (300ms delay), then GitHub and LinkedIn as large tertiary link buttons (`social-links.tsx`). Earlier email placements: a big secondary button showing the full address (rejected), the navbar (rejected), an inline copy row in the old hero facts card (liked, but that card was removed).
  - **Details** (`details.tsx`), directly under the hero: one full-width card (`p-6 sm:p-8`), three columns on `md+` split by separators (stacked below). Plain text only, clean and roomy: small muted column labels; Experience (total `yearsSince(WORK_START)` on the right of the label; role, company link, start – Present), Education (field as the title, "Master's · 2026 – Present" under it, university once at the bottom, linking to nure.ua/en; both external links use `ExternalLink`, which adds a small inline ArrowUpRight icon so they read as clickable) and Skills (a plain list: name in medium weight, frameworks muted after a "·"). Experience and Education entries sit on a minimal timeline (`Entry` in a `Timeline`: small dot, filled for current and hollow for finished, joined by a thin `bg-separator` line); the user explicitly likes this. **No icons, colored badges or big stat numbers** (tried and rejected as "vibecoded"). (Putting this card in the hero's right column was also rejected.)
- **Removed on request, for now:** the projects section (Gift Charts; both a detailed and a compact version were tried), the hero's facts card with its "More details" scroll arrows (its content merged into the details card).
- **No footer** (removed on purpose).
- **Pages:** only the home page (`/`) and a not-found page for any other path. Add new routes in `src/App.tsx` with one file per page in `src/pages/`.

## Repo layout

Bun workspaces monorepo. Only one app for now.

```
apps/web/                  Vite + React 19 + TypeScript + Tailwind v4 + HeroUI v3
  src/App.tsx              router (react-router v8, createBrowserRouter)
  src/components/layout/   root layout (navbar + <Outlet/>) and navbar
  src/components/sections/ page sections (hero, details)
  src/pages/               one file per route
  src/lib/                 constants.ts (basic info), experience.ts (duration maths)
.claude/skills/            project skills: heroui-react, frontend-design
```

## Commands

Run from the repo root:

```bash
bun install
bun dev          # apps/web on http://localhost:8080
bun run build    # tsc -b + vite build
bun run lint
bun run format
```

Use `bun`, not npm/yarn/pnpm. Add dependencies inside the app: `cd apps/web && bun add <pkg>`.

## HeroUI v3 notes

- v3 only. **No provider**, compound components (`<Card><Card.Header>`), `onPress` instead of `onClick`.
- CSS order in `src/index.css`: `@import "tailwindcss";` then `@import "@heroui/styles";`.
- To style a link as a button, use `buttonVariants({ variant, size, isIconOnly })` on an `<a>`.
- Theme: `useTheme` from `@heroui/react` (in `theme-switcher.tsx`, the only theme controller). It stores the choice under the `heroui-theme` localStorage key. An inline script in `index.html` applies the same key before first paint, so keep the two in sync.
- Check the docs before using a component you haven't used here yet: the `heroui-react` skill, the `heroui-react` MCP server, or `https://heroui.com/docs/react/components/<name>.mdx`.

## Deployment note

The app is a client-side SPA. The host must rewrite all paths to `index.html`, or deep links like `/projects` will 404 on refresh.
