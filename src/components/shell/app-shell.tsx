import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function AppShell({
  rail,
  children,
  railClassName,
}: {
  rail: ReactNode;
  children: ReactNode;
  railClassName?: string;
}) {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-8 lg:flex-row lg:items-start lg:py-12">
      <aside
        className={cn(
          "w-full shrink-0 lg:sticky lg:top-8 lg:w-60",
          railClassName,
        )}
      >
        {rail}
      </aside>
      <main className="min-w-0 lg:max-w-3xl lg:flex-1">{children}</main>
    </div>
  );
}
