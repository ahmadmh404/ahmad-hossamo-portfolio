"use client";

import * as React from "react";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";

export interface PageLink {
  label: string;
  href: string;
}

interface MobileHeaderProps {
  handle: string;
  pageLinks: PageLink[];
}

export function MobileHeader({ handle, pageLinks }: MobileHeaderProps) {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    if (!open) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background lg:hidden">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
        <a href="#top" className="font-mono text-sm">
          {handle}
        </a>
        <Button
          type="button"
          variant="outline"
          aria-label="Open navigation menu"
          aria-expanded={open}
          aria-controls="mobile-navigation-drawer"
          onClick={() => setOpen(true)}
          className="h-9 w-9 p-0"
        >
          <Menu className="size-4" aria-hidden="true" />
        </Button>
      </div>
      {open ? (
        <div
          id="mobile-navigation-drawer"
          className="fixed inset-0 z-40"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
        >
          <div
            className="fixed inset-0 bg-primary opacity-30"
            onClick={() => setOpen(false)}
          />
          <aside className="fixed top-0 right-0 bottom-0 flex w-72 flex-col gap-6 border-l border-border bg-card p-6">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <span className="font-mono text-sm">Navigation</span>
              <Button
                type="button"
                variant="outline"
                aria-label="Close navigation menu"
                onClick={() => setOpen(false)}
                className="h-9 w-9 p-0"
              >
                <X className="size-4" aria-hidden="true" />
              </Button>
            </div>
            <nav aria-label="On this page" className="flex flex-col gap-4">
              {pageLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="py-1 text-base hover:underline"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </aside>
        </div>
      ) : null}
    </header>
  );
}
