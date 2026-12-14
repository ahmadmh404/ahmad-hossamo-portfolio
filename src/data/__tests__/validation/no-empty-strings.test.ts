import { describe, it, expect } from "vitest";
import { profile, education, experienceEntries, caseStudies } from "@/data";

describe("Data Layer - No Empty Required Strings", () => {
  it("profile has no empty required strings", () => {
    expect(profile.fullName.trim()).not.toBe("");
    expect(profile.handle.trim()).not.toBe("");
    expect(profile.headline.trim()).not.toBe("");
    expect(profile.location.trim()).not.toBe("");
    expect(profile.summaryProse.trim()).not.toBe("");
  });

  it("education has no empty required strings", () => {
    expect(education.degree.trim()).not.toBe("");
    expect(education.institution.trim()).not.toBe("");
    expect(education.graduationYear.trim()).not.toBe("");
  });

  it("experience entries have no empty required strings", () => {
    for (const entry of experienceEntries) {
      expect(entry.id.trim()).not.toBe("");
      expect(entry.role.trim()).not.toBe("");
      expect(entry.organization.trim()).not.toBe("");
      expect(entry.period.trim()).not.toBe("");
      expect(entry.kindLabel.trim()).not.toBe("");
      expect(entry.summary.trim()).not.toBe("");
      for (const highlight of entry.architecturalHighlights) {
        expect(highlight.trim()).not.toBe("");
      }
    }
  });

  it("case studies have no empty required strings", () => {
    for (const cs of caseStudies) {
      expect(cs.slug.trim()).not.toBe("");
      expect(cs.title.trim()).not.toBe("");
      expect(cs.summary.trim()).not.toBe("");
      expect(cs.subtitle.trim()).not.toBe("");
      expect(cs.caseStudyNumber.trim()).not.toBe("");
      for (const node of cs.systemFlowNodes) {
        expect(node.id.trim()).not.toBe("");
        expect(node.label.trim()).not.toBe("");
        expect(node.detail.trim()).not.toBe("");
      }
      for (const tradeoff of cs.keyTradeOffs) {
        expect(tradeoff.decision.trim()).not.toBe("");
        expect(tradeoff.reasoning.trim()).not.toBe("");
        expect(tradeoff.failureModePrevented.trim()).not.toBe("");
      }
      expect(cs.snippet.filename.trim()).not.toBe("");
      expect(cs.snippet.language.trim()).not.toBe("");
      expect(cs.snippet.code.trim()).not.toBe("");
      for (const section of cs.sections) {
        expect(section.id.trim()).not.toBe("");
        expect(section.heading.trim()).not.toBe("");
        if (section.kind === "prose") {
          for (const p of section.paragraphs) {
            expect(p.trim()).not.toBe("");
          }
        } else {
          for (const b of section.bullets) {
            expect(b.trim()).not.toBe("");
          }
        }
      }
    }
  });
});