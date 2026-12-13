import type { ExperienceEntry as Experience } from "@/types";

export interface ExperienceEntryProps {
  experience: Experience;
}

export function ExperienceEntry({ experience }: ExperienceEntryProps) {
  return (
    <article className="flex flex-col gap-1 border-l border-border pl-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-lg font-medium leading-snug">
          {experience.role}
          {experience.organization ? ` · ${experience.organization}` : ""}
        </h3>
        <span className="font-mono text-xs tabular-nums text-muted-foreground">
          {experience.period}
        </span>
      </div>
      <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
        {experience.summary}
      </p>
    </article>
  );
}
