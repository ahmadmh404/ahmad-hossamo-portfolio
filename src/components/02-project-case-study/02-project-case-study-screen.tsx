import { AppShell } from "@/components/shell/app-shell";
import { MobileHeader } from "@/components/shell/mobile-header";
import type { PageLink } from "@/components/shell/mobile-header";
import { ScreenError } from "@/components/shell/screen-states";
import type { CaseStudyScreenData, ScreenProps } from "@/types";
import { CaseStudyRail } from "./case-study-rail";
import { CaseStudyDetail } from "./case-study-detail";
import { Skeleton } from "../ui/skeleton";

function CaseStudySkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="flex flex-col gap-6"
    >
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-12 w-72 max-w-full" />
      <Skeleton className="h-32 w-full" />
      <Skeleton className="h-72 w-full" />
      <Skeleton className="h-32 w-full" />
      <span className="sr-only">Loading</span>
    </div>
  );
}

export function CaseStudyScreen({
  data,
  state = "default",
}: ScreenProps<CaseStudyScreenData>) {
  const { caseStudy } = data;

  const pageLinks: PageLink[] = [
    { label: "System Inspection", href: "#inspection-panel" },
    ...caseStudy.sections.map((section) => ({
      label: section.heading,
      href: `#${section.id}`,
    })),
  ];

  const rail = (
    <CaseStudyRail
      caseStudy={caseStudy}
      profileEmail={data.profile.email}
      pageLinks={pageLinks}
    />
  );

  return (
    <div id="top" className="min-h-screen">
      <MobileHeader handle={data.profile.handle} pageLinks={pageLinks} />
      <AppShell rail={rail} railClassName="lg:w-70">
        {state === "loading" ? (
          <CaseStudySkeleton />
        ) : state === "error" ? (
          <ScreenError />
        ) : (
          <CaseStudyDetail caseStudy={caseStudy} />
        )}
      </AppShell>
    </div>
  );
}