import { describe, it, expect } from "vitest";
import { rawExperienceEntries } from "@/data/experience";

describe("Raw Experience Entries - Traceability (AC-6)", () => {
  it("has 3 entries matching scope.md list", () => {
    expect(rawExperienceEntries).toHaveLength(3);
  });

  it("entry 0: Full-Stack Developer at Freelance Team (spec 0004)", () => {
    const entry = rawExperienceEntries[0]!;
    expect(entry.id).toBe("freelance-fullstack");
    expect(entry.role).toBe("Full-Stack Developer");
    expect(entry.organization).toBe("Freelance Team");
    expect(entry.period).toBe("September 2024 - Present");
    expect(entry.kindLabel).toBe("Freelance");
    expect(entry.summary).toContain("React, Next.js, and TypeScript");
    expect(entry.architecturalHighlights.length).toBeGreaterThanOrEqual(1);
  });

  it("entry 1: Co-Founder & Technical Team Member at HIGHFIVE (spec 0004)", () => {
    const entry = rawExperienceEntries[1]!;
    expect(entry.id).toBe("highfive-cofounder");
    expect(entry.role).toBe("Co-Founder & Technical Team Member");
    expect(entry.organization).toBe("HIGHFIVE");
    expect(entry.period).toBe("November 2025 - October 2026");
    expect(entry.kindLabel).toBe("Startup");
    expect(entry.summary).toContain("seven-person technical team");
    expect(entry.architecturalHighlights.length).toBeGreaterThanOrEqual(1);
  });

  it("entry 2: Technology Instructor (ICDL) at SCS (spec 0004)", () => {
    const entry = rawExperienceEntries[2]!;
    expect(entry.id).toBe("scs-icdl-instructor");
    expect(entry.role).toBe("Technology Instructor (ICDL)");
    expect(entry.organization).toBe("Syrian Computer Society (SCS)");
    expect(entry.period).toBe("June 2026 - September 2026");
    expect(entry.kindLabel).toBe("Education");
    expect(entry.summary).toContain("ICDL");
    expect(entry.architecturalHighlights.length).toBeGreaterThanOrEqual(1);
  });

  it("all entries have at least one architectural highlight", () => {
    for (const entry of rawExperienceEntries) {
      expect(entry.architecturalHighlights.length).toBeGreaterThanOrEqual(1);
      for (const highlight of entry.architecturalHighlights) {
        expect(highlight.trim()).not.toBe("");
      }
    }
  });

  it("verified artifact slugs link the shipped systems to the freelance entry, per the screen design mapping", () => {
    const freelance = rawExperienceEntries[0]!;
    expect(freelance.verifiedArtifactSlugs).toEqual([
      "meawtube",
      "ai-powered-job-board",
    ]);
    for (const entry of rawExperienceEntries.slice(1)) {
      expect(entry.verifiedArtifactSlugs).toEqual([]);
    }
  });
});
