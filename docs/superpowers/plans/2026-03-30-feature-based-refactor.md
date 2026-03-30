# Portfolio-Web Feature-Based Refactor Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restructure portfolio-web from Layer-Based (Pattern A) to Feature-Based (Pattern B / Bulletproof React), applying unidirectional flow `shared/ -> features/ -> app/`.

**Architecture:** Six features (hero, about, experience, projects, skills, contact) each own their components, constants, and types. Shared layer holds UI primitives, app-level components (header, footer, theme, navigation), utilities, and cross-cutting types/constants. The app layer is thin orchestration that composes features.

**Tech Stack:** Next.js 15 App Router, React 19, TypeScript, Tailwind CSS v4, shadcn/ui

**Note:** This is a pure structural refactor — no behavior changes. No test runner is configured. Verification is `npm run build` + `npm run lint`. Old files are kept alongside new ones until the cleanup task to keep the build passing throughout.

**Spec:** `docs/superpowers/specs/2026-03-30-feature-based-refactor-design.md`

---

### Task 1: Create shared foundation layer

Create the bottom of the dependency chain: utilities, configured instances, and shared types/constants. Old files (`lib/utils.ts`, `configs/config.ts`, `types/portfolio.ts`, `types/components.ts`, `lib/portfolio-data.ts`) remain untouched — new files coexist alongside them.

**Files:**
- Create: `shared/utils/cn.ts`
- Create: `shared/lib/config.ts`
- Create: `shared/types/navigation.types.ts`
- Create: `shared/types/components.types.ts`
- Create: `shared/constants/navigation.constants.ts`

- [ ] **Step 1: Create directory structure**

```bash
mkdir -p shared/{utils,lib,types,constants}
```

- [ ] **Step 2: Create `shared/utils/cn.ts`**

```typescript
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

- [ ] **Step 3: Create `shared/lib/config.ts`**

```typescript
const appName = process.env.APP_NAME ?? "Muchamad Fauzy | Software Engineer";
const appDescription =
  process.env.APP_DESCRIPTION ??
  "Portfolio for Muchamad Fauzy, a software engineer specializing in backend systems and full-stack product delivery.";
const appUrl = process.env.APP_URL ?? "http://localhost:3000";
const appHeaderName = process.env.APP_HEADER_NAME ?? "Muchamad Fauzy"
const appFooterName = process.env.APP_FOOTER_NAME ?? "Muchamad Fauzy"

export const appConfig = Object.freeze({
  name: appName,
  description: appDescription,
  url: appUrl,
  headerName: appHeaderName,
  footerName: appFooterName
});
```

- [ ] **Step 4: Create `shared/types/navigation.types.ts`**

```typescript
export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export interface SocialLink {
  readonly label: string;
  readonly href: string;
  readonly target?: "_blank" | "_self";
  readonly rel?: string;
  readonly icon: string;
}
```

- [ ] **Step 5: Create `shared/types/components.types.ts`**

```typescript
import type { HTMLAttributes, ReactNode } from "react";

export type ContainerProps = HTMLAttributes<HTMLDivElement>;

export interface SectionBadgeProps {
  readonly eyebrow: string;
  readonly title: string;
  readonly description?: ReactNode;
  readonly align?: "left" | "center";
  readonly className?: string;
}

export interface SiteHeaderProps {
  readonly brandName: string;
}

export interface SiteFooterProps {
  readonly brandName: string;
}
```

- [ ] **Step 6: Create `shared/constants/navigation.constants.ts`**

```typescript
import type { NavItem, SocialLink } from "@/shared/types/navigation.types";

export const navItems: readonly NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks: readonly SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/mch-fauzy",
    target: "_blank",
    rel: "noreferrer",
    icon: "/icons/github.svg",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mch-fauzy-11b1471a5fa/",
    target: "_blank",
    rel: "noreferrer",
    icon: "/icons/linkedin.svg",
  },
  { label: "Email", href: "mailto:mufa.work@gmail.com", icon: "/icons/gmail.svg" },
];
```

- [ ] **Step 7: Verify build**

```bash
npm run build
```

Expected: SUCCESS — new files coexist alongside old ones, nothing references them yet.

- [ ] **Step 8: Commit**

```bash
git add shared/
git commit -m "refactor: create shared foundation layer (utils, lib, types, constants)"
```

---

### Task 2: Create all feature types and constants

Create the feature-scoped types and constants by splitting `types/portfolio.ts` and `lib/portfolio-data.ts`. Old files remain — new files coexist.

**Files:**
- Create: `features/hero/types/hero.types.ts`
- Create: `features/hero/constants/hero.constants.ts`
- Create: `features/about/types/about.types.ts`
- Create: `features/about/constants/about.constants.ts`
- Create: `features/experience/types/experience.types.ts`
- Create: `features/experience/constants/experience.constants.ts`
- Create: `features/projects/types/projects.types.ts`
- Create: `features/projects/constants/projects.constants.ts`
- Create: `features/skills/types/skills.types.ts`
- Create: `features/skills/constants/skills.constants.ts`
- Create: `features/contact/types/contact.types.ts`
- Create: `features/contact/constants/contact.constants.ts`

- [ ] **Step 1: Create directory structure**

```bash
for feature in hero about experience projects skills contact; do
  mkdir -p "features/$feature/"{types,constants,components}
done
```

- [ ] **Step 2: Create `features/hero/types/hero.types.ts`**

```typescript
export interface Metric {
  readonly label: string;
  readonly value: string;
  readonly description: string;
}

export interface ProfileImage {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
}
```

- [ ] **Step 3: Create `features/hero/constants/hero.constants.ts`**

```typescript
import type { Metric, ProfileImage } from "@/features/hero/types/hero.types";

export const heroMetrics: readonly Metric[] = [
  {
    label: "Integrated systems",
    value: "5+",
    description: "critical logistics and human resources platforms shipped end-to-end",
  },
  {
    label: "API performance",
    value: "<200ms",
    description: "median response time after caching and query tuning",
  },
  {
    label: "Team enablement",
    value: "3 squads",
    description: "supported with reusable backend foundations and documentation",
  },
];

export const heroProfileImage: ProfileImage = {
  src: "/images/muchamad-fauzy.webp",
  width: 500,
  height: 500,
  alt: "Portrait of Muchamad Fauzy",
};
```

- [ ] **Step 4: Create `features/about/types/about.types.ts`**

```typescript
export interface Availability {
  readonly note: string;
}
```

- [ ] **Step 5: Create `features/about/constants/about.constants.ts`**

```typescript
import type { Availability } from "@/features/about/types/about.types";

export const availability: Availability = {
  note:
    "Available for full-time or contract roles, leaning toward backend challenges yet comfortable owning frontend and full-stack delivery when teams need it.",
};
```

- [ ] **Step 6: Create `features/experience/types/experience.types.ts`**

```typescript
export interface ExperienceItem {
  readonly company: string;
  readonly role: string;
  readonly employmentType: string;
  readonly period: string;
  readonly location: string;
  readonly summary: string;
  readonly achievements: readonly string[];
  readonly tech: readonly string[];
}
```

- [ ] **Step 7: Create `features/experience/constants/experience.constants.ts`**

Copy the `experience` array from `lib/portfolio-data.ts` (lines 64–140). Update the type import:

```typescript
import type { ExperienceItem } from "@/features/experience/types/experience.types";

export const experience: readonly ExperienceItem[] = [
  {
    company: "DOT Indonesia",
    role: "Backend Engineer",
    employmentType: "Contract / Freelance",
    period: "Mar 2025 - Present",
    location: "Remote",
    summary:
      "Delivering secure access control and cargo workflows for the Java Integrated Industrial and Ports Estate (JIIPE) while co-building a React-powered project monitoring platform for entertainment initiatives.",
    achievements: [
      "Shaped REST APIs for user, role, and QR-based gate access that handle thousands of daily checkpoint scans without downtime.",
      "Implemented schema migrations, seed scripts, and observability hooks (Sentry, structured logs) to keep deployments predictable.",
      "Coordinated integrations with Customs CEISA and PTOSM, ensuring compliance for cross-system data validation.",
      "Delivered project monitoring workflows by connecting React dashboards to Golang services for real-time budget tracking.",
    ],
    tech: [
      "NestJS",
      "React",
      "Ant Design",
      "Golang",
      "GORM",
      "TypeScript",
      "TypeORM",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "Docker",
    ],
  },
  {
    company: "Move Byte",
    role: "Software Engineer",
    employmentType: "Contract",
    period: "Jan 2024 - Dec 2024",
    location: "Hybrid",
    summary:
      "Built payroll and credit products that automate compliance and streamline finance operations for Indonesian SMEs.",
    achievements: [
      "Delivered CRUD flows and audit-safe deletion rules that reduced support tickets for payroll admins by 35%.",
      "Created composable React hooks and access-aware layouts so designers could ship variants for every user role quickly.",
      "Resolved critical data-loss bugs by tightening transaction boundaries and Redis caching invalidation paths.",
    ],
    tech: [
      "Node.js",
      "Express",
      "React",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "Docker",
    ],
  },
  {
    company: "Osindo Bahagia Bersama",
    role: "Backend Engineer",
    employmentType: "Contract",
    period: "Jul 2023 - Dec 2023",
    location: "Remote",
    summary:
      "Created APIs that help marketplaces moderate content and surface revenue insights for sellers.",
    achievements: [
      "Launched role-aware discussion workflows so support teams can moderate product questions without slowing shoppers.",
      "Implemented CSV ingestion and GMV aggregation tooling that eliminated weekly manual reporting for the analytics team.",
      "Documented endpoints and onboarding guides that cut partner integration time in half.",
    ],
    tech: [
      "Golang",
      "Go-chi",
      "GORM",
      "MySQL",
      "Node.js",
      "Redis",
      "Docker",
    ],
  },
];
```

- [ ] **Step 8: Create `features/projects/types/projects.types.ts`**

```typescript
export interface ProjectMedia {
  readonly src: string;
  readonly alt: string;
  readonly priority?: boolean;
}

export interface ProjectItem {
  readonly name: string;
  readonly description: string;
  readonly impact: string;
  readonly stack: readonly string[];
  readonly href?: string;
  readonly galleries?: readonly ProjectMedia[];
}
```

- [ ] **Step 9: Create `features/projects/constants/projects.constants.ts`**

Copy the `featuredProjects` array from `lib/portfolio-data.ts` (lines 142–283). Update the type import:

```typescript
import type { ProjectItem } from "@/features/projects/types/projects.types";

export const featuredProjects: readonly ProjectItem[] = [
  // ... exact content from lib/portfolio-data.ts lines 143-283
  // Copy the entire featuredProjects array verbatim
];
```

Read `lib/portfolio-data.ts` lines 142–283 and copy the array content exactly.

- [ ] **Step 10: Create `features/skills/types/skills.types.ts`**

```typescript
export interface SkillCategory {
  readonly category: string;
  readonly items: readonly string[];
}
```

- [ ] **Step 11: Create `features/skills/constants/skills.constants.ts`**

```typescript
import type { SkillCategory } from "@/features/skills/types/skills.types";

export const skills: readonly SkillCategory[] = [
  {
    category: "Backend",
    items: [
      "Node.js",
      "NestJS",
      "Express",
      "TypeScript",
      "Golang",
      "GORM",
      "RESTful APIs",
      "TypeORM",
      "Prisma",
      "PostgreSQL",
      "MySQL",
      "Redis",
      ".NET (EF Core)",
    ],
  },
  {
    category: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Shadcn UI", "Ant Design"],
  },
  {
    category: "DevOps & Tooling",
    items: ["Docker", "Git", "BullMQ", "Sentry", "Appsmith"],
  },
  {
    category: "Practices",
    items: ["API design", "Documentation", "Observability", "Cross-team collaboration"],
  },
];
```

- [ ] **Step 12: Create `features/contact/types/contact.types.ts`**

```typescript
export interface Contact {
  readonly email: string;
  readonly location: string;
}
```

- [ ] **Step 13: Create `features/contact/constants/contact.constants.ts`**

```typescript
import type { Contact } from "@/features/contact/types/contact.types";

export const contact: Contact = {
  email: "mufa.work@gmail.com",
  location: "Surabaya, Indonesia",
};
```

- [ ] **Step 14: Verify build**

```bash
npm run build
```

Expected: SUCCESS — new files coexist alongside old ones.

- [ ] **Step 15: Commit**

```bash
git add features/
git commit -m "refactor: create feature types and constants for all sections"
```

---

### Task 3: Move UI primitives to shared/components/ui/

Move shadcn/ui files and update their internal `cn` import. Also update all files that reference `@/components/ui/*` to use `@/shared/components/ui/*`.

**Files:**
- Move: `components/ui/badge.tsx` → `shared/components/ui/badge.tsx`
- Move: `components/ui/button.tsx` → `shared/components/ui/button.tsx`
- Move: `components/ui/card.tsx` → `shared/components/ui/card.tsx`
- Move: `components/ui/carousel.tsx` → `shared/components/ui/carousel.tsx`
- Modify: all files that import from `@/components/ui/*`

- [ ] **Step 1: Create destination and move files**

```bash
mkdir -p shared/components/ui
git mv components/ui/badge.tsx shared/components/ui/badge.tsx
git mv components/ui/button.tsx shared/components/ui/button.tsx
git mv components/ui/card.tsx shared/components/ui/card.tsx
git mv components/ui/carousel.tsx shared/components/ui/carousel.tsx
```

- [ ] **Step 2: Update `cn` import in all 4 UI files**

In each of `shared/components/ui/{badge,button,card,carousel}.tsx`, replace:

```typescript
// Before
import { cn } from "@/lib/utils"
// After
import { cn } from "@/shared/utils/cn"
```

- [ ] **Step 3: Update `carousel.tsx` internal button import**

In `shared/components/ui/carousel.tsx`, replace:

```typescript
// Before
import { Button } from "@/components/ui/button"
// After
import { Button } from "@/shared/components/ui/button"
```

- [ ] **Step 4: Update all references across the codebase**

Run this to find all files still importing from old UI paths:

```bash
grep -r '"@/components/ui/' --include='*.tsx' --include='*.ts' -l
```

In every file found, replace `@/components/ui/` with `@/shared/components/ui/`. The affected files are:

| File (still at old path) | Imports to update |
|---|---|
| `components/shared/sections/section-badge.tsx` | `@/components/ui/badge` → `@/shared/components/ui/badge` |
| `components/shared/header/site-header.tsx` | `@/components/ui/button` → `@/shared/components/ui/button` |
| `components/shared/footer/site-footer.tsx` | `@/components/ui/button` → `@/shared/components/ui/button` |
| `components/shared/navigation/back-to-top.tsx` | `@/components/ui/button` → `@/shared/components/ui/button` |
| `components/shared/theme/theme-toggle.tsx` | `@/components/ui/button` → `@/shared/components/ui/button` |
| `components/shared/sections/hero/hero-section.tsx` | `@/components/ui/button` → `@/shared/components/ui/button` |
| `components/shared/sections/experience/experience-section.tsx` | `@/components/ui/card` → `@/shared/components/ui/card` |
| `components/shared/sections/skills/skills-section.tsx` | `@/components/ui/card`, `@/components/ui/badge` → `@/shared/components/ui/card`, `@/shared/components/ui/badge` |
| `components/shared/sections/contact/contact-section.tsx` | `@/components/ui/button` → `@/shared/components/ui/button` |
| `components/shared/sections/projects/project-card.tsx` | `@/components/ui/badge`, `@/components/ui/button`, `@/components/ui/card` → `@/shared/components/ui/*` |
| `components/shared/sections/projects/project-carousel.tsx` | `@/components/ui/carousel` → `@/shared/components/ui/carousel` |

- [ ] **Step 5: Verify build**

```bash
npm run build
```

Expected: SUCCESS — UI files moved, all references updated.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "refactor: move UI primitives to shared/components/ui"
```

---

### Task 4: Move shared app-level components

Move header, footer, theme, navigation, container, and section-badge to `shared/components/`. Update their internal imports and all references.

**Files:**
- Move: `components/shared/container/container.tsx` → `shared/components/container.tsx`
- Move: `components/shared/sections/section-badge.tsx` → `shared/components/section-badge.tsx`
- Move: `components/shared/theme/theme-provider.tsx` → `shared/components/theme-provider.tsx`
- Move: `components/shared/theme/theme-toggle.tsx` → `shared/components/theme-toggle.tsx`
- Move: `components/shared/navigation/back-to-top.tsx` → `shared/components/back-to-top.tsx`
- Move: `components/shared/header/site-header.tsx` → `shared/components/site-header.tsx`
- Move: `components/shared/footer/site-footer.tsx` → `shared/components/site-footer.tsx`
- Modify: `app/layout.tsx`, `app/(home)/page.tsx`, all section components

- [ ] **Step 1: Move all shared component files**

```bash
git mv components/shared/container/container.tsx shared/components/container.tsx
git mv components/shared/sections/section-badge.tsx shared/components/section-badge.tsx
git mv components/shared/theme/theme-provider.tsx shared/components/theme-provider.tsx
git mv components/shared/theme/theme-toggle.tsx shared/components/theme-toggle.tsx
git mv components/shared/navigation/back-to-top.tsx shared/components/back-to-top.tsx
git mv components/shared/header/site-header.tsx shared/components/site-header.tsx
git mv components/shared/footer/site-footer.tsx shared/components/site-footer.tsx
```

- [ ] **Step 2: Update imports inside `shared/components/container.tsx`**

```typescript
// Before
import { cn } from "@/lib/utils";
import type { ContainerProps } from "@/types/components";

// After
import { cn } from "@/shared/utils/cn";
import type { ContainerProps } from "@/shared/types/components.types";
```

- [ ] **Step 3: Update imports inside `shared/components/section-badge.tsx`**

```typescript
// Before
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import type { SectionBadgeProps } from "@/types/components";

// After
import { cn } from "@/shared/utils/cn";
import { Badge } from "@/shared/components/ui/badge";
import type { SectionBadgeProps } from "@/shared/types/components.types";
```

- [ ] **Step 4: Update imports inside `shared/components/site-header.tsx`**

```typescript
// Before
import { navItems } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";
import { Container } from "@/components/shared/container/container";
import { ThemeToggle } from "@/components/shared/theme/theme-toggle";
import { Button } from "@/components/ui/button";
import type { SiteHeaderProps } from "@/types/components";

// After
import { navItems } from "@/shared/constants/navigation.constants";
import { cn } from "@/shared/utils/cn";
import { Container } from "@/shared/components/container";
import { ThemeToggle } from "@/shared/components/theme-toggle";
import { Button } from "@/shared/components/ui/button";
import type { SiteHeaderProps } from "@/shared/types/components.types";
```

- [ ] **Step 5: Update imports inside `shared/components/site-footer.tsx`**

```typescript
// Before
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/shared/container/container";
import { socialLinks } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";
import type { SiteFooterProps } from "@/types/components";

// After
import { buttonVariants } from "@/shared/components/ui/button";
import { Container } from "@/shared/components/container";
import { socialLinks } from "@/shared/constants/navigation.constants";
import { cn } from "@/shared/utils/cn";
import type { SiteFooterProps } from "@/shared/types/components.types";
```

- [ ] **Step 6: Update imports inside `shared/components/back-to-top.tsx`**

```typescript
// Before
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// After
import { Button } from "@/shared/components/ui/button";
import { cn } from "@/shared/utils/cn";
```

- [ ] **Step 7: Update imports inside `shared/components/theme-toggle.tsx`**

```typescript
// Before
import { Button } from "@/components/ui/button";

// After
import { Button } from "@/shared/components/ui/button";
```

- [ ] **Step 8: `theme-provider.tsx` — no import changes needed**

`theme-provider.tsx` only imports from `next-themes` (external). No path changes required.

- [ ] **Step 9: Update references in section components (still at old paths)**

Find all files still referencing old shared component paths:

```bash
grep -r '"@/components/shared/' --include='*.tsx' --include='*.ts' -l
```

Update each section component file:

| Old import | New import |
|---|---|
| `@/components/shared/container/container` | `@/shared/components/container` |
| `@/components/shared/sections/section-badge` | `@/shared/components/section-badge` |
| `@/components/shared/sections/projects/project-carousel` | Leave for now — moves in Task 5 |
| `@/components/shared/sections/projects/project-card` | Leave for now — moves in Task 5 |

Files to update (still at old paths):
- `components/shared/sections/hero/hero-section.tsx`: update Container import
- `components/shared/sections/about/about-section.tsx`: update Container + SectionBadge imports
- `components/shared/sections/experience/experience-section.tsx`: update Container + SectionBadge imports
- `components/shared/sections/projects/projects-section.tsx`: update Container + SectionBadge imports (leave ProjectCard import — it hasn't moved yet)
- `components/shared/sections/skills/skills-section.tsx`: update Container + SectionBadge imports
- `components/shared/sections/contact/contact-section.tsx`: update Container + SectionBadge imports

- [ ] **Step 10: Update references in app layer**

In `app/layout.tsx`:

```typescript
// Before
import { ThemeProvider } from "@/components/shared/theme/theme-provider";
import { appConfig } from "@/configs/config";

// After
import { ThemeProvider } from "@/shared/components/theme-provider";
import { appConfig } from "@/shared/lib/config";
```

In `app/(home)/page.tsx`, update shared component imports only (feature imports stay for now):

```typescript
// Before
import { SiteFooter } from "@/components/shared/footer/site-footer";
import { SiteHeader } from "@/components/shared/header/site-header";
import { BackToTop } from "@/components/shared/navigation/back-to-top";
import { appConfig } from "@/configs/config";

// After
import { SiteFooter } from "@/shared/components/site-footer";
import { SiteHeader } from "@/shared/components/site-header";
import { BackToTop } from "@/shared/components/back-to-top";
import { appConfig } from "@/shared/lib/config";
```

Keep the section imports (HeroSection, AboutSection, etc.) unchanged — they move in Task 5.

- [ ] **Step 11: Verify build**

```bash
npm run build
```

Expected: SUCCESS — shared components moved, all references updated.

- [ ] **Step 12: Commit**

```bash
git add -A
git commit -m "refactor: move shared app-level components to shared/components"
```

---

### Task 5: Move all feature components and update imports

Move each section component to its feature directory. Update internal imports to use feature-local types/constants and the new shared paths. Update `app/(home)/page.tsx` to reference new feature paths.

**Files:**
- Move: `components/shared/sections/hero/hero-section.tsx` → `features/hero/components/hero-section.tsx`
- Move: `components/shared/sections/about/about-section.tsx` → `features/about/components/about-section.tsx`
- Move: `components/shared/sections/experience/experience-section.tsx` → `features/experience/components/experience-section.tsx`
- Move: `components/shared/sections/projects/projects-section.tsx` → `features/projects/components/projects-section.tsx`
- Move: `components/shared/sections/projects/project-card.tsx` → `features/projects/components/project-card.tsx`
- Move: `components/shared/sections/projects/project-carousel.tsx` → `features/projects/components/project-carousel.tsx`
- Move: `components/shared/sections/skills/skills-section.tsx` → `features/skills/components/skills-section.tsx`
- Move: `components/shared/sections/contact/contact-section.tsx` → `features/contact/components/contact-section.tsx`
- Modify: `app/(home)/page.tsx`

- [ ] **Step 1: Move all feature component files**

```bash
git mv components/shared/sections/hero/hero-section.tsx features/hero/components/hero-section.tsx
git mv components/shared/sections/about/about-section.tsx features/about/components/about-section.tsx
git mv components/shared/sections/experience/experience-section.tsx features/experience/components/experience-section.tsx
git mv components/shared/sections/projects/projects-section.tsx features/projects/components/projects-section.tsx
git mv components/shared/sections/projects/project-card.tsx features/projects/components/project-card.tsx
git mv components/shared/sections/projects/project-carousel.tsx features/projects/components/project-carousel.tsx
git mv components/shared/sections/skills/skills-section.tsx features/skills/components/skills-section.tsx
git mv components/shared/sections/contact/contact-section.tsx features/contact/components/contact-section.tsx
```

- [ ] **Step 2: Update `features/hero/components/hero-section.tsx`**

```typescript
// Before
import { Container } from "@/components/shared/container/container";
import { Button } from "@/components/ui/button";
import { heroMetrics, heroProfileImage } from "@/lib/portfolio-data";

// After
import { Container } from "@/shared/components/container";
import { Button } from "@/shared/components/ui/button";
import { heroMetrics, heroProfileImage } from "@/features/hero/constants/hero.constants";
```

Note: Container import may already be updated from Task 4 Step 9. Only change what still points to old paths.

- [ ] **Step 3: Update `features/about/components/about-section.tsx`**

```typescript
// Before
import { Container } from "@/components/shared/container/container";
import { SectionBadge } from "@/components/shared/sections/section-badge";
import { availability } from "@/lib/portfolio-data";

// After
import { Container } from "@/shared/components/container";
import { SectionBadge } from "@/shared/components/section-badge";
import { availability } from "@/features/about/constants/about.constants";
```

- [ ] **Step 4: Update `features/experience/components/experience-section.tsx`**

```typescript
// Before
import { Container } from "@/components/shared/container/container";
import { SectionBadge } from "@/components/shared/sections/section-badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { experience } from "@/lib/portfolio-data";

// After
import { Container } from "@/shared/components/container";
import { SectionBadge } from "@/shared/components/section-badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { experience } from "@/features/experience/constants/experience.constants";
```

- [ ] **Step 5: Update `features/projects/components/projects-section.tsx`**

```typescript
// Before
import { Container } from "@/components/shared/container/container";
import { SectionBadge } from "@/components/shared/sections/section-badge";
import { featuredProjects } from "@/lib/portfolio-data";
import { ProjectCard } from "@/components/shared/sections/projects/project-card";

// After
import { Container } from "@/shared/components/container";
import { SectionBadge } from "@/shared/components/section-badge";
import { featuredProjects } from "@/features/projects/constants/projects.constants";
import { ProjectCard } from "@/features/projects/components/project-card";
```

- [ ] **Step 6: Update `features/projects/components/project-card.tsx`**

```typescript
// Before
import type { ProjectItem } from "@/types/portfolio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ProjectCarousel } from "@/components/shared/sections/projects/project-carousel";

// After
import type { ProjectItem } from "@/features/projects/types/projects.types";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { ProjectCarousel } from "@/features/projects/components/project-carousel";
```

- [ ] **Step 7: Update `features/projects/components/project-carousel.tsx`**

```typescript
// Before
import type { ProjectMedia } from "@/types/portfolio";
import type { CarouselApi } from "@/components/ui/carousel";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

// After
import type { ProjectMedia } from "@/features/projects/types/projects.types";
import type { CarouselApi } from "@/shared/components/ui/carousel";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/shared/components/ui/carousel";
import { cn } from "@/shared/utils/cn";
```

- [ ] **Step 8: Update `features/skills/components/skills-section.tsx`**

```typescript
// Before
import { Container } from "@/components/shared/container/container";
import { SectionBadge } from "@/components/shared/sections/section-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { skills } from "@/lib/portfolio-data";

// After
import { Container } from "@/shared/components/container";
import { SectionBadge } from "@/shared/components/section-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { Badge } from "@/shared/components/ui/badge";
import { skills } from "@/features/skills/constants/skills.constants";
```

- [ ] **Step 9: Update `features/contact/components/contact-section.tsx`**

```typescript
// Before
import { Container } from "@/components/shared/container/container";
import { SectionBadge } from "@/components/shared/sections/section-badge";
import { Button } from "@/components/ui/button";
import { contact } from "@/lib/portfolio-data";

// After
import { Container } from "@/shared/components/container";
import { SectionBadge } from "@/shared/components/section-badge";
import { Button } from "@/shared/components/ui/button";
import { contact } from "@/features/contact/constants/contact.constants";
```

- [ ] **Step 10: Update `app/(home)/page.tsx` feature imports**

```typescript
// Before
import { HeroSection } from "@/components/shared/sections/hero/hero-section";
import { AboutSection } from "@/components/shared/sections/about/about-section";
import { ExperienceSection } from "@/components/shared/sections/experience/experience-section";
import { ProjectsSection } from "@/components/shared/sections/projects/projects-section";
import { SkillsSection } from "@/components/shared/sections/skills/skills-section";
import { ContactSection } from "@/components/shared/sections/contact/contact-section";

// After
import { HeroSection } from "@/features/hero/components/hero-section";
import { AboutSection } from "@/features/about/components/about-section";
import { ExperienceSection } from "@/features/experience/components/experience-section";
import { ProjectsSection } from "@/features/projects/components/projects-section";
import { SkillsSection } from "@/features/skills/components/skills-section";
import { ContactSection } from "@/features/contact/components/contact-section";
```

- [ ] **Step 11: Verify no old import paths remain**

```bash
grep -r '"@/components/' --include='*.tsx' --include='*.ts' -l
grep -r '"@/lib/' --include='*.tsx' --include='*.ts' -l
grep -r '"@/configs/' --include='*.tsx' --include='*.ts' -l
grep -r '"@/types/' --include='*.tsx' --include='*.ts' -l
```

Expected: No files should reference old paths. If any remain, update them.

- [ ] **Step 12: Verify build**

```bash
npm run build
```

Expected: SUCCESS — all components at new paths, all imports updated.

- [ ] **Step 13: Commit**

```bash
git add -A
git commit -m "refactor: move feature components and update all imports to Pattern B"
```

---

### Task 6: Clean up old files, update config, and verify

Delete old empty directories and leftover source files. Update `components.json` for shadcn/ui. Update `CLAUDE.md` to reflect the new structure.

**Files:**
- Delete: `components/` (entire directory)
- Delete: `lib/portfolio-data.ts`
- Delete: `lib/utils.ts`
- Delete: `lib/` (directory, if empty)
- Delete: `configs/` (directory)
- Delete: `types/portfolio.ts`
- Delete: `types/components.ts`
- Delete: `types/` (directory, if empty)
- Modify: `components.json`
- Modify: `CLAUDE.md`

- [ ] **Step 1: Verify old directories are empty or contain only files to delete**

```bash
find components/ -type f
find lib/ -type f
find configs/ -type f
find types/ -type f
```

Expected output should only show files that have been superseded by new files in `shared/` and `features/`.

- [ ] **Step 2: Delete old source files and directories**

```bash
git rm lib/portfolio-data.ts
git rm lib/utils.ts
git rm configs/config.ts
git rm types/portfolio.ts
git rm types/components.ts
rm -rf components/ lib/ configs/ types/
```

Note: `components/` directory should already be empty after git mv operations. If any files remain (e.g., empty directories), `rm -rf` cleans them up.

- [ ] **Step 3: Update `components.json`**

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "",
    "css": "styles/globals.css",
    "baseColor": "neutral",
    "cssVariables": true,
    "prefix": ""
  },
  "iconLibrary": "lucide",
  "aliases": {
    "components": "@/shared/components",
    "utils": "@/shared/utils/cn",
    "ui": "@/shared/components/ui",
    "lib": "@/shared/lib",
    "hooks": "@/shared/hooks"
  },
  "registries": {}
}
```

- [ ] **Step 4: Update `CLAUDE.md`**

Update the Architecture section to reflect the new Pattern B structure. Key changes:

1. Update "Data Flow" to describe feature-local constants/types instead of centralized `lib/portfolio-data.ts`
2. Update "Component Organization" to show `features/` and `shared/` structure
3. Update component import paths in documentation
4. Update `npx shadcn@latest add` note to mention it installs to `shared/components/ui/`

- [ ] **Step 5: Final verification — build**

```bash
npm run build
```

Expected: SUCCESS with zero errors.

- [ ] **Step 6: Final verification — lint**

```bash
npm run lint
```

Expected: SUCCESS with no errors.

- [ ] **Step 7: Final verification — old import paths**

```bash
grep -r '"@/components/' --include='*.tsx' --include='*.ts' .
grep -r '"@/lib/' --include='*.tsx' --include='*.ts' .
grep -r '"@/configs/' --include='*.tsx' --include='*.ts' .
grep -r '"@/types/' --include='*.tsx' --include='*.ts' .
```

Expected: No matches. All old import paths should be gone.

- [ ] **Step 8: Final verification — cross-feature imports**

```bash
grep -r '"@/features/hero' features/about/ features/experience/ features/projects/ features/skills/ features/contact/
grep -r '"@/features/about' features/hero/ features/experience/ features/projects/ features/skills/ features/contact/
grep -r '"@/features/projects' features/hero/ features/about/ features/experience/ features/skills/ features/contact/
```

Expected: No matches. No feature imports from another feature.

- [ ] **Step 9: Final verification — dev server**

```bash
npm run dev
```

Open `http://localhost:3000` and verify:
- All 6 sections render correctly (hero, about, experience, projects, skills, contact)
- Theme toggle works (light/dark)
- Back-to-top button appears on scroll
- Mobile menu opens/closes
- Project carousels navigate
- Responsive layout at mobile/tablet/desktop breakpoints

- [ ] **Step 10: Commit**

```bash
git add -A
git commit -m "refactor: clean up old directories, update shadcn config and docs"
```
