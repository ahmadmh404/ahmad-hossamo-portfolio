import { describe, it, expect } from "vitest";
import {
  profile,
  education,
  experienceEntries,
  caseStudies,
  caseStudyBySlug,
  resumeAsset,
} from "@/data";

describe("Data Layer - Happy Path (AC-1, AC-3)", () => {
  it("exports validated profile with all required fields", () => {
    expect(profile).toBeDefined();
    expect(profile.fullName).toBe("Ahmad Hossamo");
    expect(profile.handle).toBe("ahmad.hossamo");
    expect(profile.email).toBe("ahmadhossamo789@gmail.com");
    expect(profile.github.state).toBe("available");
    expect(profile.github.url).toBe("https://github.com/ahmadhossamo");
    expect(profile.linkedin.state).toBe("available");
  });

  it("exports validated education", () => {
    expect(education).toBeDefined();
    expect(education.degree).toBe("Bachelor in ICTE (IT)");
    expect(education.institution).toBe("Tartus University");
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

  it("exports validated resume asset (pending state per AC-7)", () => {
    expect(resumeAsset).toBeDefined();
    expect(resumeAsset.fileName).toBe("ahmad-hossamo-resume.pdf");
    expect(resumeAsset.pdfUrl).toBe("/resume.pdf");
    expect(resumeAsset.lastUpdated).toBeNull();
    expect(resumeAsset.pageCount).toBeNull();
  });
});
