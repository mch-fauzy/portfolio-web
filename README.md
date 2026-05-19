# Muchamad Fauzy Portfolio

Personal portfolio built with **Next.js 15 App Router**, **Tailwind CSS v4**, and **Shadcn UI**. The site highlights production work and showcases backend strengths while providing a polished front-of-house experience.

## Table of Contents

- [Live Demo](#live-demo)
- [Requirements](#requirements)
- [Highlights](#highlights)
- [Getting Started](#getting-started)
  - [Copy Environment Template](#copy-environment-template)
  - [Run Locally](#run-locally)

## Live Demo

Visit the live site at [https://mch-fauzy.vercel.app/](https://mch-fauzy.vercel.app/).

## Requirements

- Node.js **22.x**

## Highlights

- Server-first architecture using App Router route groups and Server Components by default.
- Reusable UI primitives (Shadcn UI) with a custom design system and responsive section layouts.
- Feature-based architecture with content owned per domain in `features/*/constants/` for independent updates across Hero, Experience, Projects, and Skills sections.
- Dark-only theme with electric orange accent, floating back-to-top control, and smooth scroll-reveal animations.
- Type-safe config in `shared/lib/config.ts` driven by environment variables to keep branding and metadata in sync.

## Getting Started

### Copy Environment Template

```bash
cp .env.example .env
```

### Run Locally

```bash
npm install
npm run dev
```

Visit <http://localhost:3000> to view the portfolio.
