import Link from "next/link";
import { cn } from "@/lib/utils";
import type { EngineerProfileHero } from "@/types";

interface CopyEmailButtonProps {
  className?: string;
}

function CopyEmailButton({ className }: CopyEmailButtonProps) {
  // TODO(spec 0005): wire real clipboard copy + "Copied" confirmation here.
  // Until then the button is intentionally disabled so it never misleads
  // visitors into expecting a copy that does not happen.
  return (
    <button
      type="button"
      aria-disabled="true"
      data-copy-disabled
      title="Copy email will be wired in spec 0005 (Contact actions)."
      disabled
      className={cn(
        "w-full inline-flex items-center justify-center gap-gutter-sm px-3.5 py-2 rounded bg-secondary text-secondary-foreground border border-border font-label text-label-lg transition-colors hover:bg-accent hover:text-accent-foreground",
        className
      )}
    >
      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
        content_copy
      </span>
      <span>Copy Email</span>
    </button>
  );
}

interface RailActionsProps {
  profile: EngineerProfileHero;
}

export function RailActions({ profile }: RailActionsProps) {
  return (
    <div className="flex flex-col gap-gutter-sm">
      <Link
        href="/resume"
        className="w-full inline-flex items-center justify-center gap-gutter-sm px-4 py-2 rounded bg-primary text-primary-foreground font-label text-label-lg transition-colors hover:opacity-90"
      >
        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
          description
        </span>
        <span>View Resume PDF</span>
      </Link>
      <CopyEmailButton />
      <div className="flex flex-wrap items-center gap-1.5 pt-1">
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-card text-foreground border border-border font-mono text-mono-sm hover:bg-accent"
        >
          Email
        </a>
        <span
          className={cn(
            "inline-flex items-center px-2.5 py-1 rounded bg-secondary text-muted border border-border font-mono text-mono-sm cursor-not-allowed",
            profile.github.state === "available"
              ? "hover:bg-accent hover:text-accent-foreground cursor-pointer"
              : "cursor-not-allowed"
          )}
        >
          GitHub · {profile.github.state === "pending" ? "Pending" : "Private Repo"}
        </span>
        <span
          className={cn(
            "inline-flex items-center px-2.5 py-1 rounded bg-secondary text-muted border border-border font-mono text-mono-sm cursor-not-allowed",
            profile.linkedin.state === "available"
              ? "hover:bg-accent hover:text-accent-foreground cursor-pointer"
              : "cursor-not-allowed"
          )}
        >
          LinkedIn · {profile.linkedin.state === "pending" ? "Pending" : "Private Repo"}
        </span>
      </div>
    </div>
  );
}

interface OnThisPageProps {
  className?: string;
}

export function OnThisPage({ className }: OnThisPageProps) {
  return (
    <nav aria-label="On this page" className={cn("hidden lg:flex flex-col gap-gutter-xs", className)}>
      <span className="font-mono text-mono-sm text-muted pb-1">ON THIS PAGE</span>
      <a href="#systems" className="font-body text-body-md text-foreground hover:underline py-0.5">
        Selected Systems (4)
      </a>
      <a href="#experience" className="font-body text-body-md text-muted hover:text-foreground py-0.5">
        Experience Timeline
      </a>
      <a href="#education" className="font-body text-body-md text-muted hover:text-foreground py-0.5">
        Education
      </a>
    </nav>
  );
}
