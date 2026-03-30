"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import type { ExperienceItem } from "@/features/experience/types/experience.types";

export function TimelineCard({
  item,
  isFirst,
}: {
  readonly item: ExperienceItem;
  readonly isFirst: boolean;
}) {
  const [expanded, setExpanded] = useState(isFirst);

  return (
    <div className="relative pb-8 pl-8 last:pb-0">
      {/* Timeline dot */}
      <div
        className={cn(
          "absolute left-0 top-1.5 size-3 rounded-full",
          isFirst
            ? "bg-primary shadow-[0_0_12px_hsl(var(--primary)/0.5)]"
            : "border-2 border-border bg-muted"
        )}
      />

      {/* Card */}
      <div
        className="cursor-pointer rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/40"
        onClick={() => setExpanded(!expanded)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setExpanded(!expanded);
          }
        }}
      >
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-sm font-bold text-foreground sm:text-base">
              {item.role}
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              {item.company} &middot; {item.employmentType} &middot;{" "}
              {item.period}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {isFirst && (
              <span className="rounded-sm bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
                Current
              </span>
            )}
            <ChevronDown
              className={cn(
                "size-4 text-muted-foreground transition-transform",
                expanded && "rotate-180"
              )}
            />
          </div>
        </div>

        {expanded ? (
          <div className="mt-4 border-t border-border pt-4">
            {item.summary ? (
              <p className="mb-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {item.summary}
              </p>
            ) : null}

            {item.achievements.length > 0 ? (
              <ul className="mb-4 space-y-1.5">
                {item.achievements.map((achievement) => (
                  <li
                    key={achievement}
                    className="flex items-start gap-2 text-xs text-muted-foreground sm:text-sm"
                  >
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                    {achievement}
                  </li>
                ))}
              </ul>
            ) : null}

            <div className="flex flex-wrap gap-1.5">
              {item.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-sm border border-border px-2 py-0.5 text-[10px] text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
