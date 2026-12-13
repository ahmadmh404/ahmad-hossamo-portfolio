import { describe, it, expect } from "vitest";
import {
  caseStudies,
  caseStudyBySlug,
  experienceEntries,
  projectIndexCards,
  shortCoreStackLabels,
} from "@/data";

describe("Data Layer - Derived Exports (AC-5)", () => {
  it("projectIndexCards derived from caseStudies with correct shape", () => {
    expect(projectIndexCards).toHaveLength(caseStudies.length);
    for (let i = 0; i < caseStudies.length; i++) {
      const card = projectIndexCards[i]!;
      const cs = caseStudies[i]!;
      expect(card.slug).toBe(cs.slug);
      expect(card.title).toBe(cs.title);
      expect(card.oneLineArchitectureHook).toBe(cs.subtitle);
      expect(card.verifiedStack).toEqual(shortCoreStackLabels(cs.verifiedStack));
      expect(card.liveDemo).toEqual(cs.liveDemo);
      expect(card.repo).toEqual(cs.repo);
    }
  });

  it("caseStudyBySlug lookup function works", () => {
    const meawtube = caseStudyBySlug("meawtube");
    expect(meawtube).toBeDefined();
    expect(meawtube?.slug).toBe("meawtube");
    expect(meawtube?.title).toBe("MeawTube");

    const notFound = caseStudyBySlug("nonexistent");
    expect(notFound).toBeUndefined();
  });

  it("experienceEntries have verifiedArtifacts as CaseStudyRef objects (derived)", () => {
    for (const entry of experienceEntries) {
      for (const artifact of entry.verifiedArtifacts) {
        expect(artifact).toHaveProperty("slug");
        expect(artifact).toHaveProperty("title");
        expect(typeof artifact.slug).toBe("string");
        expect(typeof artifact.title).toBe("string");
      }
    }
  });
});