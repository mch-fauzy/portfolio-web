import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/shared/components/container';
import { Button } from '@/shared/components/ui/button';
import { HERO_PROFILE_IMAGE } from '@/features/hero/constants/hero';
import { HeroMetrics } from '@/features/hero/components/hero-metrics';

const DELAY_0 = { animationDelay: '0ms' } as const;
const DELAY_80 = { animationDelay: '80ms' } as const;
const DELAY_160 = { animationDelay: '160ms' } as const;
const DELAY_240 = { animationDelay: '240ms' } as const;
const DELAY_400 = { animationDelay: '400ms' } as const;

export function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <Container className="relative flex min-h-screen items-center">
        <div className="grid w-full gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div className="flex flex-col justify-center">
            <span
              className="animate-hero-enter mb-4 inline-block font-mono text-xs font-semibold uppercase tracking-[0.3em] text-primary"
              style={DELAY_0}
            >
              Software Engineer
            </span>

            <h1
              className="animate-hero-enter font-display text-4xl font-black leading-[1.05] tracking-tighter sm:text-5xl lg:text-6xl"
              style={DELAY_80}
            >
              Building
              <br />
              systems that
              <br />
              <span className="text-primary">scale.</span>
            </h1>

            <p
              className="animate-hero-enter mt-5 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base"
              style={DELAY_160}
            >
              Backend engineer crafting robust APIs, system integrations, and scalable
              architectures.
            </p>

            <div className="animate-hero-enter mt-8 flex gap-3" style={DELAY_240}>
              <Button
                asChild
                className="rounded-sm px-6 text-sm font-bold uppercase tracking-wider"
              >
                <Link href="#projects">View Work</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-sm border-border px-6 text-sm font-bold uppercase tracking-wider text-muted-foreground hover:border-primary hover:text-primary"
              >
                <Link href="#contact">Contact</Link>
              </Button>
            </div>

            <HeroMetrics />
          </div>

          <div
            className="animate-hero-enter flex items-center justify-center lg:border-l lg:border-border lg:pl-16"
            style={DELAY_400}
          >
            <div className="relative">
              <div className="absolute -inset-4 rounded-full bg-primary/10 blur-2xl" />
              <Image
                src={HERO_PROFILE_IMAGE.src}
                width={HERO_PROFILE_IMAGE.width}
                height={HERO_PROFILE_IMAGE.height}
                alt={HERO_PROFILE_IMAGE.alt}
                sizes="(min-width: 1024px) 384px, (min-width: 640px) 320px, 256px"
                priority
                className="relative size-64 rounded-full border-2 border-border object-cover shadow-2xl sm:size-80 lg:size-96"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
