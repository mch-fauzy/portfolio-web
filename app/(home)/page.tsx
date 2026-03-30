import { SiteHeader } from '@/shared/components/site-header';
import { SiteFooter } from '@/shared/components/site-footer';
import { BackToTop } from '@/shared/components/back-to-top';
import { HeroSection } from '@/features/hero/components/hero-section';
import { AboutSection } from '@/features/about/components/about-section';
import { ExperienceSection } from '@/features/experience/components/experience-section';
import { ProjectsSection } from '@/features/projects/components/projects-section';
import { SkillsSection } from '@/features/skills/components/skills-section';
import { ContactSection } from '@/features/contact/components/contact-section';

export default function HomePage() {
  return (
    <div className="relative flex min-h-svh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <BackToTop />
    </div>
  );
}
