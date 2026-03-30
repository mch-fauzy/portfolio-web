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
