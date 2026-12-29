import { describe, it, expect } from "vitest";
import { resumeAssetSchema, resumeAssetsSchema } from "@/data/schema";

describe("ResumeAsset Schema (AC-4, AC-7)", () => {
  const validResume = {
    fileName: "Applied_AI_Engineer_Resume.pdf",
    pdfUrl: "/Applied_AI_Engineer_Resume.pdf",
    lastUpdated: "2026-12-01",
    email: "test@example.com",
    github: { url: "https://github.com/user", state: "available" as const },
    linkedin: { url: null, state: "pending" as const },
    pageCount: 2,
  };

  it("accepts valid resume with both lastUpdated and pageCount", () => {
    const result = resumeAssetSchema.safeParse(validResume);
    expect(result.success).toBe(true);
  });

  it("accepts resume with null lastUpdated and null pageCount (AC-7)", () => {
    const result = resumeAssetSchema.safeParse({
      ...validResume,
      lastUpdated: null,
      pageCount: null,
    });
    expect(result.success).toBe(true);
  });

  it("rejects resume with lastUpdated but null pageCount", () => {
    const result = resumeAssetSchema.safeParse({
      ...validResume,
      lastUpdated: "2026-12-01",
      pageCount: null,
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]!.message).toMatch(
        /lastUpdated and pageCount must both be present or both be null/,
      );
    }
  });

  it("rejects resume with pageCount but null lastUpdated", () => {
    const result = resumeAssetSchema.safeParse({
      ...validResume,
      lastUpdated: null,
      pageCount: 2,
    });
    expect(result.success).toBe(false);
  });

  it("rejects pageCount that is not positive integer", () => {
    const result = resumeAssetSchema.safeParse({
      ...validResume,
      pageCount: 0,
    });
    expect(result.success).toBe(false);
    const result2 = resumeAssetSchema.safeParse({
      ...validResume,
      pageCount: -1,
    });
    expect(result2.success).toBe(false);
    const result3 = resumeAssetSchema.safeParse({
      ...validResume,
      pageCount: 1.5,
    });
    expect(result3.success).toBe(false);
  });

  it("rejects invalid email", () => {
    const result = resumeAssetSchema.safeParse({ ...validResume, email: "bad" });
    expect(result.success).toBe(false);
  });

  it("rejects pdfUrl not starting with / or https://", () => {
    const result = resumeAssetSchema.safeParse({
      ...validResume,
      pdfUrl: "resume.pdf",
    });
    expect(result.success).toBe(false);
  });

  it("accepts pdfUrl starting with /", () => {
    const result = resumeAssetSchema.safeParse({
      ...validResume,
      pdfUrl: "/Applied_AI_Engineer_Resume.pdf",
    });
    expect(result.success).toBe(true);
  });

  it("accepts pdfUrl starting with https://", () => {
    const result = resumeAssetSchema.safeParse({
      ...validResume,
      pdfUrl: "https://example.com/resume.pdf",
    });
    expect(result.success).toBe(true);
  });

  describe("resumeAssetsSchema (spec 0003 AC-1: one entry per positioning)", () => {
    const fullStack = {
      ...validResume,
      fileName: "Full_Stack_Engineer_Resume.pdf",
      pdfUrl: "/Full_Stack_Engineer_Resume.pdf",
    };

    it("accepts a map with both ai and full-stack entries", () => {
      const result = resumeAssetsSchema.safeParse({
        ai: validResume,
        "full-stack": fullStack,
      });
      expect(result.success).toBe(true);
    });

    it("rejects a map missing the full-stack entry", () => {
      const result = resumeAssetsSchema.safeParse({ ai: validResume });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues.some((i) => i.path[0] === "full-stack")).toBe(
          true,
        );
      }
    });

    it("rejects a map missing the ai entry", () => {
      const result = resumeAssetsSchema.safeParse({ "full-stack": fullStack });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues.some((i) => i.path[0] === "ai")).toBe(true);
      }
    });

    it("lets a positioned entry carry both null facts so AC-7 still applies per entry", () => {
      const result = resumeAssetsSchema.safeParse({
        ai: { ...validResume, lastUpdated: null, pageCount: null },
        "full-stack": fullStack,
      });
      expect(result.success).toBe(true);
    });

    it("rejects a positioned entry with only one null fact", () => {
      const result = resumeAssetsSchema.safeParse({
        ai: { ...validResume, pageCount: null },
        "full-stack": fullStack,
      });
      expect(result.success).toBe(false);
    });
  });
});