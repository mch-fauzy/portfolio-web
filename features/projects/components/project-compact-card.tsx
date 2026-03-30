import Link from "next/link";
import type { ProjectItem } from "@/features/projects/types/projects.types";

export function ProjectCompactCard({
  project,
}: {
  readonly project: ProjectItem;
}) {
  const initials = project.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const content = (
    <div className="group rounded-lg border border-border bg-card p-4 transition-all hover:-translate-y-1 hover:border-primary/40">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-md bg-primary/10">
        <span className="font-display text-sm font-bold text-primary/40">
          {initials}
        </span>
      </div>
      <h4 className="text-sm font-bold text-foreground">{project.name}</h4>
      <p className="mt-1 text-xs text-muted-foreground line-clamp-1">
        {project.description}
      </p>
    </div>
  );

  if (project.href) {
    return (
      <Link href={project.href} target="_blank" rel="noopener noreferrer">
        {content}
      </Link>
    );
  }

  return content;
}
