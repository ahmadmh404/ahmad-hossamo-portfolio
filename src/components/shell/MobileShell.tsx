"use client";

import Link from "next/link";
import * as React from "react";
import { cn } from "@/lib/utils";
import { getNavItems } from "./nav";
import type { EngineerProfileHero } from "@/types";

interface MobileHeaderProps {
  profile: EngineerProfileHero;
  isOpen: boolean;
  onToggle: () => void;
}

export function MobileHeader({
  profile,
  isOpen,
  onToggle,
}: MobileHeaderProps) {
  return (
    <header className="lg:hidden sticky top-0 z-30 bg-background border-b border-border">
      <div className="max-w-5xl mx-auto px-page-margin h-14 flex items-center justify-between gap-gutter-md">
        <Link href="/" className="font-mono text-mono-md text-foreground">
          {profile.handle}
        </Link>
        <button
          type="button"
          aria-label="Open navigation menu"
          aria-expanded={isOpen}
          aria-controls="mobile-drawer"
          className="inline-flex items-center justify-center w-9 h-9 rounded bg-card text-foreground border border-border hover:bg-accent"
          onClick={onToggle}
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            menu
          </span>
        </button>
      </div>
    </header>
  );
}

interface MobileDrawerProps {
  profile: EngineerProfileHero;
  isOpen: boolean;
  onClose: () => void;
}

export function MobileDrawer({
  profile,
  isOpen,
  onClose,
}: MobileDrawerProps) {
  const navItems = getNavItems(profile);

  return (
    <div
      id="mobile-drawer"
      className={cn("fixed inset-0 z-40", !isOpen && "hidden")}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
    >
      <div
        id="mobile-drawer-backdrop"
        className="fixed inset-0 bg-primary opacity-30"
        onClick={onClose}
      />
      <aside className="fixed top-0 right-0 bottom-0 w-72 bg-card border-l border-border p-gutter-lg flex flex-col gap-gutter-lg">
        <div className="flex items-center justify-between border-b border-border pb-gutter-md">
          <span className="font-mono text-mono-md text-foreground">Navigation</span>
          <button
            type="button"
            aria-label="Close navigation menu"
            className="inline-flex items-center justify-center w-9 h-9 rounded bg-background text-foreground border border-border hover:bg-accent"
            onClick={onClose}
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>
        <nav className="flex flex-col gap-gutter-md">
          {navItems.map((item, index) => {
            if (item.type === "badge") {
              return (
                <span
                  key={index}
                  className="font-body text-body-lg text-muted py-1"
                >
                  {item.label}
                </span>
              );
            }
            if (item.external) {
              return (
                <a
                  key={index}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className="font-body text-body-lg text-foreground py-1"
                >
                  {item.label}
                </a>
              );
            }
            return (
              <Link
                key={index}
                href={item.href!}
                onClick={onClose}
                className="font-body text-body-lg text-foreground py-1"
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
    </div>
  );
}

interface MobileShellProps {
  profile: EngineerProfileHero;
}

export function MobileShell({ profile }: MobileShellProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <>
      <MobileHeader
        profile={profile}
        isOpen={isOpen}
        onToggle={() => setIsOpen((prev) => !prev)}
      />
      <MobileDrawer
        profile={profile}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
}
