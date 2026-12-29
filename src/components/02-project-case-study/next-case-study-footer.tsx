import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Separator } from "@/components/ui/separator";
import type { CaseStudyDetail } from "@/types";

export interface NextCaseStudyFooterProps {
  caseStudy: CaseStudyDetail;
}

export function NextCaseStudyFooter({ caseStudy }: NextCaseStudyFooterProps) {
  const next = caseStudy.nextCaseStudy;

  const eyebrow = next ? "Next System" : "All systems";
  const title = next ? next.title : "Selected Systems";
  const href = next ? `/systems/${next.slug}` : "/#systems";

  return (
    <>
      <Separator />
      <Link
        href={href}
        data-profile-link
        className="group flex items-center gap-4 rounded-md border border-border bg-card p-6 text-card-foreground transition-colors hover:bg-secondary"
      >
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="font-mono text-xs text-muted-foreground">
            {eyebrow}
          </span>
          <span className="text-lg font-semibold">{title}</span>
        </div>
        <ArrowRight
          className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </Link>
    </>
  );
}
