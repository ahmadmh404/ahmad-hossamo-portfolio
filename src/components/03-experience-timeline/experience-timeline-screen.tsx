import Link from "next/link";

import { AppShell } from "@/components/shell/app-shell";
import { MobileHeader } from "@/components/shell/mobile-header";
import type { PageLink } from "@/components/shell/mobile-header";
import { ProfileViews, viewIdPrefix } from "@/components/shell/profile-views";
import { ScreenError, ScreenSkeleton } from "@/components/shell/screen-states";
import { Separator } from "@/components/ui/separator";
import type { ExperienceTimelineData, ScreenProps } from "@/types";
import { EducationEntry } from "@/components/01-engineering-overview/education-entry";
import { EngineerProfileHero } from "@/components/01-engineering-overview/engineer-profile-hero";
import { TimelineEntry } from "./timeline-entry";

/**
 * Experience timeline (spec 0005 AC-3). The shell and page anchors are
 * variant-agnostic; the rail hero, the intro text and the ordered entries
 * come from the selected view.
 */
export function ExperienceTimelineScreen({
  data,
  state = "default",
}: ScreenProps<ExperienceTimelineData>) {
  const pageLinks: PageLink[] = [
    ...data.experience.map((experience) => ({
      label: experience.role,
      href: `#role-${experience.id}`,
    })),
    { label: "Education", href: "#education" },
  ];

  const rail = (
    <EngineerProfileHero profile={data.profile} pageLinks={pageLinks} />
  );

  return (
    <div id="top" className="min-h-screen">
      <MobileHeader handle={data.profile.handle} pageLinks={pageLinks} />
      <AppShell rail={rail} railClassName="lg:w-76">
        {state === "loading" ? (
          <ScreenSkeleton />
        ) : state === "error" ? (
          <ScreenError />
        ) : (
          <div className="flex flex-col gap-10">
            <header className="flex flex-col gap-2">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                <Link href="/#systems" data-profile-link>
                  Systems Index
                </Link>
                <span aria-hidden="true"> / </span>
                <span>experience</span>
              </nav>
              <h2 className="text-balance text-2xl font-semibold tracking-tight">
                Technical Experience & History
              </h2>
              <ProfileViews
                render={(view) => (
                  <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
                    {view.profile.summaryProse}
                  </p>
                )}
              />
            </header>

            <section
              aria-labelledby="timeline-heading"
              className="flex flex-col gap-6">
              <h2 id="timeline-heading" className="sr-only scroll-mt-20">
                Professional History
              </h2>
              <ProfileViews
                render={(view) => {
                  const prefix = viewIdPrefix(view.variant);
                  return (
                    <div className="flex flex-col gap-6">
                      {view.experience.map((experience) => (
                        <TimelineEntry
                          key={experience.id}
                          experience={experience}
                          idPrefix={prefix}
                        />
                      ))}
                    </div>
                  );
                }}
              />
            </section>

            <Separator />

            <section
              id="education"
              aria-labelledby="education-heading"
              className="flex flex-col gap-4 scroll-mt-20">
              <h2
                id="education-heading"
                className="text-2xl font-semibold tracking-tight">
                Education & Foundations
              </h2>
              <EducationEntry education={data.education} />
            </section>
          </div>
        )}
      </AppShell>
    </div>
  );
}
