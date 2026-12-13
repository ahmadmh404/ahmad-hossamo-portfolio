import type { ReactNode } from "react";

export function AppShell({
  rail,
  children,
}: {
  rail: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto flex w-full max-w-5xl items-start gap-8 px-6 py-8 lg:py-12">
      <aside className="sticky top-8 hidden w-60 shrink-0 lg:block">{rail}</aside>
      <main className="min-w-0 flex-1 lg:max-w-3xl">{children}</main>
    </div>
  );
}
