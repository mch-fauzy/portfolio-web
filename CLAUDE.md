# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start dev server on localhost:3000
npm run build        # Production build (also catches type errors)
npm run start        # Serve production build
npm run lint         # ESLint (flat config, Next.js core-web-vitals + typescript)
npx shadcn@latest add <component>  # Install a shadcn/ui component
```

No test runner is configured yet. `npm run build` is the primary way to verify correctness.

## Architecture

Single-page portfolio built with **Next.js 15 App Router**, **React 19**, **Tailwind CSS v4**, and **shadcn/ui** (new-york style). Deployed on Vercel.

### Data Flow

All portfolio content lives in `lib/portfolio-data.ts` — this is the single source of truth for hero metrics, experience, projects, skills, navigation items, and social links. Types are in `types/portfolio.ts` using `readonly` interfaces. To update site content, edit this one file.

App branding (name, description, URL) is driven by environment variables via `configs/config.ts`. Copy `.env.example` to `.env` for local development.

### Component Organization

```
components/
  shared/
    sections/    # Page sections (hero, about, experience, projects, skills, contact)
    header/      # SiteHeader (client component — mobile menu state)
    footer/      # SiteFooter
    theme/       # ThemeProvider + ThemeToggle (next-themes)
    navigation/  # BackToTop
    container/   # Layout wrapper
  ui/            # shadcn/ui primitives (badge, button, card, carousel, etc.)
```

### Server vs Client Components

Server Components are the default. Only use `'use client'` when the component needs state, effects, or DOM APIs. Currently client components: header (mobile menu), theme toggle, back-to-top, carousel.

### Routing

Single route at `app/(home)/page.tsx` using a route group. Navigation is anchor-based (`#about`, `#experience`, `#projects`, `#skills`, `#contact`).

### Styling

- Tailwind CSS v4 via `@tailwindcss/postcss` plugin (no `tailwind.config.ts` — config is in `styles/globals.css`)
- CSS variables for theming (light/dark via `next-themes`)
- `cn()` helper from `lib/utils.ts` (clsx + tailwind-merge) for conditional classes
- Mobile-first responsive design

## Conventions

- **Named exports only** — no default exports
- **Path alias**: `@/*` maps to project root
- **TypeScript strict mode** enabled
- **Immutability**: use `readonly` interfaces, avoid mutating data
- **No `any`**: use `unknown`, generics, or precise types
- Prefer `const` over `let`, never `var`
- Node.js >= 20.11.1 (README recommends 22.x)
