"use client";

import * as React from "react";

import { ResumePositioningSwitch } from "@/components/04-resume-viewer/resume-positioning-switch";
import {
  PROFILE_FLAG,
  resolveVariant,
  withProfileFlag,
} from "@/lib/profile-variant";
import type { ResumePositioning, ResumePositioningOption } from "@/types";

export const PROFILE_VIEW_EVENT = "profile-variant-change";

export interface ProfileVariantContextValue {
  variant: ResumePositioning;
  setVariant: (variant: ResumePositioning) => void;
  options: readonly ResumePositioningOption[];
  defaultVariant: ResumePositioning;
}

export const ProfileVariantContext =
  React.createContext<ProfileVariantContextValue | null>(null);

function urlForVariant(
  pathname: string,
  search: string,
  next: ResumePositioning,
  defaultVariant: ResumePositioning,
): string {
  const params = new URLSearchParams(search);
  if (next === defaultVariant) {
    params.delete(PROFILE_FLAG);
  } else {
    params.set(PROFILE_FLAG, next);
  }
  const query = params.toString();
  return `${pathname}${query ? `?${query}` : ""}`;
}

/**
 * Keeps the switch, the URL flag and the visible view in step (spec 0005
 * AC-1, AC-6, AC-7). The options and default arrive as props from the server
 * layout so this client file never imports the data layer (which reads the
 * filesystem at build time). State starts at the default so the first client
 * render matches the server HTML; the pre-paint inline script has already
 * hidden the wrong wrapper, and the mount effect adopts the URL flag.
 */
export function ProfileVariantProvider({
  options,
  defaultVariant,
  children,
}: {
  options: readonly ResumePositioningOption[];
  defaultVariant: ResumePositioning;
  children: React.ReactNode;
}) {
  const known = React.useMemo(
    () => options.map((option) => option.id),
    [options],
  );
  const [variant, setVariantState] =
    React.useState<ResumePositioning>(defaultVariant);

  // Adopt the URL flag on mount, and again on back/forward.
  React.useEffect(() => {
    const sync = () => {
      setVariantState(
        resolveVariant(
          new URLSearchParams(window.location.search).get(PROFILE_FLAG),
          known,
          defaultVariant,
        ),
      );
    };

    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, [known, defaultVariant]);

  const setVariant = React.useCallback(
    (next: ResumePositioning) => {
      setVariantState(next);
      const url = urlForVariant(
        window.location.pathname,
        window.location.search,
        next,
        defaultVariant,
      );
      // pushState keeps the page state and scroll; a full reload is avoided.
      window.history.pushState({ profile: next }, "", url);
    },
    [defaultVariant],
  );

  // Apply the active variant to the document and marked links. The CSS rule
  // keyed on data-active-variant hides the non-active wrapper.
  React.useEffect(() => {
    document.documentElement.setAttribute("data-active-variant", variant);
    const links = document.querySelectorAll<HTMLAnchorElement>(
      "a[data-profile-link]",
    );
    links.forEach((link) => {
      const href = link.getAttribute("href");
      if (!href || !href.startsWith("/")) return;
      link.setAttribute("href", withProfileFlag(href, variant, defaultVariant));
    });
    window.dispatchEvent(
      new CustomEvent(PROFILE_VIEW_EVENT, { detail: { variant } }),
    );
  }, [variant, defaultVariant]);

  const value = React.useMemo<ProfileVariantContextValue>(
    () => ({ variant, setVariant, options, defaultVariant }),
    [variant, setVariant, options, defaultVariant],
  );

  return (
    <ProfileVariantContext.Provider value={value}>
      {children}
    </ProfileVariantContext.Provider>
  );
}

export function useProfileVariant(): ProfileVariantContextValue {
  const value = React.useContext(ProfileVariantContext);
  if (!value) {
    throw new Error(
      "useProfileVariant must be used inside ProfileVariantProvider",
    );
  }
  return value;
}

/**
 * Variant switch for the header and the mobile drawer (spec 0005 AC-6): the
 * same radiogroup the resume page uses, wired to the URL flag. Rendered inside
 * the provider so it always reads the active variant; outside a provider
 * (isolated screen tests) it shows the default options and does nothing.
 */
export function HeaderVariantSwitch({ className }: { className?: string }) {
  const value = React.useContext(ProfileVariantContext);
  if (!value) return null;
  return (
    <ResumePositioningSwitch
      options={value.options}
      active={value.variant}
      onSelect={value.setVariant}
      className={className}
    />
  );
}
