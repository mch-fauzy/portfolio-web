import { Container } from "@/shared/components/container";
import { SectionBadge } from "@/shared/components/section-badge";
import { ScrollReveal } from "@/shared/components/scroll-reveal";
import { experience } from "@/features/experience/constants/experience.constants";
import { TimelineCard } from "@/features/experience/components/timeline-card";

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24">
      <Container>
        <SectionBadge eyebrow="Experience" title="Where I've built things" />

        <ScrollReveal>
          {/* Timeline */}
          <div className="relative max-w-2xl">
            {/* Timeline line */}
            <div className="absolute left-[5px] top-2 bottom-2 w-px bg-gradient-to-b from-primary to-border" />

            {experience.map((item, index) => (
              <TimelineCard key={item.company} item={item} isFirst={index === 0} />
            ))}
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
