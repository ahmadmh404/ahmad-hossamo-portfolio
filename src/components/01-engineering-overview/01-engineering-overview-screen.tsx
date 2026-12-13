import { AppShell } from "@/components/shell/app-shell";
import { MobileHeader } from "@/components/shell/mobile-header";
import type { PageLink } from "@/components/shell/mobile-header";
import { ScreenError } from "@/components/shell/screen-states";
import { Separator } from "@/components/ui/separator";
import type { EngineeringOverviewData, ScreenProps } from "@/types";
import { EducationEntry } from "./education-entry";
import { EngineerProfileHero } from "./engineer-profile-hero";
import { ExperienceEntry } from "./experience-entry";
import { ProjectIndexCard } from "./project-index-card";
import { Skeleton } from "../ui/skeleton";

function OverviewSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="flex flex-col gap-4"
    >
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-4 w-full max-w-md" />
      {[0, 1, 2, 3].map((item) => (
        <Skeleton key={item} className="h-32" />
      ))}
      <span className="sr-only">Loading</span>
    </div>
  );
}

export function EngineeringOverviewScreen({
  data,
  state = "default",
}: ScreenProps<EngineeringOverviewData>) {
  const pageLinks: PageLink[] = [
    { label: `Selected Systems (${data.projects.length})`, href: "#systems" },
    { label: "Experience Timeline", href: "#experience" },
    { label: "Education", href: "#education" },
  ];

  const rail = (
    <EngineerProfileHero profile={data.profile} pageLinks={pageLinks} />
  );

  return (
    <div id="top" className="min-h-screen lg:[&>div>aside]:w-[280px]">
      <MobileHeader
        handle={data.profile.handle}
        // navItems={[]}
        pageLinks={pageLinks}
      />
      <AppShell rail={rail}>
        {state === "loading" ? (
          <OverviewSkeleton />
        ) : state === "error" ? (
          <ScreenError />
        ) : (
          <div className="flex flex-col gap-12">
            <div className="lg:hidden">{rail}</div>
            <section
              id="systems"
              aria-labelledby="systems-heading"
              className="flex scroll-mt-20 flex-col gap-4"
            >
              <div className="flex flex-col gap-1">
                <h2
                  id="systems-heading"
                  className="text-2xl font-semibold tracking-tight"
                >
                  Selected Systems
                </h2>
                <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
                  Inspectable production architectures covering async queues,
                  webhook sync, and multi-tenant isolation.
                </p>
              </div>
              <div className="flex flex-col gap-4">
                {data.projects.map((project) => (
                  <ProjectIndexCard key={project.slug} project={project} />
                ))}
              </div>
            </section>
            <Separator />
            <section
              id="experience"
              aria-labelledby="experience-heading"
              className="flex scroll-mt-20 flex-col gap-4"
            >
              <h2
                id="experience-heading"
                className="text-2xl font-semibold tracking-tight"
              >
                Experience
              </h2>
              <div className="flex flex-col gap-4">
                {data.experience.map((experience) => (
                  <ExperienceEntry
                    key={experience.id}
                    experience={experience}
                  />
                ))}
              </div>
            </section>
            <Separator />
            <section
              id="education"
              aria-labelledby="education-heading"
              className="flex scroll-mt-20 flex-col gap-4"
            >
              <h2
                id="education-heading"
                className="text-2xl font-semibold tracking-tight"
              >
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
