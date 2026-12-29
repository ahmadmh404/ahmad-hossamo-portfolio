import type { ResumePositioning } from "@/types";

/**
 * URL flag name for the portfolio variant (spec 0005 AC-1).
 * Kept as one constant so the inline pre-paint script, the provider and the
 * link rewriter cannot disagree on it.
 */
export const PROFILE_FLAG = "profile";

/** Query parameter value in the URL flag, or null when absent. */
export function readProfileFlagFromSearch(search: string): string | null {
  return new URLSearchParams(search).get(PROFILE_FLAG);
}

/**
 * Inline pre-paint script (layout.tsx) that mirrors resolveVariant: reads the
 * flag and sets data-active-variant on <html> before the first paint. Built
 * from the known ids and the default so it cannot drift from the TS helper.
 */
export function buildProfileVariantScript(
  known: readonly ResumePositioning[],
  fallback: ResumePositioning,
): string {
  return `(function(){try{var v=new URLSearchParams(location.search).get("${PROFILE_FLAG}");var k=${JSON.stringify(known)};document.documentElement.setAttribute("data-active-variant",v&&k.indexOf(v)>-1?v:"${fallback}");}catch(e){}})();`;
}

/**
 * Resolves the URL flag value to a known variant, falling back to the default
 * but never throwing. A value that matches no variant resolves to the default
 * (spec 0005 AC-1, invariant 4).
 */
export function resolveVariant(
  value: string | null,
  known: readonly ResumePositioning[],
  fallback: ResumePositioning,
): ResumePositioning {
  if (value === null) return fallback;
  return known.includes(value as ResumePositioning)
    ? (value as ResumePositioning)
    : fallback;
}

/**
 * Builds the href for an internal link that should carry the active flag.
 * The default variant leaves the href clean so a full-stack visit has no
 * query noise (spec 0005 AC-7). Anchors, mailto, external URLs and PDFs are
 * never passed through here; the caller marks only internal links.
 */
export function withProfileFlag(
  href: string,
  variant: ResumePositioning,
  defaultVariant: ResumePositioning,
): string {
  if (variant === defaultVariant) {
    return stripProfileFlag(href);
  }
  if (!href.startsWith("/")) {
    return href;
  }
  // PDFs and other asset files never carry the view flag (spec 0005 AC-7).
  if (/\.pdf(?:$|[?#])/i.test(href)) {
    return href;
  }
  const hashIndex = href.indexOf("#");
  const path = hashIndex === -1 ? href : href.slice(0, hashIndex);
  const hash = hashIndex === -1 ? "" : href.slice(hashIndex);
  const [pathname, query = ""] = path.split("?");
  const params = new URLSearchParams(query);
  params.set(PROFILE_FLAG, variant);
  return `${pathname}?${params.toString()}${hash}`;
}

/** Removes any profile flag a previous active variant added. */
export function stripProfileFlag(href: string): string {
  if (!href.startsWith("/")) return href;
  if (href.startsWith("/#") || href === "/") return href;
  const hashIndex = href.indexOf("#");
  const path = hashIndex === -1 ? href : href.slice(0, hashIndex);
  const hash = hashIndex === -1 ? "" : href.slice(hashIndex);
  const [pathname, query = ""] = path.split("?");
  if (!query) return href;
  const params = new URLSearchParams(query);
  params.delete(PROFILE_FLAG);
  const nextQuery = params.toString();
  return `${pathname}${nextQuery ? `?${nextQuery}` : ""}${hash}`;
}
