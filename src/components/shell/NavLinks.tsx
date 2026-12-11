"use client";

import Link from "next/link";
import * as React from "react";
import { cn } from "@/lib/utils";
import { NavItem } from "./nav";

function NavLink({ item, className }: { item: NavItem; className?: string }) {
  if (item.type === "badge") {
    return (
      <span
        className={cn(
          "inline-flex items-center px-2.5 py-1 rounded bg-secondary text-muted border border-border font-mono text-mono-sm cursor-not-allowed",
          className,
        )}
      >
        {item.label}
      </span>
    );
  }

  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "font-body text-body-md text-foreground hover:underline",
          className,
        )}
      >
        {item.label}
      </a>
    );
  }

  return (
    <Link
      href={item.href!}
      className={cn(
        "font-body text-body-md text-foreground hover:underline",
        className,
      )}
    >
      {item.label}
    </Link>
  );
}

interface NavLinksProps {
  items: NavItem[];
  className?: string;
}

export function NavLinks({ items, className }: NavLinksProps) {
  return (
    <nav
      className={cn("flex flex-col gap-gutter-xs", className)}
      aria-label="Navigation"
    >
      {items.map((item, index) => (
        <NavLink key={index} item={item} />
      ))}
    </nav>
  );
}
