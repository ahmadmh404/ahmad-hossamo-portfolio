import { describe, it, expect } from "vitest";
import { experienceEntries, caseStudies } from "@/data";

describe("Data Layer - Cross Entry Checks (AC-2)", () => {
  it("experience entries have unique ids", () => {
    const ids = experienceEntries.map((e) => e.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });

  it("case studies have unique slugs", () => {
    const slugs = caseStudies.map((c) => c.slug);
    const uniqueSlugs = new Set(slugs);
    expect(uniqueSlugs.size).toBe(slugs.length);
  });

  it("experience verifiedArtifacts reference real case study slugs", () => {
    const caseStudySlugs = new Set(caseStudies.map((c) => c.slug));
    for (const entry of experienceEntries) {
      for (const artifact of entry.verifiedArtifacts) {
        expect(caseStudySlugs.has(artifact.slug)).toBe(true);
      }
    }
  });

  it("case study nextCaseStudy references real slug or is null", () => {
    const caseStudySlugs = new Set(caseStudies.map((c) => c.slug));
    for (const cs of caseStudies) {
      if (cs.nextCaseStudy !== null) {
        expect(caseStudySlugs.has(cs.nextCaseStudy.slug)).toBe(true);
        expect(cs.nextCaseStudy.title).toBeTruthy();
        expect(cs.nextCaseStudy.hook).toBeTruthy();
      }
    }
  });

  it("case study nextCaseStudy title and hook are derived from target", () => {
    const meawtube = caseStudies.find((c) => c.slug === "meawtube");
    expect(meawtube?.nextCaseStudy).not.toBeNull();
    if (meawtube?.nextCaseStudy) {
      const target = caseStudies.find(
        (c) => c.slug === meawtube.nextCaseStudy!.slug,
      );
      expect(target).toBeDefined();
      expect(meawtube.nextCaseStudy.title).toBe(target?.title);
      expect(meawtube.nextCaseStudy.hook).toBe(target?.subtitle);
    }
  });
});