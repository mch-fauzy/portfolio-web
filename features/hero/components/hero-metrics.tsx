"use client";

import { useScrollReveal } from "@/shared/hooks/use-scroll-reveal";
import { useCountUp } from "@/shared/hooks/use-count-up";
import { heroMetrics } from "@/features/hero/constants/hero.constants";

const HERO_SCROLL_THRESHOLD = 0.1;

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

export function HeroMetrics() {
  const { ref, isVisible } = useScrollReveal(HERO_SCROLL_THRESHOLD);

  return (
    <div
      ref={ref}
      className="animate-hero-enter mt-10 flex flex-wrap gap-6 border-t border-border pt-6 sm:gap-8"
      style={DELAY_320}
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
  );
}

const DELAY_320 = { animationDelay: "320ms" } as const;
