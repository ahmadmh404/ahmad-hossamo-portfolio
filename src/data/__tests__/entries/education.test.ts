import { describe, it, expect } from "vitest";
import { rawEducation } from "@/data/profile";

describe("Raw Education Entries - Traceability (AC-6)", () => {
  it("degree matches the new CV (spec 0004)", () => {
    expect(rawEducation.degree).toBe("Bachelor's Degree in ICT Engineering");
  });

  it("institution matches University of Tartus from the new CV (spec 0004)", () => {
    expect(rawEducation.institution).toBe("University of Tartus");
  });

  it("graduationYear is 2025", () => {
    expect(rawEducation.graduationYear).toBe("2025");
  });
});
