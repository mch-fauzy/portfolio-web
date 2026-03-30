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
