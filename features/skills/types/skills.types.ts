export type SkillCategoryName = "Backend" | "Frontend" | "DevOps & Tooling" | "Practices";

export interface SkillCategory {
  readonly category: SkillCategoryName;
  readonly items: readonly string[];
}
