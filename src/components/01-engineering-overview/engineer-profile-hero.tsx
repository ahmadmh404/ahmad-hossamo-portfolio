import Link from "next/link";
import { FileText, MapPin } from "lucide-react";

import { ArtifactLink } from "@/components/shell/artifact-link";
import { CopyEmailButton } from "@/components/shell/copy-email-button";
import type { PageLink } from "@/components/shell/mobile-header";
import { Separator } from "@/components/ui/separator";
import type { EngineerProfileHero as Profile } from "@/types";

export interface EngineerProfileHeroProps {
  profile: Profile;
  pageLinks: PageLink[];
}

export function EngineerProfileHero({
  profile,
  pageLinks,
}: EngineerProfileHeroProps) {
  return (
    <div className="flex flex-col gap-6 rounded-md border border-border bg-card p-6 text-card-foreground">
      <div className="flex flex-col gap-1">
        <span className="font-mono text-xs text-muted-foreground">
          {profile.handle}
        </span>
        <h1 className="text-balance text-2xl font-semibold tracking-tight">
          {profile.fullName}
        </h1>
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
          {profile.headline}
        </p>
        <span className="flex items-center gap-1 pt-1 font-mono text-xs text-muted-foreground">
          <MapPin className="size-4" aria-hidden="true" />
          {profile.location}
        </span>
      </div>
      <p className="text-pretty text-sm leading-relaxed">
        {profile.summaryProse}
      </p>
      <div className="flex flex-col gap-2">
        <Link
          href="/resume"
          className="flex h-9 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          <FileText className="size-4" aria-hidden="true" />
          View Resume PDF
        </Link>
        <CopyEmailButton email={profile.email} />
        <div className="flex flex-wrap items-center gap-1.5 pt-1 font-mono text-xs">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-sm border border-border bg-background px-2 py-1 hover:bg-accent hover:text-accent-foreground"
          >
            Email
          </a>
          <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-sm border border-border bg-secondary px-2 py-1 text-secondary-foreground [&_[data-slot=badge]]:bg-transparent [&_[data-slot=badge]]:p-0">
            <ArtifactLink
              artifact={profile.github}
              label="GitHub"
              className="bg-transparent p-0 text-xs"
            />
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-sm border border-border bg-secondary px-2 py-1 text-secondary-foreground [&_[data-slot=badge]]:bg-transparent [&_[data-slot=badge]]:p-0">
            <ArtifactLink
              artifact={profile.linkedin}
              label="LinkedIn"
              className="bg-transparent p-0 text-xs"
            />
          </span>
        </div>
      </div>
      <Separator />
      <nav aria-label="On this page" className="hidden flex-col gap-1 lg:flex">
        <span className="pb-1 font-mono text-xs text-muted-foreground">
          ON THIS PAGE
        </span>
        {pageLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="py-0.5 text-sm text-muted-foreground hover:text-foreground hover:underline"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
