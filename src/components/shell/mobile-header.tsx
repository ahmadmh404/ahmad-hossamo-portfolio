"use client";

import { useState } from "react";
import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  SheetContent,
  SheetProvider,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Link from "next/link";
import { HeaderVariantSwitch } from "@/components/shell/profile-variant-provider";

export interface PageLink {
  label: string;
  href: string;
}

interface MobileHeaderProps {
  handle: string;
  pageLinks: PageLink[];
}

export function MobileHeader({ handle, pageLinks }: MobileHeaderProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background lg:hidden">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
        <a href="#top" className="font-mono text-sm">
          {handle}
        </a>
        <SheetProvider open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              type="button"
              variant="outline"
              aria-label="Open navigation menu"
              className="h-9 w-9 p-0"
            >
              <Menu className="size-4" aria-hidden="true" />
            </Button>
          </SheetTrigger>
          <SheetContent
            aria-describedby={undefined}
            className="top-0 right-0 flex h-full w-72 max-w-[85vw] translate-y-0 flex-col gap-6 border-l border-border bg-card p-6 shadow-lg data-[state=open]:slide-in-from-right-0 sm:rounded-none"
          >
            <div className="flex items-center justify-between border-b border-border pb-4">
              <SheetTitle className="font-mono text-sm font-normal">
                Navigation
              </SheetTitle>
            </div>
            <HeaderVariantSwitch />
            <nav aria-label="On this page" className="flex flex-col gap-4">
              {pageLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  data-profile-link={
                    link.href.startsWith("/") ? "" : undefined
                  }
                  onClick={() => setOpen(false)}
                  className="py-1 text-base hover:underline"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </SheetProvider>
      </div>
    </header>
  );
}
