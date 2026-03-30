import { Server, Monitor, Workflow, Sparkles } from "lucide-react";
import { Container } from "@/shared/components/container";
import { SectionBadge } from "@/shared/components/section-badge";
import { ScrollReveal } from "@/shared/components/scroll-reveal";
import { skills } from "@/features/skills/constants/skills.constants";
import type { SkillCategoryName } from "@/features/skills/types/skills.types";

const iconByCategory: Record<SkillCategoryName, React.ReactNode> = {
  Backend: <Server className="size-4" />,
  Frontend: <Monitor className="size-4" />,
  "DevOps & Tooling": <Workflow className="size-4" />,
  Practices: <Sparkles className="size-4" />,
};

export function SkillsSection() {
  return (
    <section id="skills" className="py-24">
      <Container>
        <SectionBadge eyebrow="Skills" title="What I work with" />

        <ScrollReveal>
          <div className="grid gap-4 md:grid-cols-2">
            {skills.map((group) => (
              <div
                key={group.category}
                className="rounded-lg border border-border bg-card p-5"
              >
                <div className="mb-4 flex items-center gap-2.5">
                  <div className="flex size-7 items-center justify-center rounded-md bg-primary/10 text-primary">
                    {iconByCategory[group.category]}
                  </div>
                  <h3 className="text-sm font-bold text-foreground">
                    {group.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-sm border border-border px-2.5 py-1 text-[10px] text-muted-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
