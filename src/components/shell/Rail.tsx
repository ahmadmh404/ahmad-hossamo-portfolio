import * as React from "react";
import { cn } from "@/lib/utils";
import { NavLinks } from "./NavLinks";
import { RailActions } from "./RailActions";
import { OnThisPage } from "./RailActions";
import { getNavItems } from "./nav";
import type { EngineerProfileHero } from "@/types";

interface RailProps {
  profile: EngineerProfileHero;
  className?: string;
}

export function Rail({ profile, className }: RailProps) {
  const navItems = getNavItems(profile);

  return (
    <aside
      className={cn(
        "lg:sticky lg:top-8 flex flex-col gap-gutter-lg bg-card border border-border rounded-md p-gutter-lg",
        className
      )}
    >
      <div className="flex flex-col gap-gutter-xs">
        <span className="font-mono text-mono-sm text-muted">{profile.handle}</span>
        <h1 className="font-headline text-headline-lg-mobile text-foreground text-balance">
          {profile.fullName}
        </h1>
        <p className="font-body text-body-md text-foreground text-pretty">
          {profile.headline}
        </p>
        <span className="inline-flex items-center gap-1 font-mono text-mono-sm text-muted pt-1">
          <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
            location_on
          </span>
          {profile.location}
        </span>
      </div>

      <p className="font-body text-body-md text-foreground text-pretty">
        {profile.summaryProse}
      </p>

      <RailActions profile={profile} />

      <hr className="border-t border-border" />

      <NavLinks items={navItems} />

      <OnThisPage />
    </aside>
  );
}
