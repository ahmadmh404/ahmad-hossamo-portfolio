import { describe, it, expect } from "vitest";
import { educationEntrySchema } from "@/data/schema";

describe("EducationEntry Schema (AC-1)", () => {
  const validEducation = {
    degree: "Bachelor in ICTE",
    institution: "Tartus University",
    graduationYear: "2025",
  };

  it("accepts valid education", () => {
    const result = educationEntrySchema.safeParse(validEducation);
    expect(result.success).toBe(true);
  });

  it("accepts optional detail", () => {
    const result = educationEntrySchema.safeParse({
      ...validEducation,
      detail: "Software Systems",
    });
    expect(result.success).toBe(true);
  });

  it("rejects empty degree", () => {
    const result = educationEntrySchema.safeParse({
      ...validEducation,
      degree: "",
    });
    expect(result.success).toBe(false);
  });

  it("rejects empty institution", () => {
    const result = educationEntrySchema.safeParse({
      ...validEducation,
      institution: "",
    });
    expect(result.success).toBe(false);
  });

  it("rejects empty graduationYear", () => {
    const result = educationEntrySchema.safeParse({
      ...validEducation,
      graduationYear: "",
    });
    expect(result.success).toBe(false);
  });
});