# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start dev server on localhost:3000
npm run build        # Production build (also catches type errors)
npm run start        # Serve production build
npm run lint         # ESLint (flat config, Next.js core-web-vitals + typescript)
npx shadcn@latest add <component>  # Install a shadcn/ui component (installs to shared/components/ui/)
rm -rf .next && npm run build     # Clean build (fixes stale cache errors like "Cannot find module './611.js'")
```

No test runner is configured yet. `npm run build` is the primary way to verify correctness.

## Environment Variables

Copy `.env.example` to `.env` for local development. All variables have sensible defaults.

| Variable | Purpose |
|----------|---------|
| `APP_NAME` | Site metadata title |
| `APP_DESCRIPTION` | Site metadata description |
| `APP_URL` | Canonical URL (for metadata) |
| `APP_HEADER_NAME` | Display name in site header |
| `APP_FOOTER_NAME` | Display name in site footer |

## Architecture

Single-page portfolio built with **Next.js 15 App Router**, **React 19**, **Tailwind CSS v4**, and **shadcn/ui** (new-york style). Deployed on Vercel.

### Data Flow

Each feature owns its data in `features/*/constants/` with types in `features/*/types/`. Shared navigation data lives in `shared/constants/`. To update site content, edit the constants file for the relevant feature.

App branding (name, description, URL) is driven by environment variables via `shared/lib/config.ts`. Copy `.env.example` to `.env` for local development.

### Component Organization

```
features/           # One folder per domain section
  hero/             # components/, constants/, types/
  about/
  experience/       # Has 2 components (section, timeline-card)
  projects/         # Has 4 components (section, card, compact-card, carousel)
  skills/
  contact/
shared/
  components/
    ui/             # shadcn/ui primitives (badge, button, card, carousel)
    (app-level)     # site-header, site-footer, back-to-top, section-badge, container, scroll-reveal
  constants/        # Navigation data (navItems, socialLinks)
  hooks/            # useScrollReveal, useCountUp (Intersection Observer + rAF)
  lib/              # Configured instances (appConfig)
  utils/            # Pure utilities (cn)
  types/            # Shared types (navigation, component props)
```

### Server vs Client Components

Server Components are the default. Only use `'use client'` when the component needs state, effects, or DOM APIs. Currently client components: site-header (mobile menu), hero-section (animations), timeline-card (expand/collapse), project-card, project-carousel, back-to-top, scroll-reveal.

### Routing

Single route at `app/(home)/page.tsx` using a route group. Navigation is anchor-based (`#about`, `#experience`, `#projects`, `#skills`, `#contact`).

### Styling

- Tailwind CSS v4 via `@tailwindcss/postcss` plugin (no `tailwind.config.ts` — config is in `styles/globals.css`)
- **Gotcha**: Tailwind v4 has no `tailwind.config.ts`. Theme tokens are defined via `@theme inline` in `styles/globals.css`. Don't create a config file.
- **Dark-only theme** — no light/dark toggle. `<html className="dark">` is hardcoded in `app/layout.tsx`. No `next-themes`.
- Color accent: electric orange (`--primary: 24 100% 50%` / `#ff6400`)
- Three font families: `font-sans` (Geist Sans), `font-mono` (Geist Mono), `font-display` (Syne — display headings)
- All fonts loaded via `next/font/google` in `app/layout.tsx`
- `cn()` helper from `shared/utils/cn.ts` (clsx + tailwind-merge) for conditional classes
- Mobile-first responsive design

## Conventions

- **Conditional rendering**: use ternary `condition ? <X /> : null`, not `&&`
- **Named exports only** — no default exports
- **Path alias**: `@/*` maps to project root
- **TypeScript strict mode** enabled
- **Immutability**: use `readonly` interfaces, avoid mutating data
- **No `any`**: use `unknown`, generics, or precise types
- Prefer `const` over `let`, never `var`
- Node.js >= 20.11.1 (README recommends 22.x)
- **Pattern B unidirectional flow**: `shared/ → features/ → app/`. No cross-feature imports.
