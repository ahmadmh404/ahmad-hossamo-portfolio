import { describe, it, expect } from "vitest";
import {
  profile,
  education,
  experienceEntries,
  caseStudies,
  resumeAssets,
} from "@/data";

describe("Data Layer - Happy Path (AC-1, AC-3)", () => {
  it("exports validated profile with all required fields", () => {
    expect(profile).toBeDefined();
    expect(profile.fullName).toBe("Ahmad Hossamo");
    expect(profile.handle).toBe("ahmad.hossamo");
    expect(profile.email).toBe("ahmadhossamo789@gmail.com");
    expect(profile.github.state).toBe("available");
    expect(profile.github.url).toBe("https://github.com/ahmadmh404");
    expect(profile.linkedin.state).toBe("available");
  });

  it("exports validated education", () => {
    expect(education).toBeDefined();
    expect(education.degree).toBe("Bachelor's Degree in ICT Engineering");
    expect(education.institution).toBe("University of Tartus");
    expect(education.graduationYear).toBe("2025");
  });

  it("exports validated experience entries (3 entries)", () => {
    expect(experienceEntries).toHaveLength(3);
    expect(experienceEntries[0]!.id).toBe("freelance-fullstack");
    expect(experienceEntries[1]!.id).toBe("highfive-cofounder");
    expect(experienceEntries[2]!.id).toBe("scs-icdl-instructor");
  });

  it("exports validated case studies (2 entries)", () => {
    expect(caseStudies).toHaveLength(2);
    expect(caseStudies[0]!.slug).toBe("meawtube");
    expect(caseStudies[1]!.slug).toBe("ai-powered-job-board");
  });

  it("exports validated resume assets, one per positioning", () => {
    expect(Object.keys(resumeAssets).sort()).toEqual(["ai", "full-stack"]);
    expect(resumeAssets.ai.fileName).toBe("Applied_AI_Engineer_Resume.pdf");
    expect(resumeAssets.ai.pdfUrl).toBe("/Applied_AI_Engineer_Resume.pdf");
    expect(resumeAssets.ai.lastUpdated).toBe("2026-12-24");
    expect(resumeAssets.ai.pageCount).toBe(2);
    expect(resumeAssets["full-stack"].fileName).toBe(
      "Full_Stack_Engineer_Resume.pdf",
    );
    expect(resumeAssets["full-stack"].pdfUrl).toBe(
      "/Full_Stack_Engineer_Resume.pdf",
    );
    expect(resumeAssets["full-stack"].lastUpdated).toBe("2026-12-27");
    expect(resumeAssets["full-stack"].pageCount).toBe(2);
  });
});
