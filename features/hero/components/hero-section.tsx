"use client";

import Image from "next/image";
import Link from "next/link";
import { Container } from "@/shared/components/container";
import { Button } from "@/shared/components/ui/button";
import { heroMetrics, heroProfileImage } from "@/features/hero/constants/hero.constants";
import { useScrollReveal } from "@/shared/hooks/use-scroll-reveal";
import { useCountUp } from "@/shared/hooks/use-count-up";

function MetricCounter({
  value,
  label,
  isVisible,
}: {
  readonly value: string;
  readonly label: string;
  readonly isVisible: boolean;
}) {
  const numericMatch = value.match(/^(\d+)/);
  const numericPart = numericMatch ? parseInt(numericMatch[1], 10) : 0;
  const suffix = value.replace(/^\d+/, "");
  const count = useCountUp(numericPart, isVisible);

  return (
    <div>
      <span className="text-xl font-extrabold text-primary sm:text-2xl">
        {numericPart > 0 ? count : ""}
        {suffix}
      </span>
      <span className="ml-2 text-xs uppercase tracking-wider text-muted-foreground/80">
        {label}
      </span>
    </div>
  );
}

export function HeroSection() {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section id="hero" className="relative min-h-screen" ref={ref}>
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <Container className="relative flex min-h-screen items-center">
        <div className="grid w-full gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          {/* Left: Content */}
          <div className="flex flex-col justify-center">
            <span
              className="animate-hero-enter mb-4 inline-block font-mono text-xs font-semibold uppercase tracking-[0.3em] text-primary"
              style={{ animationDelay: "0ms" }}
            >
              Software Engineer
            </span>

            <h1
              className="animate-hero-enter font-display text-4xl font-black leading-[1.05] tracking-tighter sm:text-5xl lg:text-6xl"
              style={{ animationDelay: "80ms" }}
            >
              Building
              <br />
              systems that
              <br />
              <span className="text-primary">scale.</span>
            </h1>

            <p
              className="animate-hero-enter mt-5 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base"
              style={{ animationDelay: "160ms" }}
            >
              Backend engineer crafting robust APIs, system integrations, and
              scalable architectures.
            </p>

            <div
              className="animate-hero-enter mt-8 flex gap-3"
              style={{ animationDelay: "240ms" }}
            >
              <Button asChild className="rounded-sm px-6 text-sm font-bold uppercase tracking-wider">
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

            {/* Metrics */}
            <div
              className="animate-hero-enter mt-10 flex flex-wrap gap-6 border-t border-border pt-6 sm:gap-8"
              style={{ animationDelay: "320ms" }}
            >
              {heroMetrics.map((metric) => (
                <MetricCounter
                  key={metric.label}
                  value={metric.value}
                  label={metric.description}
                  isVisible={isVisible}
                />
              ))}
            </div>
          </div>

          {/* Right: Profile Image */}
          <div
            className="animate-hero-enter flex items-center justify-center lg:border-l lg:border-border lg:pl-16"
            style={{ animationDelay: "400ms" }}
          >
            <div className="relative">
              <div className="absolute -inset-4 rounded-full bg-primary/10 blur-2xl" />
              <Image
                src={heroProfileImage.src}
                width={heroProfileImage.width}
                height={heroProfileImage.height}
                alt={heroProfileImage.alt}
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
