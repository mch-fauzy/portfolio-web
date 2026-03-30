"use client";

import { cn } from "@/shared/utils/cn";
import { useScrollReveal } from "@/shared/hooks/use-scroll-reveal";

export function ScrollReveal({
  children,
  className,
}: {
  readonly children: React.ReactNode;
  readonly className?: string;
}) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-500",
        isVisible
          ? "translate-y-0 opacity-100"
          : "translate-y-6 opacity-0",
        className
      )}
    >
      {children}
    </div>
  );
}
