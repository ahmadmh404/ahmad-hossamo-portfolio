import { describe, it, expect } from "vitest";
import { resumeAssetSchema } from "@/data/schema";

describe("ResumeAsset Schema (AC-4, AC-7)", () => {
  const validResume = {
    fileName: "resume.pdf",
    pdfUrl: "/resume.pdf",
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
      pdfUrl: "/resume.pdf",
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
});