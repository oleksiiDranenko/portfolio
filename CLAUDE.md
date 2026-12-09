# Portfolio

Personal developer portfolio for **Oleksii Dranenko**, a full stack web developer (Node.js, React). The site's job is to give recruiters and potential clients a quick, credible picture of who he is, what he has done, and how to reach him.

## Design direction

- **Clean, simple, professional.** No flashy or "designed" look: no custom palettes, display fonts, gradients, or decorative load animations.
- **Use HeroUI's default theme as-is.** Don't override theme variables in `index.css` or add fonts without asking.
- Build with HeroUI components first, Tailwind utilities for layout. UI icons come from `lucide-react`. Brand/social icons come from `react-social-icons`: import `SocialIcon` from `react-social-icons/component` and register each network with a side-effect import (`import "react-social-icons/github"`) so only those icons are bundled. Inside a button-styled `<a>`, render it with `as="span"` to avoid nested links.
- **Text uses HeroUI `Typography`** and its scale (`h1`–`h6`, `body` 16px/28px, `body-sm` 14px/24px, `body-xs`; `color="muted"` for secondary text; `weight` to override), not hand-set `text-*`/`font-*` classes. When the visual type and the semantic tag differ (an `h6`-styled org name that must be an `<h3>`), keep the type and pass `render={as("h3")}` (helper in `details.tsx`). Deliberate exceptions: the hero name is `h1`, enlarged to `text-5xl` from `sm` up, the role line `body` at `text-lg` (normal text color, not muted); the 404 page's "404" is muted `h1` styling at `text-8xl sm:text-9xl` (rendered as a `<p>`; "Page not found" under it is the real `<h1>`, styled `h4`).
- Light and dark mode must both work. Use HeroUI's semantic color utilities (`bg-background`, `text-foreground`, `text-muted`, `bg-surface`, `border-separator`) instead of raw colors.

## Content facts

All basic info lives in **`apps/web/src/lib/constants.ts`**: `NAME`, `PHOTO`, `ROLE`, `LOCATION`, `EMAIL`, `SOCIALS` (GitHub, LinkedIn), the start dates, and the details data `EMPLOYMENT`, `UNIVERSITY` (both with `initials` and a `logo` imported from `src/assets/`: `connectycube.webp`, `nure.webp`, square images on white), and `EDUCATION` (`level`, `field`, `university` (points at `UNIVERSITY`), years). Components import from there; never hard-code these values in JSX. Durations are calculated live from the dates, never hard-coded.

- **Role:** full stack web developer
- **Location:** England, United Kingdom (`LOCATION`), on its own line under the hero's role: a small lucide `MapPin` icon and "England, United Kingdom" in muted `body-sm`. The role above it is `body` at `text-lg` in the normal text color (the user said the role is more important and the two must look different).
- **Contact email:** oleksiidranenko@gmail.com (`EMAIL`)
- **Commercial work started:** 18 June 2025 (`WORK_START`)
- **Profitable side project started:** 28 March 2025 (`PROJECT_START`). It's one project, still maintained: **Gift Charts** (giftcharts.com), built solo. **Never mention income or that it is profitable on the site**; if shown, only the start date and a hardcoded monthly-users number (not given yet).
- **Employment:** full stack web developer at ConnectyCube since June 2025 (current)
- **Education:** Kharkiv National University of Radio Electronics. Bachelor's in Computer Science 2022–2026 (finished); Master's in Architecture of Software Systems, 2026–present

`yearsSince()` in `src/lib/experience.ts` returns years with one decimal, **rounded down** so the site never overstates experience (e.g. "1.4 years").

## Current state

- **Layout:** every page renders inside the `Page` template (`components/layout/page.tsx`): the shared `max-w-6xl` container with `px-4 sm:px-6` gutters (narrower on mobile, on request), page padding `pt-16 sm:pt-24 pb-16`, and the document `<title>` (`title` prop, shown as "<title> · NAME"; omitted on home, which shows "NAME, ROLE"). Sections don't set their own width, gutters or top/bottom page padding, only the space between themselves. `index.html` has no meta description (the old one repeated the removed intro line) and no favicon (removed on request; an empty `data:,` icon stops `/favicon.ico` requests).
- **Navbar** (`navbar.tsx`): GitHub and LinkedIn as small icon-only tertiary links (`social-links.tsx`; **hidden in the navbar on request**: its import and usage are commented out in `navbar.tsx`; the component now lives in the hero, see below; putting them back in the navbar on mobile was tried and reverted), then the theme toggle, `fixed` in the top-right corner as plain buttons (no surface, border or shadow around them). (Earlier variants: island with socials in the corner, full-width island with the name, socials as large labelled buttons in the hero row, socials as icons next to the role line; all replaced on request.)
- **Home** (`pages/home.tsx`): the hero and the details card. From `lg` up they sit side by side in a `grid-cols-[auto_minmax(0,32rem)] justify-between gap-12` grid with `items-start` (the card is capped at 32rem and sits on the right edge, the extra space goes between them; the user asked for a narrower card where the screen allows), so the hero's top lines up with the card's top (the user asked for the card on the right; centering the hero vertically was tried and rejected, the user wants it at the top). Below `lg` the card stacks under the hero (the hero's `pb-10 sm:pb-12` gap, `lg:pb-0` when side by side).
  - **Hero** (`hero.tsx`, single column, no right-hand card): a round HeroUI `Avatar` photo (`size-20 sm:size-28`) on its own line, `gap-6` above a stack of name, role and location (the user moved it there from beside the stack, as there is plenty of vertical space). The name/role/location stack is roomy on request: 20px from name to role (`mb-3.5` under the name plus the stack's `gap-1.5`), but only 6px from role to location (the user found 12px too much there) (the user meant space inside this stack, not around the section: keep the page's top padding and the hero's `pb-10 sm:pb-12` and the column's `gap-6 lg:gap-8` before the buttons). The photo shows **only when `PHOTO` is set** in constants; there is no placeholder (an initials placeholder and later a person-icon placeholder were both removed on request), so for now the hero is just the text stack. The user may add a photo later (the user chose this layout over role-and-company, a label above the name, and a row of facts with icons). Under that, the two buttons: below `sm` they are full width and stacked with `gap-3` (the user asked; wrapping onto two cramped rows looked bad), from `sm` up side by side with `gap-2`. A large primary **Download CV** button (intentionally inert until a CV file is added) followed by a large tertiary button showing the email address itself (`copy-email-button.tsx`): press copies it (a lucide `CopyIcon`, on request instead of a mail icon, swaps to a check for 2s, text stays so the width does not change; falls back to `mailto:`), hover shows a "Copy to clipboard" `Tooltip` (300ms delay). Below `lg`, GitHub and LinkedIn (`<SocialLinks size="lg" />`) sit **above** the buttons, centered between the location and the buttons (the hero column's `gap-6` on both sides below `lg`, `lg:gap-8`, as the user asked; `gap-8` either side was too much, `gap-4` to the buttons looked off-center; the user asked for them on mobile there, after rejecting the navbar corner). Under the buttons (`gap-8`), **only from `lg` up** (when the card sits beside the hero), GitHub and LinkedIn as large icon-only tertiary links: `<SocialLinks size="lg" />` (24px icons in `lg` buttons; the default `sm` is the 18px navbar version). The user asked for them bigger there since that space is free. Earlier email placements: a big secondary button showing the full address (rejected), the navbar (rejected), an inline copy row in the old hero facts card (liked, but that card was removed).
  - **Details** (`details.tsx`), right of the hero (under it below `lg`): one card with `p-6` padding (24px, one step above HeroUI's default 16px: the user reset it to default, then asked for a bit more), two columns split by separators when the card itself is at least `@2xl` (672px) wide, via a container query on the card (so it stacks beside the hero, and is two columns under it on tablets): Experience and Education. Clean and roomy (the user asked for more breathing room: columns `@2xl:px-12`; stacked they are only `py-6` either side of the divider, as more looked too far apart; `gap-5` under the label and `pb-6` between entries (both reduced on request from `gap-8`/`pb-10`), `gap-4` logo to text, `mt-1`/`mt-3` between title, organization and date pill). **Every job and degree is the same `Entry`**: a `size-9` rounded-square HeroUI `Avatar` showing the org's `logo` from constants, with a thin `border-separator` so white logos have an edge on the white card (falls back to `initials` on a soft accent tile if a logo is missing or fails), and beside it, top-aligned, three lines: the title as the only bold line (`h6`), the linked organization under it as muted secondary text (`body-sm`, turns foreground on hover), then the dates in a neutral HeroUI `Chip` (default `md` size (12px text) with `px-3 py-1` padding: `sm` was too tight, `lg` too big, default color and variant; trial requested by the user, not yet confirmed). **Title first, organization second, for jobs and degrees alike**: the role or degree matters more than where (the user asked; company/university-first headings were rejected, the full university name was too big as a heading). **The degree title leads with the level**, "Master's in Architecture of Software Systems", because the user said the level is important and must be noticeable. **Each degree repeats its university** (the user asked; an earlier version grouped both degrees under one university heading on a dot timeline). Entries in a column are joined by a thin `bg-separator` line running from one logo down to the next. The user found a bold org name plus a bold title "overloaded": keep titles regular. External links use `ExternalLink` (small muted inline ArrowUpRight icon), normal text color with underline on hover. Accent color only on the initials fallback tiles. Column labels are muted `body-sm` in normal case (not uppercase); the experience total (`yearsSince(WORK_START)`) sits right of the Experience label in semibold `body-sm`, normal text color. **No icons (other than the org logos), colored badges or big stat numbers** (tried and rejected as "vibecoded"). (An earlier attempt at putting this card right of the hero was rejected, but the user has since chosen the current side-by-side layout.)
- **Removed on request, for now:** the projects section (Gift Charts; both a detailed and a compact version were tried), the skills column in the details card and the hero's `INTRO` description line, the hero's facts card with its "More details" scroll arrows (its content merged into the details card).
- **No footer** (removed on purpose).
- **Pages:** only the home page (`/`) and a not-found page for any other path. Add new routes in `src/App.tsx` with one file per page in `src/pages/`, each wrapped in `<Page>`.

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
