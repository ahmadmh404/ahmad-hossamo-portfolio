import * as React from "react";
import { cn } from "@/lib/utils";
import { MobileShell } from "./MobileShell";
import { Rail } from "./Rail";
import type { EngineerProfileHero } from "@/types";

interface ShellProps {
  children: React.ReactNode;
  profile: EngineerProfileHero;
  className?: string;
}

export default function Shell({
  children,
  profile,
  className,
}: ShellProps) {
  return (
    <div className={cn("min-h-screen flex flex-col bg-background text-foreground", className)}>
      <MobileShell profile={profile} />
      <div
        id="top"
        className="flex-1 w-full max-w-5xl mx-auto px-page-margin py-section grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-gutter-xl items-start"
      >
        <Rail profile={profile} />
        <main className="flex flex-col gap-section min-w-0">{children}</main>
      </div>
    </div>
  );
}
