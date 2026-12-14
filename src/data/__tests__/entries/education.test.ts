import { describe, it, expect } from "vitest";
import { rawEducation } from "@/data/profile";

describe("Raw Education Entries - Traceability (AC-6)", () => {
  it("degree matches B.Eng. in ICT from project-doc.md", () => {
    expect(rawEducation.degree).toBe("Bachelor in ICTE (IT)");
  });

  it("institution matches University of Tartus from project-doc.md", () => {
    expect(rawEducation.institution).toBe("Tartus University");
  });

  it("graduationYear is 2025", () => {
    expect(rawEducation.graduationYear).toBe("2025");
  });
});
