import { Container } from "@/shared/components/container";
import { SectionBadge } from "@/shared/components/section-badge";
import { ScrollReveal } from "@/shared/components/scroll-reveal";
import {
  availability,
  quickFacts,
  primaryLanguages,
} from "@/features/about/constants/about.constants";

export function AboutSection() {
  return (
    <section id="about" className="py-24">
      <Container>
        <SectionBadge eyebrow="About" title="Who I am" />

        <ScrollReveal>
          <div className="grid gap-12 lg:grid-cols-2">
          {/* Narrative */}
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              A backend-focused software engineer with a passion for building
              scalable systems, clean APIs, and cross-functional collaboration.
              Currently working on IoT integration platforms and enterprise
              backend systems.
            </p>
            <p>
              I specialize in Go and Node.js ecosystems, with experience
              spanning system design, database optimization, and team enablement
              across multiple squads.
            </p>
          </div>

          {/* Quick Facts */}
          <div className="rounded-lg border border-border bg-card p-6 sm:p-8">
            <span className="mb-5 inline-block font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Quick Facts
            </span>

            <div className="space-y-5">
              {quickFacts.map((fact) => (
                <div key={fact.label}>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground/80">
                    {fact.label}
                  </p>
                  <p className="text-sm font-semibold text-foreground">
                    {fact.value}
                  </p>
                </div>
              ))}

              {/* Availability */}
              <div>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground/80">
                  Availability
                </p>
                <div className="mt-1 flex items-center gap-2">
                  <span className="size-2 rounded-full bg-success shadow-[0_0_8px_hsl(var(--success)/0.5)]" />
                  <span className="text-sm font-semibold text-success">
                    {availability.note}
                  </span>
                </div>
              </div>

              {/* Languages */}
              <div>
                <p className="mb-2 text-[10px] uppercase tracking-wider text-muted-foreground/80">
                  Languages
                </p>
                <div className="flex flex-wrap gap-2">
                  {primaryLanguages.map((lang) => (
                    <span
                      key={lang}
                      className="rounded-sm border border-primary/30 px-2.5 py-1 text-xs text-primary"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
