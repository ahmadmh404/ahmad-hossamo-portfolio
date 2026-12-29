import type { Metadata } from "next";

import { AppShell } from "@/components/shell/app-shell";
import { MobileHeader } from "@/components/shell/mobile-header";
import type { PageLink } from "@/components/shell/mobile-header";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { caseStudies, profile } from "@/data";
import { EngineerProfileHero } from "@/components/01-engineering-overview/engineer-profile-hero";

export function generateMetadata(): Metadata {
  return {
    title: "Not found",
    description: "Page not found. Browse the available case studies.",
  };
}

const pageLinks: PageLink[] = [
  { label: "Systems Index", href: "/#systems" },
];

const rail = (
  <EngineerProfileHero profile={profile} pageLinks={pageLinks} />
);

export default function NotFoundPage() {
  return (
    <div id="top" className="min-h-screen">
      <MobileHeader handle={profile.handle} pageLinks={pageLinks} />
      <AppShell rail={rail} railClassName="lg:w-76">
        <div className="flex flex-col gap-8">
          <Card
            className="w-full max-w-xl rounded-md border border-border shadow-none ring-0 p-8 flex flex-col gap-6"
          >
            <header className="flex flex-col gap-2">
              <Badge
                variant="secondary"
                className="font-mono text-xs rounded-sm border-border"
              >
                404 · ARTIFACT NOT FOUND
              </Badge>
              <h1 className="text-balance text-2xl font-semibold tracking-tight">
                Case study route not found
              </h1>
              <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
                The requested system slug does not match any build-validated case study in this portfolio. Select a verified system below or return to the overview index.
              </p>
            </header>

            <section
              aria-labelledby="validated-systems-heading"
              className="flex flex-col gap-2"
            >
              <h2
                id="validated-systems-heading"
                className="font-mono text-xs text-muted-foreground"
              >
                AVAILABLE VALIDATED SYSTEMS
              </h2>
              <nav
                aria-label="Available Case Studies"
                className="flex flex-col divide-y divide-border border rounded-md"
              >
                {caseStudies.map((cs) => (
                  <Link
                    key={cs.slug}
                    href={`/systems/${cs.slug}`}
                    data-profile-link
                    className="px-4 py-3 bg-card hover:bg-accent flex items-center justify-between gap-2 transition-colors"
                  >
                    <span className="text-sm font-medium">{cs.title}</span>
                    <span className="font-mono text-xs text-muted-foreground">
                      /systems/{cs.slug} →
                    </span>
                  </Link>
                ))}
              </nav>
            </section>

            <footer className="pt-2 flex flex-wrap items-center justify-between gap-2">
              <Link
                href="/#systems"
                data-profile-link
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90"
              >
                Return to Systems Index
              </Link>
            </footer>
          </Card>
        </div>
      </AppShell>
    </div>
  );
}
