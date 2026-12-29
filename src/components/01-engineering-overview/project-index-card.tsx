import Link from "next/link";

import { ArtifactLink } from "@/components/shell/artifact-link";
import { TechBadge } from "@/components/shell/tech-badge";
import { Badge } from "@/components/ui/badge";
import { CardContent, CardHeader } from "@/components/ui/card";
import type { ProjectIndexCard as Project } from "@/types";

export interface ProjectIndexCardProps {
  project: Project;
}

export function ProjectIndexCard({ project }: ProjectIndexCardProps) {
  return (
    <article className="space-y-1 rounded-md border border-border bg-card p-6 shadow-none ring-0">
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 p-0">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <h3 className="text-lg font-semibold leading-snug">
            {project.title}
          </h3>
          {project.liveDemo.state === "available" ? (
            <Badge
              variant="default"
              className="rounded-sm font-mono text-xs font-normal"
            >
              <ArtifactLink artifact={project.liveDemo} label="Live demo" />
            </Badge>
          ) : (
            <ArtifactLink artifact={project.liveDemo} label="Live demo" />
          )}
        </div>
        <Link
          href={`/systems/${encodeURIComponent(project.slug)}`}
          data-profile-link
          className="text-sm font-medium hover:underline"
        >
          Inspect Architecture →
        </Link>
      </CardHeader>
      <CardContent className="flex flex-col gap-3 p-0">
        <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
          {project.oneLineArchitectureHook}
        </p>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {project.verifiedStack.slice(0, 5).map((item) => (
              <TechBadge key={item}>{item}</TechBadge>
            ))}
          </div>
          <ArtifactLink artifact={project.repo} label="Source repository" />
        </div>
      </CardContent>
    </article>
  );
}
