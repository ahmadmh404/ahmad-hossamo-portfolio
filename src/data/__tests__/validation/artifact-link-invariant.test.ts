import { describe, it, expect } from "vitest";
import { profile, caseStudies, resumeAssets } from "@/data";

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

  it("each resume asset github link follows invariant", () => {
    for (const resume of Object.values(resumeAssets)) {
      const { github } = resume;
      if (github.state === "available") {
        expect(github.url).not.toBeNull();
        expect(github.url).toMatch(/^https:\/\//);
      } else {
        expect(github.url).toBeNull();
      }
    }
  });

  it("each resume asset linkedin link follows invariant", () => {
    for (const resume of Object.values(resumeAssets)) {
      const { linkedin } = resume;
      if (linkedin.state === "available") {
        expect(linkedin.url).not.toBeNull();
        expect(linkedin.url).toMatch(/^https:\/\//);
      } else {
        expect(linkedin.url).toBeNull();
      }
    }
  });
});