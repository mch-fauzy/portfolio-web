"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/features/projects/types/projects.types";
import { Button } from "@/shared/components/ui/button";
import { ProjectCarousel } from "@/features/projects/components/project-carousel";

export function ProjectCard({ project }: { readonly project: ProjectItem }) {
  const initials = project.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="group overflow-hidden rounded-lg border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_8px_30px_hsl(var(--primary)/0.1)]">
      {/* Carousel / Fallback */}
      <div className="aspect-video">
        {project.galleries && project.galleries.length > 0 ? (
          <ProjectCarousel items={project.galleries} />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-primary/10 to-card">
            <span className="font-display text-4xl font-black text-primary/15">
              {initials}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-foreground">{project.name}</h3>
        <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
          {project.description}
        </p>

        {/* Impact */}
        <p className="mt-3 border-t border-border pt-3 text-xs font-semibold text-primary">
          {project.impact}
        </p>

        {/* Stack */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.stack.map((item) => (
            <span
              key={item}
              className="rounded-sm border border-border px-2 py-0.5 text-[10px] text-muted-foreground"
            >
              {item}
            </span>
          ))}
        </div>

        {/* Demo link */}
        {project.href ? (
          <Button
            asChild
            variant="outline"
            size="sm"
            className="mt-4 w-full rounded-sm border-border text-xs uppercase tracking-wider text-muted-foreground hover:border-primary hover:text-primary"
          >
            <Link href={project.href} target="_blank" rel="noopener noreferrer">
              View Demo
              <ArrowUpRight className="ml-1 size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Button>
        ) : null}
      </div>
    </div>
  );
}
