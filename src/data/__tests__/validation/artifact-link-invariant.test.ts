import { describe, it, expect } from "vitest";
import { profile, caseStudies, resumeAsset } from "@/data";

describe("Data Layer - Artifact Link Invariant (AC-4)", () => {
  it("profile github link follows url-present-only-when-available rule", () => {
    const { github } = profile;
    if (github.state === "available") {
      expect(github.url).not.toBeNull();
      expect(github.url).toMatch(/^https:\/\//);
    } else {
      expect(github.url).toBeNull();
    }
  });

  it("profile linkedin link follows url-present-only-when-available rule", () => {
    const { linkedin } = profile;
    if (linkedin.state === "available") {
      expect(linkedin.url).not.toBeNull();
      expect(linkedin.url).toMatch(/^https:\/\//);
    } else {
      expect(linkedin.url).toBeNull();
    }
  });

  it("case study liveDemo links follow invariant", () => {
    for (const cs of caseStudies) {
      const { liveDemo } = cs;
      if (liveDemo.state === "available") {
        expect(liveDemo.url).not.toBeNull();
        expect(liveDemo.url).toMatch(/^https:\/\//);
      } else {
        expect(liveDemo.url).toBeNull();
      }
    }
  });

  it("case study repo links follow invariant", () => {
    for (const cs of caseStudies) {
      const { repo } = cs;
      if (repo.state === "available") {
        expect(repo.url).not.toBeNull();
        expect(repo.url).toMatch(/^https:\/\//);
      } else {
        expect(repo.url).toBeNull();
      }
    }
  });

  it("resume asset github link follows invariant", () => {
    const { github } = resumeAsset;
    if (github.state === "available") {
      expect(github.url).not.toBeNull();
      expect(github.url).toMatch(/^https:\/\//);
    } else {
      expect(github.url).toBeNull();
    }
  });

  it("resume asset linkedin link follows invariant", () => {
    const { linkedin } = resumeAsset;
    if (linkedin.state === "available") {
      expect(linkedin.url).not.toBeNull();
      expect(linkedin.url).toMatch(/^https:\/\//);
    } else {
      expect(linkedin.url).toBeNull();
    }
  });
});