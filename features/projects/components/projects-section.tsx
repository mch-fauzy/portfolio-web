import { Container } from "@/shared/components/container";
import { SectionBadge } from "@/shared/components/section-badge";
import { ScrollReveal } from "@/shared/components/scroll-reveal";
import { FEATURED_PROJECTS } from "@/features/projects/constants/projects";
import { ProjectCard } from "@/features/projects/components/project-card";
import { ProjectCompactCard } from "@/features/projects/components/project-compact-card";

const FEATURED_COUNT = 3;

export function ProjectsSection() {
  const featured = FEATURED_PROJECTS.slice(0, FEATURED_COUNT);
  const rest = FEATURED_PROJECTS.slice(FEATURED_COUNT);

  return (
    <section id="projects" className="py-24">
      <Container>
        <SectionBadge eyebrow="Projects" title="What I've shipped" />

        <ScrollReveal>
          {/* Featured projects */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>

          {/* Compact grid for remaining */}
          {rest.length > 0 ? (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((project) => (
                <ProjectCompactCard key={project.name} project={project} />
              ))}
            </div>
          ) : null}
        </ScrollReveal>
      </Container>
    </section>
  );
}
