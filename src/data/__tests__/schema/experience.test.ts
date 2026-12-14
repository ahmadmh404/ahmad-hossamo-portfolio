import { describe, it, expect } from "vitest";
import { experienceEntrySchema } from "@/data/schema";

describe("ExperienceEntry Schema (AC-1, AC-3)", () => {
  const validExperience = {
    id: "freelance-fullstack",
    role: "Frontend Developer",
    organization: "Self-Employed",
    period: "2024 - Present",
    kindLabel: "Freelance",
    summary: "Built web applications...",
    architecturalHighlights: [
      "React, Next.js, TypeScript",
      "Component-based UI systems",
    ],
    verifiedArtifacts: [],
  };

  it("accepts valid experience entry", () => {
    const result = experienceEntrySchema.safeParse(validExperience);
    expect(result.success).toBe(true);
  });

  it("rejects empty id", () => {
    const result = experienceEntrySchema.safeParse({
      ...validExperience,
      id: "",
    });
    expect(result.success).toBe(false);
  });

  it("rejects empty role", () => {
    const result = experienceEntrySchema.safeParse({
      ...validExperience,
      role: "",
    });
    expect(result.success).toBe(false);
  });

  it("rejects empty organization", () => {
    const result = experienceEntrySchema.safeParse({
      ...validExperience,
      organization: "",
    });
    expect(result.success).toBe(false);
  });

  it("rejects empty period", () => {
    const result = experienceEntrySchema.safeParse({
      ...validExperience,
      period: "",
    });
    expect(result.success).toBe(false);
  });

  it("rejects empty kindLabel", () => {
    const result = experienceEntrySchema.safeParse({
      ...validExperience,
      kindLabel: "",
    });
    expect(result.success).toBe(false);
  });

  it("rejects empty summary", () => {
    const result = experienceEntrySchema.safeParse({
      ...validExperience,
      summary: "",
    });
    expect(result.success).toBe(false);
  });

  it("rejects empty architecturalHighlights array", () => {
    const result = experienceEntrySchema.safeParse({
      ...validExperience,
      architecturalHighlights: [],
    });
    expect(result.success).toBe(false);
  });

  it("rejects empty highlight in array", () => {
    const result = experienceEntrySchema.safeParse({
      ...validExperience,
      architecturalHighlights: ["Valid", ""],
    });
    expect(result.success).toBe(false);
  });

  it("accepts verifiedArtifacts with valid case study refs", () => {
    const result = experienceEntrySchema.safeParse({
      ...validExperience,
      verifiedArtifacts: [{ slug: "meawtube", title: "MeawTube" }],
    });
    expect(result.success).toBe(true);
  });
});