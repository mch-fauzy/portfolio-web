# Feature-Based Refactor — Pattern B (Bulletproof React)

## Context

The portfolio-web project currently uses a Layer-Based structure (Pattern A) with components organized under `components/shared/sections/`, `components/shared/header/`, `components/ui/`, etc. All portfolio data lives in a single `lib/portfolio-data.ts` file. Types are split into `types/portfolio.ts` and `types/components.ts`.

This refactor restructures the project to **Pattern B (Feature-Based)** from the [folder structure comparison doc](../../.claude/plans/dapper-roaming-moth.md), applying Bulletproof React's unidirectional flow: `shared/ -> features/ -> app/`.

**Goal:** Improve feature isolation, deletability, and scalability by organizing code by domain (each portfolio section is a feature) rather than by technical layer.

---

## Target Structure

```
├── app/
│   ├── layout.tsx                        # Root layout (fonts, metadata, ThemeProvider)
│   └── (home)/
│       └── page.tsx                      # Composes features together
│
├── features/                             # One folder per domain section
│   ├── hero/
│   │   ├── components/
│   │   │   └── hero-section.tsx
│   │   ├── constants/
│   │   │   └── hero.constants.ts         # heroMetrics, heroProfileImage
│   │   └── types/
│   │       └── hero.types.ts             # Metric, ProfileImage
│   │
│   ├── about/
│   │   ├── components/
│   │   │   └── about-section.tsx
│   │   ├── constants/
│   │   │   └── about.constants.ts        # availability
│   │   └── types/
│   │       └── about.types.ts            # Availability
│   │
│   ├── experience/
│   │   ├── components/
│   │   │   └── experience-section.tsx
│   │   ├── constants/
│   │   │   └── experience.constants.ts   # experience
│   │   └── types/
│   │       └── experience.types.ts       # ExperienceItem
│   │
│   ├── projects/
│   │   ├── components/
│   │   │   ├── projects-section.tsx
│   │   │   ├── project-card.tsx
│   │   │   └── project-carousel.tsx
│   │   ├── constants/
│   │   │   └── projects.constants.ts     # featuredProjects
│   │   └── types/
│   │       └── projects.types.ts         # ProjectItem, ProjectMedia
│   │
│   ├── skills/
│   │   ├── components/
│   │   │   └── skills-section.tsx
│   │   ├── constants/
│   │   │   └── skills.constants.ts       # skills
│   │   └── types/
│   │       └── skills.types.ts           # SkillCategory
│   │
│   └── contact/
│       ├── components/
│       │   └── contact-section.tsx
│       ├── constants/
│       │   └── contact.constants.ts      # contact
│       └── types/
│           └── contact.types.ts          # Contact
│
├── shared/                               # Importable by any feature or app
│   ├── components/
│   │   ├── ui/                           # shadcn design system primitives
│   │   │   ├── badge.tsx
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   └── carousel.tsx
│   │   ├── site-header.tsx               # App-level shared components
│   │   ├── site-footer.tsx
│   │   ├── back-to-top.tsx
│   │   ├── theme-provider.tsx
│   │   ├── theme-toggle.tsx
│   │   ├── section-badge.tsx             # Used by 5 features
│   │   └── container.tsx                 # Used by 6 features
│   ├── constants/
│   │   └── navigation.constants.ts       # navItems, socialLinks
│   ├── lib/
│   │   └── config.ts                     # appConfig (env vars = side effects)
│   ├── utils/
│   │   └── cn.ts                         # clsx + tailwind-merge (pure, no side effects)
│   └── types/
│       ├── navigation.types.ts           # NavItem, SocialLink
│       └── components.types.ts           # ContainerProps, SectionBadgeProps, SiteHeaderProps, SiteFooterProps
│
├── styles/
│   └── globals.css
└── public/
    ├── icons/
    └── images/
```

---

## Pattern B Rules Applied

### Unidirectional Flow

```
shared/ (lib/, utils/, components/, constants/, types/)
    ↓ importable by ANY layer above
features/ (features/*/components/ use features/*/constants/ + features/*/types/)
    ↓ importable by
app/ (pages and layouts — composes features together)
```

### Import Rules

| Rule | How it applies |
|------|---------------|
| **No cross-feature imports** | `features/hero/` never imports from `features/projects/` |
| **Shared is importable by all** | Any feature or app file can import from `shared/` |
| **Only include subdirectories when needed** | Each feature has `components/`, `constants/`, `types/` — no empty `services/`, `hooks/`, or `schemas/` |
| **Non-feature components go to shared** | Header, footer, theme, SectionBadge, Container are not domain features |
| **`components/ui/` for design system** | Universal consensus — shadcn primitives stay in `shared/components/ui/` |

### Naming Convention

Files follow `<domain>.<type>.ts` pattern:
- `hero.constants.ts`, `hero.types.ts`
- `projects.constants.ts`, `projects.types.ts`
- `navigation.constants.ts`, `navigation.types.ts`
- `components.types.ts` (shared component prop types)

### Side Effect Separation

| Folder | Side effects? | Contents |
|--------|:---:|---------|
| `shared/lib/` | Yes | `config.ts` — reads `process.env.*` |
| `shared/utils/` | No | `cn.ts` — pure clsx + tailwind-merge |
| `shared/constants/` | No | `navigation.constants.ts` — static arrays |
| `features/*/constants/` | No | Feature-scoped static data |

---

## File Migration Map

### From → To

| Current Path | New Path |
|---|---|
| `components/shared/sections/hero/hero-section.tsx` | `features/hero/components/hero-section.tsx` |
| `components/shared/sections/about/about-section.tsx` | `features/about/components/about-section.tsx` |
| `components/shared/sections/experience/experience-section.tsx` | `features/experience/components/experience-section.tsx` |
| `components/shared/sections/projects/projects-section.tsx` | `features/projects/components/projects-section.tsx` |
| `components/shared/sections/projects/project-card.tsx` | `features/projects/components/project-card.tsx` |
| `components/shared/sections/projects/project-carousel.tsx` | `features/projects/components/project-carousel.tsx` |
| `components/shared/sections/skills/skills-section.tsx` | `features/skills/components/skills-section.tsx` |
| `components/shared/sections/contact/contact-section.tsx` | `features/contact/components/contact-section.tsx` |
| `components/shared/sections/section-badge.tsx` | `shared/components/section-badge.tsx` |
| `components/shared/header/site-header.tsx` | `shared/components/site-header.tsx` |
| `components/shared/footer/site-footer.tsx` | `shared/components/site-footer.tsx` |
| `components/shared/navigation/back-to-top.tsx` | `shared/components/back-to-top.tsx` |
| `components/shared/theme/theme-provider.tsx` | `shared/components/theme-provider.tsx` |
| `components/shared/theme/theme-toggle.tsx` | `shared/components/theme-toggle.tsx` |
| `components/shared/container/container.tsx` | `shared/components/container.tsx` |
| `components/ui/badge.tsx` | `shared/components/ui/badge.tsx` |
| `components/ui/button.tsx` | `shared/components/ui/button.tsx` |
| `components/ui/card.tsx` | `shared/components/ui/card.tsx` |
| `components/ui/carousel.tsx` | `shared/components/ui/carousel.tsx` |
| `configs/config.ts` | `shared/lib/config.ts` |
| `lib/utils.ts` | `shared/utils/cn.ts` |

### Files to Split

**`lib/portfolio-data.ts`** splits into feature constants:

| Data export | New file |
|---|---|
| `heroMetrics`, `heroProfileImage` | `features/hero/constants/hero.constants.ts` |
| `availability` | `features/about/constants/about.constants.ts` |
| `experience` | `features/experience/constants/experience.constants.ts` |
| `featuredProjects` | `features/projects/constants/projects.constants.ts` |
| `skills` | `features/skills/constants/skills.constants.ts` |
| `contact` | `features/contact/constants/contact.constants.ts` |
| `navItems`, `socialLinks` | `shared/constants/navigation.constants.ts` |

**`types/portfolio.ts`** splits into feature types:

| Type | New file |
|---|---|
| `Metric`, `ProfileImage` | `features/hero/types/hero.types.ts` |
| `Availability` | `features/about/types/about.types.ts` |
| `ExperienceItem` | `features/experience/types/experience.types.ts` |
| `ProjectItem`, `ProjectMedia` | `features/projects/types/projects.types.ts` |
| `SkillCategory` | `features/skills/types/skills.types.ts` |
| `Contact` | `features/contact/types/contact.types.ts` |
| `NavItem`, `SocialLink` | `shared/types/navigation.types.ts` |

**`types/components.ts`** → `shared/types/components.types.ts` (no split needed)

### Files to Delete After Migration

| File/Directory | Reason |
|---|---|
| `components/` (entire directory) | All components moved to `features/` or `shared/` |
| `lib/portfolio-data.ts` | Split into feature constants |
| `lib/utils.ts` | Moved to `shared/utils/cn.ts` |
| `lib/` (directory) | Empty after moves |
| `configs/` (directory) | Moved to `shared/lib/` |
| `types/portfolio.ts` | Split into feature types |
| `types/components.ts` | Moved to `shared/types/` |
| `types/` (directory) | Empty after moves |

---

## Import Updates

### app/(home)/page.tsx

```typescript
// Before
import { HeroSection } from "@/components/shared/sections/hero/hero-section";
import { SiteHeader } from "@/components/shared/header/site-header";
import { appConfig } from "@/configs/config";

// After
import { HeroSection } from "@/features/hero/components/hero-section";
import { SiteHeader } from "@/shared/components/site-header";
import { appConfig } from "@/shared/lib/config";
```

### app/layout.tsx

```typescript
// Before
import { ThemeProvider } from "@/components/shared/theme/theme-provider";
import { appConfig } from "@/configs/config";

// After
import { ThemeProvider } from "@/shared/components/theme-provider";
import { appConfig } from "@/shared/lib/config";
```

### Feature components (example: hero-section.tsx)

```typescript
// Before
import { heroMetrics, heroProfileImage } from "@/lib/portfolio-data";
import type { Metric } from "@/types/portfolio";

// After
import { heroMetrics, heroProfileImage } from "@/features/hero/constants/hero.constants";
import type { Metric } from "@/features/hero/types/hero.types";
```

### Shared components (example: site-header.tsx)

```typescript
// Before
import { navItems } from "@/lib/portfolio-data";
import type { SiteHeaderProps } from "@/types/components";

// After
import { navItems } from "@/shared/constants/navigation.constants";
import type { SiteHeaderProps } from "@/shared/types/components.types";
```

### cn utility

```typescript
// Before
import { cn } from "@/lib/utils";

// After
import { cn } from "@/shared/utils/cn";
```

---

## shadcn/ui Configuration

Update `components.json` to point to the new UI component location:

```json
{
  "aliases": {
    "components": "@/shared/components",
    "ui": "@/shared/components/ui",
    "lib": "@/shared/lib",
    "utils": "@/shared/utils",
    "hooks": "@/shared/hooks"
  }
}
```

This ensures `npx shadcn@latest add <component>` installs to `shared/components/ui/`.

---

## Verification

1. **Build check:** `npm run build` — must compile with zero errors
2. **Lint check:** `npm run lint` — must pass ESLint
3. **Dev server:** `npm run dev` — verify all sections render correctly
4. **Import validation:** Grep for old import paths to ensure none remain:
   - `grep -r "@/components/" features/ shared/ app/`
   - `grep -r "@/lib/" features/ shared/ app/`
   - `grep -r "@/configs/" features/ shared/ app/`
   - `grep -r "@/types/" features/ shared/ app/`
5. **Cross-feature import check:** No feature imports from another feature:
   - `grep -r "from \"@/features/" features/hero/` (should only show hero imports)
   - Repeat for each feature
6. **Visual check:** Navigate all sections in the browser, verify theme toggle, back-to-top, responsive menu
