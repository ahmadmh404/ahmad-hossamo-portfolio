"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import type { ResumePositioning, ResumePositioningOption } from "@/types";

export interface ResumePositioningSwitchProps {
  options: readonly ResumePositioningOption[];
  active: ResumePositioning;
  onSelect: (positioning: ResumePositioning) => void;
  className?: string;
}

/**
 * Picks which positioning's resume is shown (spec 0003). A radio group so
 * keyboard users move between options with the arrow keys and the active
 * option is announced as checked. Feature 18 reuses this component for the
 * `?profile=` flag and the header switch.
 */
export function ResumePositioningSwitch({
  options,
  active,
  onSelect,
  className,
}: ResumePositioningSwitchProps) {
  const buttonRefs = React.useRef<
    Partial<Record<ResumePositioning, HTMLButtonElement | null>>
  >({});

  // Radio group keyboard model: only the active option is in the tab order,
  // and the arrow keys move focus to the neighbour and select it.
  const moveSelection = (step: 1 | -1) => {
    const currentIndex = options.findIndex((option) => option.id === active);
    if (currentIndex < 0 || options.length === 0) return;
    const nextIndex = (currentIndex + step + options.length) % options.length;
    const next = options[nextIndex];
    if (!next) return;
    onSelect(next.id);
    buttonRefs.current[next.id]?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label="Resume positioning"
      className={cn(
        "inline-flex w-fit flex-wrap items-center gap-1 rounded-md border border-border bg-secondary p-1",
        className,
      )}>
      {options.map((option) => {
        const isActive = option.id === active;
        return (
          <button
            key={option.id}
            ref={(node) => {
              buttonRefs.current[option.id] = node;
            }}
            type="button"
            role="radio"
            aria-checked={isActive}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onSelect(option.id)}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight" || event.key === "ArrowDown") {
                event.preventDefault();
                moveSelection(1);
              } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
                event.preventDefault();
                moveSelection(-1);
              }
            }}
            className={cn(
              "rounded-sm px-3 py-1.5 font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              isActive
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}>
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
