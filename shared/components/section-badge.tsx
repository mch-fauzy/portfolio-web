import { cn } from "@/shared/utils/cn";
import type { SectionBadgeProps } from "@/shared/types/components.types";

export function SectionBadge({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionBadgeProps) {
  return (
    <div
      className={cn(
        "mb-12",
        align === "center" && "text-center",
        className
      )}
    >
      <span className="mb-3 inline-block font-mono text-xs font-semibold uppercase tracking-[0.25em] text-primary">
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  );
}
