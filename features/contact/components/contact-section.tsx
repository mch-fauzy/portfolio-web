import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/shared/components/container';
import { SectionBadge } from '@/shared/components/section-badge';
import { ScrollReveal } from '@/shared/components/scroll-reveal';
import { Button } from '@/shared/components/ui/button';
import { CONTACT } from '@/features/contact/constants/contact';
import { SOCIAL_LINKS } from '@/shared/constants/navigation';

export function ContactSection() {
  return (
    <section id="contact" className="py-24">
      <Container>
        <ScrollReveal>
          <div className="text-center">
            <SectionBadge eyebrow="Contact" title="Let's build something." align="center" />
            <p className="-mt-8 mb-8 text-sm text-muted-foreground">
              Got a project in mind? I&apos;d love to hear about it.
            </p>

            <Button asChild className="rounded-sm px-8 text-sm font-bold uppercase tracking-wider">
              <Link href={`mailto:${CONTACT.email}`}>Get in Touch</Link>
            </Button>

            {/* Social links */}
            <div className="mt-10 flex items-center justify-center gap-4 border-t border-border pt-8">
              {SOCIAL_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  target={link.target}
                  rel={link.rel}
                  className="flex size-9 items-center justify-center rounded-md border border-border text-xs text-muted-foreground transition-all hover:border-primary hover:text-primary hover:shadow-[0_0_12px_hsl(var(--primary)/0.2)]"
                  aria-label={link.label}
                >
                  <Image
                    src={link.icon}
                    alt={link.label}
                    width={16}
                    height={16}
                    className="invert"
                  />
                </Link>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
