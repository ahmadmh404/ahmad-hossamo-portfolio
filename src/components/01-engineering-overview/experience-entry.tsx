import type { ExperienceEntry as Experience } from "@/types";

const MONTH_ABBREVIATIONS: Record<string, string> = {
  January: "Jan",
  February: "Feb",
  March: "Mar",
  April: "Apr",
  May: "May",
  June: "Jun",
  July: "Jul",
  August: "Aug",
  September: "Sep",
  October: "Oct",
  November: "Nov",
  December: "Dec",
};

interface PeriodSide {
  year?: string;
  month?: string;
  present?: boolean;
}

function parsePeriodSide(value: string): PeriodSide | null {
  const trimmed = value.trim();
  if (trimmed === "Present") {
    return { present: true };
  }
  const monthYear = trimmed.match(/^([A-Za-z]+)\s+(\d{4})$/);
  if (monthYear) {
    const monthName = monthYear[1];
    const yearValue = monthYear[2];
    if (!monthName || !yearValue) {
      return null;
    }
    const abbreviation = MONTH_ABBREVIATIONS[monthName];
    if (!abbreviation) {
      return null;
    }
    return { month: abbreviation, year: yearValue };
  }
  const yearOnly = trimmed.match(/^(\d{4})$/);
  if (yearOnly) {
    const yearValue = yearOnly[1];
    if (!yearValue) {
      return null;
    }
    return { year: yearValue };
  }
  return null;
}

export function formatExperiencePeriod(period: string): string {
  const sides = period.split(" - ");
  if (sides.length !== 2) {
    return period;
  }
  const start = parsePeriodSide(sides[0] ?? "");
  const end = parsePeriodSide(sides[1] ?? "");
  if (!start || !end) {
    return period;
  }

  if (end.present) {
    if (!start.year) {
      return period;
    }
    return `${start.year} – Present`;
  }

  if (start.year && end.year && start.year !== end.year) {
    return `${start.year} – ${end.year}`;
  }

  if (
    start.year &&
    end.year &&
    start.year === end.year &&
    start.month &&
    end.month
  ) {
    return `${start.month} – ${end.month} ${start.year}`;
  }

  return period;
}

export interface ExperienceEntryProps {
  experience: Experience;
}

export function ExperienceEntry({ experience }: ExperienceEntryProps) {
  return (
    <article className="flex flex-col gap-1 border-l border-border pl-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-lg font-medium leading-snug">{experience.role}</h3>
        <span className="font-mono text-xs tabular-nums text-muted-foreground">
          {formatExperiencePeriod(experience.period)}
        </span>
      </div>
      <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
        {experience.summary}
      </p>
    </article>
  );
}
