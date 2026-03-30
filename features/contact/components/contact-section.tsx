import Link from "next/link";
import { Container } from "@/shared/components/container";
import { SectionBadge } from "@/shared/components/section-badge";
import { ScrollReveal } from "@/shared/components/scroll-reveal";
import { Button } from "@/shared/components/ui/button";
import { contact } from "@/features/contact/constants/contact.constants";
import { socialLinks } from "@/shared/constants/navigation.constants";

export function ContactSection() {
  return (
    <section id="contact" className="py-24">
      <Container>
        <ScrollReveal>
          <div className="text-center">
            <SectionBadge
              eyebrow="Contact"
              title="Let's build something."
              align="center"
            />
            <p className="-mt-8 mb-8 text-sm text-muted-foreground">
              Got a project in mind? I&apos;d love to hear about it.
            </p>

            <Button
              asChild
              className="rounded-sm px-8 text-sm font-bold uppercase tracking-wider"
            >
              <Link href={`mailto:${contact.email}`}>Get in Touch</Link>
            </Button>

            {/* Social links */}
            <div className="mt-10 flex items-center justify-center gap-4 border-t border-border pt-8">
              {socialLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  target={link.target}
                  rel={link.rel}
                  className="flex size-9 items-center justify-center rounded-md border border-border text-xs text-muted-foreground transition-all hover:border-primary hover:text-primary hover:shadow-[0_0_12px_hsl(var(--primary)/0.2)]"
                  aria-label={link.label}
                >
                  {link.label.slice(0, 2).toUpperCase()}
                </Link>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
