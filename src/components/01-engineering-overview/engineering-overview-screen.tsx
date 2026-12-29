import { AppShell } from "@/components/shell/app-shell";
import { MobileHeader } from "@/components/shell/mobile-header";
import type { PageLink } from "@/components/shell/mobile-header";
import { ProfileViews } from "@/components/shell/profile-views";
import { ScreenError } from "@/components/shell/screen-states";
import { Separator } from "@/components/ui/separator";
import type {
  EngineeringOverviewData,
  ExperienceEntry,
  ProjectIndexCard,
  ScreenProps,
} from "@/types";
import { EducationEntry } from "./education-entry";
import { EngineerProfileHero } from "./engineer-profile-hero";
import { ExperienceEntry as ExperienceEntryView } from "./experience-entry";
import { ProjectIndexCard as ProjectIndexCardView } from "./project-index-card";
import { Skeleton } from "../ui/skeleton";

function OverviewSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="flex flex-col gap-4">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-4 w-full max-w-md" />
      {[0, 1, 2, 3].map((item) => (
        <Skeleton key={item} className="h-32" />
      ))}
      <span className="sr-only">Loading</span>
    </div>
  );
}

/**
 * Home screen (spec 0005 AC-1, AC-3). The shell, section ids and page links
 * are variant-agnostic; the hero rail and the two ordered lists are rendered
 * once per variant through ProfileViews.
 */
export function EngineeringOverviewScreen({
  data,
  state = "default",
}: ScreenProps<EngineeringOverviewData>) {
  const pageLinks: PageLink[] = [
    { label: `Selected Systems (${data.projects.length})`, href: "#systems" },
    { label: "Experience Timeline", href: "#experience" },
    { label: "Education", href: "#education" },
    { label: "Full Experience Timeline", href: "/experience" },
    { label: "Technical Skills", href: "/skills" },
  ];

  const rail = (
    <EngineerProfileHero profile={data.profile} pageLinks={pageLinks} />
  );

  return (
    <div id="top" className="min-h-screen">
      <MobileHeader handle={data.profile.handle} pageLinks={pageLinks} />
      <AppShell rail={rail} railClassName="lg:w-76">
        {state === "loading" ? (
          <OverviewSkeleton />
        ) : state === "error" ? (
          <ScreenError />
        ) : (
          <div className="flex flex-col gap-10">
            <section
              id="systems"
              aria-labelledby="systems-heading"
              className="flex scroll-mt-20 flex-col gap-4">
              <div className="flex flex-col gap-1">
                <h2
                  id="systems-heading"
                  className="text-2xl font-semibold tracking-tight">
                  Selected Systems
                </h2>
                <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
                  Inspectable production architectures covering async queues,
                  webhook sync, and multi-tenant isolation.
                </p>
              </div>
              <ProfileViews
                render={(view) => (
                  <div className="flex flex-col gap-4">
                    {view.projects.map((project: ProjectIndexCard) => (
                      <ProjectIndexCardView
                        key={project.slug}
                        project={project}
                      />
                    ))}
                  </div>
                )}
              />
            </section>
            <Separator />
            <section
              id="experience"
              aria-labelledby="experience-heading"
              className="flex scroll-mt-20 flex-col gap-4">
              <h2
                id="experience-heading"
                className="text-2xl font-semibold tracking-tight">
                Experience
              </h2>
              <ProfileViews
                render={(view) => (
                  <div className="flex flex-col gap-4">
                    {view.experience.map((experience: ExperienceEntry) => (
                      <ExperienceEntryView
                        key={experience.id}
                        experience={experience}
                      />
                    ))}
                  </div>
                )}
              />
            </section>
            <Separator />
            <section
              id="education"
              aria-labelledby="education-heading"
              className="flex scroll-mt-20 flex-col gap-4">
              <h2
                id="education-heading"
                className="text-2xl font-semibold tracking-tight">
                Education
              </h2>
              <EducationEntry education={data.education} />
            </section>
          </div>
        )}
      </AppShell>
    </div>
  );
}
