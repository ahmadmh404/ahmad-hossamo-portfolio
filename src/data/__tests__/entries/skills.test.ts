import { describe, it, expect } from "vitest";

import {
  defaultProfilePositioning,
  skillGroups,
  skillsForPositioning,
} from "@/data";

describe("Skills data (spec 0004 AC-3, AC-4)", () => {
  it("has the shared groups plus the AI-only group, in display order", () => {
    expect(skillGroups.map((g) => g.id)).toEqual([
      "languages",
      "frameworks",
      "data",
      "devops",
      "ai",
    ]);
    expect(skillGroups.map((g) => g.label)).toEqual([
      "Languages",
      "Frameworks",
      "Data",
      "DevOps & Tools",
      "AI",
    ]);
  });

  it("defaults the profile positioning to full-stack", () => {
    expect(defaultProfilePositioning).toBe("full-stack");
  });

  it("shows the four shared groups and no AI group for full-stack", () => {
    const groups = skillsForPositioning("full-stack");
    expect(groups.map((g) => g.id)).toEqual([
      "languages",
      "frameworks",
      "data",
      "devops",
    ]);
    expect(groups.some((g) => g.id === "ai")).toBe(false);
  });

  it("shows the shared groups plus the AI group for the ai positioning", () => {
    const groups = skillsForPositioning("ai");
    expect(groups.map((g) => g.id)).toEqual([
      "languages",
      "frameworks",
      "data",
      "devops",
      "ai",
    ]);
  });

  it("keeps MongoDB and GitLab, and lists Docker as basic", () => {
    const allItems = skillGroups.flatMap((g) => g.items);
    expect(allItems).toContain("MongoDB");
    expect(allItems).toContain("GitLab");
    expect(allItems).toContain("Docker (basic)");
  });

  it("never carries a score, percentage or bar", () => {
    for (const group of skillGroups) {
      for (const item of group.items) {
        expect(item).not.toMatch(/%|score|rating|level \d/i);
      }
    }
  });

  it("every group has at least one item and every item is non-empty", () => {
    for (const group of skillGroups) {
      expect(group.items.length).toBeGreaterThan(0);
      for (const item of group.items) {
        expect(item.trim()).not.toBe("");
      }
    }
  });
});
