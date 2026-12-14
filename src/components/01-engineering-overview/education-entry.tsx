import { Card, CardContent } from "@/components/ui/card";
import type { EducationEntry as Education } from "@/types";

export interface EducationEntryProps {
  education: Education;
}

export function EducationEntry({ education }: EducationEntryProps) {
  return (
    <Card className="rounded-md border border-border p-6 shadow-none ring-0">
      <CardContent className="flex flex-wrap items-center justify-between gap-2 p-0">
        <div>
          <h3 className="text-lg font-medium leading-snug">
            {education.degree}
          </h3>
          <p className="text-sm text-muted-foreground">
            {education.institution}
          </p>
          {education.detail && (
            <p className="text-sm text-muted-foreground">{education.detail}</p>
          )}
        </div>
        <span className="font-mono text-xs tabular-nums text-muted-foreground">
          {education.graduationYear}
        </span>
      </CardContent>
    </Card>
  );
}
