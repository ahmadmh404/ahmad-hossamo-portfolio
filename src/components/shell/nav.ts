import type { ArtifactLink, EngineerProfileHero } from "@/types";

export interface NavLinkItem {
  type: "link";
  href: string;
  label: string;
  external?: boolean;
}

export interface NavBadgeItem {
  type: "badge";
  label: string;
  state: "pending" | "private";
}

export type NavItem = NavLinkItem | NavBadgeItem;

/**
 * Artifact-First invariant: `url` is non-null iff `state === "available"`.
 * TypeScript cannot infer this from the ArtifactLink shape alone, so an
 * explicit type guard narrows an available link to a readable `url`.
 */
export function isAvailableLink(
  link: ArtifactLink,
): link is { url: string; state: "available" } {
  return link.state === "available";
}

function artifactBadge(
  label: string,
  state: "pending" | "private",
): NavBadgeItem {
  return { type: "badge", label, state };
}

export function getNavItems(profile: EngineerProfileHero): NavItem[] {
  const items: NavItem[] = [
    { type: "link", href: "/", label: "Overview" },
    { type: "link", href: "/experience", label: "Experience" },
    { type: "link", href: "/#systems", label: "Systems" },
    { type: "link", href: "/resume", label: "Resume" },
  ];

  const appendLinkOrBadge = (link: ArtifactLink, label: string): void => {
    if (isAvailableLink(link)) {
      items.push({ type: "link", href: link.url, label, external: true });
      return;
    }
    if (link.state === "pending") {
      items.push(artifactBadge(`${label} · Pending`, "pending"));
      return;
    }
    items.push(artifactBadge(`${label} · Private Repo`, "private"));
  };

  appendLinkOrBadge(profile.github, "GitHub");
  appendLinkOrBadge(profile.linkedin, "LinkedIn");

  return items;
}
