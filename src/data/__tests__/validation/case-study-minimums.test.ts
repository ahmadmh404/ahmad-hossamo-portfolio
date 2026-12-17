import { describe, it, expect } from "vitest";
import { caseStudies } from "@/data";

describe("Data Layer - Case Study Firm Minimums (AC-3)", () => {
  it("each case study has at least 3 flow steps", () => {
    for (const cs of caseStudies) {
      expect(cs.systemFlowNodes.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("each case study has at least 2 tradeoffs", () => {
    for (const cs of caseStudies) {
      expect(cs.keyTradeOffs.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("each case study has at least 3 prose sections", () => {
    for (const cs of caseStudies) {
      expect(cs.sections.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("each case study has exactly 1 code snippet", () => {
    for (const cs of caseStudies) {
      expect(cs.snippet).toBeDefined();
      expect(cs.snippet.filename).toBeTruthy();
      expect(cs.snippet.language).toBeTruthy();
      expect(cs.snippet.code).toBeTruthy();
    }
  });

  it("each case study has verifiedStack with at least 1 tag", () => {
    for (const cs of caseStudies) {
      expect(cs.verifiedStack.length).toBeGreaterThanOrEqual(1);
    }
  });

  it("each case study has required sections: problem, architecture-decisions, failure-modes", () => {
    for (const cs of caseStudies) {
      const sectionIds = cs.sections.map((s) => s.id);
      expect(sectionIds).toContain("problem");
      expect(sectionIds).toContain("architecture-decisions");
      expect(sectionIds).toContain("failure-modes");
    }
  });

  it("required sections appear in correct order", () => {
    for (const cs of caseStudies) {
      const indices = [
        cs.sections.findIndex((s) => s.id === "problem"),
        cs.sections.findIndex((s) => s.id === "architecture-decisions"),
        cs.sections.findIndex((s) => s.id === "failure-modes"),
      ];
      expect(indices[0]!).toBeLessThan(indices[1]!);
      expect(indices[1]!).toBeLessThan(indices[2]!);
    }
  });

  it("section ids are unique within each case study", () => {
    for (const cs of caseStudies) {
      const ids = cs.sections.map((s) => s.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(ids.length);
    }
  });

  it("flow step ids are unique within each case study", () => {
    for (const cs of caseStudies) {
      const ids = cs.systemFlowNodes.map((n) => n.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(ids.length);
    }
  });
});