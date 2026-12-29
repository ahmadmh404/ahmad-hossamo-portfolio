import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { ArtifactLink } from "@/components/shell/artifact-link";
import { TechBadge } from "@/components/shell/tech-badge";
import { CopyEmailButton } from "@/components/shell/copy-email-button";
import { Separator } from "@/components/ui/separator";
import type { CaseStudyDetail } from "@/types";
import type { PageLink } from "@/components/shell/mobile-header";
import { shortCoreStackLabels } from "@/data";

export interface CaseStudyRailProps {
  caseStudy: CaseStudyDetail;
  profileEmail: string;
  pageLinks: PageLink[];
}

export function CaseStudyRail({
  caseStudy,
  profileEmail,
  pageLinks,
}: CaseStudyRailProps) {
  return (
    <div className="flex flex-col gap-6 rounded-md border border-border bg-card p-6 text-card-foreground">
      <Link
        href="/#systems"
        data-profile-link
        className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to Systems Index
      </Link>

      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs text-muted-foreground">
            CASE STUDY · {caseStudy.caseStudyNumber}
          </span>
        </div>
        <h2 className="text-2xl font-semibold tracking-tight">
          {caseStudy.title}
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {caseStudy.summary}
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {shortCoreStackLabels(caseStudy.verifiedStack).map((item) => (
          <TechBadge key={item}>{item}</TechBadge>
        ))}
      </div>

      <div className="flex flex-col gap-2">
        <ArtifactLink
          artifact={caseStudy.liveDemo}
          label="Live demo"
          buttonAppearance
          className="bg-primary text-primary-foreground hover:bg-primary/90"
        />
        <ArtifactLink
          artifact={caseStudy.repo}
          label="Source repository"
          buttonAppearance
        />
      </div>

      <Separator />

      <nav aria-label="On this page" className="flex flex-col gap-2">
        <span className="font-mono text-xs text-muted-foreground">
          ON THIS PAGE
        </span>
        {pageLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            {link.label}
          </a>
        ))}
      </nav>

      <Separator />

      <CopyEmailButton email={profileEmail} />
    </div>
  );
}