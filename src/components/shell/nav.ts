import type { EngineerProfileHero } from "@/types";

export interface NavItem {
  type: "link" | "badge";
  href?: string;
  label: string;
  external?: boolean;
  state?: "available" | "pending" | "private";
}

export function getNavItems(profile: EngineerProfileHero): NavItem[] {
  const artifactBadge = (label: string, state: "pending" | "private"): NavItem => ({
    type: "badge",
    label,
    state,
  });

  return [
    { type: "link", href: "/", label: "Overview" },
    { type: "link", href: "/experience", label: "Experience" },
    { type: "link", href: "/#systems", label: "Systems" },
    { type: "link", href: "/resume", label: "Resume" },
    profile.github.state === "available"
      ? {
          type: "link",
          href: profile.github.url!,
          label: "GitHub",
          external: true,
        }
      : artifactBadge(
          `GitHub · ${profile.github.state === "pending" ? "Pending" : "Private Repo"}`,
          profile.github.state,
        ),
    profile.linkedin.state === "available"
      ? {
          type: "link",
          href: profile.linkedin.url!,
          label: "LinkedIn",
          external: true,
        }
      : artifactBadge(
          `LinkedIn · ${profile.linkedin.state === "pending" ? "Pending" : "Private Repo"}`,
          profile.linkedin.state,
        ),
  ];
}
