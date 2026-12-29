import type { ReactNode } from "react";

import { defaultProfilePositioning, profileVariants } from "@/data";
import type { PortfolioView, ResumePositioning } from "@/types";

/**
 * Renders the same slice of page content once per variant (spec 0005 AC-1).
 * Only the variant-dependent content goes inside; ids stay unique because
 * the shells, sections and anchors live outside these wrappers. The default
 * variant's wrapper is the visible one, the other is hidden by the CSS rule
 * keyed on data-active-variant set before paint.
 */
export function ProfileViews({
  render,
}: {
  render: (view: PortfolioView) => ReactNode;
}) {
  const variants: ResumePositioning[] = ["full-stack", "ai"];
  return (
    <>
      {variants.map((variant) => (
        <div key={variant} data-profile-view={variant}>
          {render(profileVariants[variant])}
        </div>
      ))}
    </>
  );
}

/** View data for one variant, from the validated selector. */
export function viewFor(variant: ResumePositioning): PortfolioView {
  return profileVariants[variant];
}

/** The default view, for chrome that is not variant-specific. */
export const defaultView = profileVariants[defaultProfilePositioning];

/**
 * Anchor id prefix for a variant's content. The default variant keeps the
 * bare ids so existing anchors and tests do not change; any other variant is
 * scoped by its id so the two wrappers never collide in one document.
 */
export function viewIdPrefix(variant: ResumePositioning): string {
  return variant === defaultProfilePositioning ? "" : `${variant}-`;
}
