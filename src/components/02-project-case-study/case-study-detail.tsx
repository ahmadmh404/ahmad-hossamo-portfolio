import Link from "next/link";

import { CodeBlock } from "./code-block";
import type { CaseStudyDetail as CaseStudyDetailData } from "@/types";
import { InspectionPanel } from "./inspection-panel";
import { NextCaseStudyFooter } from "./next-case-study-footer";
import { ProseSection } from "./prose-section";

export interface CaseStudyDetailProps {
  caseStudy: CaseStudyDetailData;
}

export function CaseStudyDetail({ caseStudy }: CaseStudyDetailProps) {
  return (
    <div className="flex flex-col gap-12">
      <header className="flex flex-col gap-2">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground"
        >
          <Link href="/#systems" data-profile-link className="hover:text-foreground">
            Systems Index
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-foreground">{caseStudy.slug}</span>
        </nav>
        <h1 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
          {caseStudy.title} Architecture
        </h1>
        <p className="max-w-prose text-pretty text-base leading-relaxed text-muted-foreground">
          {caseStudy.subtitle}
        </p>
      </header>

      <InspectionPanel
        nodes={caseStudy.systemFlowNodes}
        tradeOffs={caseStudy.keyTradeOffs}
        sectionIds={caseStudy.sections.map((section) => section.id)}
        codeSlot={
          <CodeBlock
            filename={caseStudy.snippet.filename}
            language={caseStudy.snippet.language}
            code={caseStudy.snippet.code}
          />
        }
        proseSlot={
          <div className="flex flex-col gap-10 p-4 sm:p-6">
            {caseStudy.sections.map((section) => (
              <ProseSection key={section.id} section={section} />
            ))}
          </div>
        }
      />

      <NextCaseStudyFooter caseStudy={caseStudy} />
    </div>
  );
}