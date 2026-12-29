import Link from "next/link";

import { formatExperiencePeriod } from "@/components/01-engineering-overview/experience-entry";
import { TechBadge } from "@/components/shell/tech-badge";
import type { ExperienceEntry } from "@/types";

export interface TimelineEntryProps {
  experience: ExperienceEntry;
  /** Scopes anchor ids for the non-default variant (spec 0005 AC-1). */
  idPrefix?: string;
}

export function TimelineEntry({ experience, idPrefix = "" }: TimelineEntryProps) {
  return (
    <article
      id={`${idPrefix}role-${experience.id}`}
      className="border-l border-border pl-6 flex flex-col gap-4 scroll-mt-20"
    >
      <div className="border border-border rounded-md bg-card p-6 text-card-foreground flex flex-col gap-4">
        <header className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs tabular-nums text-muted-foreground">
              {formatExperiencePeriod(experience.period)}
            </span>
            <TechBadge>{experience.kindLabel}</TechBadge>
          </div>
          <h3 className="text-lg font-semibold leading-snug">
            {experience.role}
          </h3>
          <p className="text-sm font-medium">{experience.organization}</p>
          <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
            {experience.summary}
          </p>
        </header>

        {experience.architecturalHighlights.length > 0 && (
          <ul className="flex flex-col gap-2 list-disc list-inside text-sm leading-relaxed">
            {experience.architecturalHighlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        )}

        {experience.verifiedArtifacts.length > 0 && (
          <footer className="pt-2 border-t border-border flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-muted-foreground">
              Verified Artifacts:
            </span>
            {experience.verifiedArtifacts.map((artifact) => (
              <Link
                key={artifact.slug}
                href={`/systems/${artifact.slug}`}
                data-profile-link
                className="px-2 py-0.5 rounded-sm bg-secondary text-secondary-foreground font-mono text-xs hover:bg-secondary/80"
              >
                {artifact.title} →
              </Link>
            ))}
          </footer>
        )}
      </div>
    </article>
  );
}
