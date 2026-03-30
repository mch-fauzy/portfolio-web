import { HeroSection } from "@/components/shared/sections/hero/hero-section";
import { AboutSection } from "@/components/shared/sections/about/about-section";
import { ExperienceSection } from "@/components/shared/sections/experience/experience-section";
import { ProjectsSection } from "@/components/shared/sections/projects/projects-section";
import { SkillsSection } from "@/components/shared/sections/skills/skills-section";
import { ContactSection } from "@/components/shared/sections/contact/contact-section";
import { SiteFooter } from "@/shared/components/site-footer";
import { SiteHeader } from "@/shared/components/site-header";
import { BackToTop } from "@/shared/components/back-to-top";
import { appConfig } from "@/shared/lib/config";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <div className="pointer-events-none absolute inset-x-0 top-[-10%] z-[-1] h-[480px] bg-[radial-gradient(circle_at_top,_rgba(82,118,234,0.18),_transparent_60%)]" />
      <SiteHeader brandName={appConfig.headerName} />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <SiteFooter brandName={appConfig.footerName} />
      <BackToTop />
    </div>
  );
}
