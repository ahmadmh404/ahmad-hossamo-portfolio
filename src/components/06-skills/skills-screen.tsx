import Link from "next/link";

import { AppShell } from "@/components/shell/app-shell";
import { MobileHeader } from "@/components/shell/mobile-header";
import type { PageLink } from "@/components/shell/mobile-header";
import { ProfileViews, viewIdPrefix } from "@/components/shell/profile-views";
import { EngineerProfileHero } from "@/components/01-engineering-overview/engineer-profile-hero";
import { TechBadge } from "@/components/shell/tech-badge";
import { Separator } from "@/components/ui/separator";
import type { EngineerProfileHero as Profile, SkillsData } from "@/types";

export interface SkillsScreenProps {
  data: SkillsData;
  profile: Profile;
}

/**
 * Plain grouped skills list (spec 0004, 0005 AC-4). Native <details> keeps
 * the groups collapsible and keyboard accessible without a new package. No
 * score, bar, or percentage ever renders here. `data.groups` is the default
 * view's list; the variant-specific lists come from the selector through
 * ProfileViews, so the AI group shows only for the ai variant.
 */
export function SkillsScreen({ data, profile }: SkillsScreenProps) {
  const pageLinks: PageLink[] = [
    ...data.groups.map((group) => ({
      label: group.label,
      href: `#skill-${group.id}`,
    })),
    { label: "Experience Timeline", href: "/experience" },
  ];

  return (
    <div id="top" className="min-h-screen">
      <MobileHeader handle={profile.handle} pageLinks={pageLinks} />
      <AppShell
        rail={<EngineerProfileHero profile={profile} pageLinks={pageLinks} />}
        railClassName="lg:w-76">
        <div className="flex flex-col gap-8">
          <header className="flex flex-col gap-2">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <Link href="/#systems" data-profile-link>
                Systems Index
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-foreground">skills</span>
            </nav>
            <h1 className="text-balance text-2xl font-semibold tracking-tight">
              Technical Skills
            </h1>
            <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
              Skills grouped by category, listed plainly with no ratings,
              scores, or progress bars.
            </p>
          </header>
          <Separator />
          <ProfileViews
            render={(view) => {
              const prefix = viewIdPrefix(view.variant);
              return (
                <div className="flex flex-col gap-4">
                  {view.skillGroups.map((group) => (
                    <details
                      key={group.id}
                      id={`${prefix}skill-${group.id}`}
                      open
                      className="group scroll-mt-20 rounded-md border border-border bg-card text-card-foreground">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-4 py-3 text-base font-medium">
                        <span>{group.label}</span>
                        <span className="font-mono text-xs text-muted-foreground">
                          {group.items.length} items
                        </span>
                      </summary>
                      <div className="flex flex-wrap gap-1.5 border-t border-border px-4 py-3">
                        {group.items.map((item) => (
                          <TechBadge key={item}>{item}</TechBadge>
                        ))}
                      </div>
                    </details>
                  ))}
                </div>
              );
            }}
          />
        </div>
      </AppShell>
    </div>
  );
}
