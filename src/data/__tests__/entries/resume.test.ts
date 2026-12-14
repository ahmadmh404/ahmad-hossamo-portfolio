import { describe, it, expect } from "vitest";
import { rawResumeAsset } from "@/data/resume";

describe("Raw Resume Asset - Traceability (AC-6)", () => {
  it("fileName is ahmad-hossamo-resume.pdf", () => {
    expect(rawResumeAsset.fileName).toBe("ahmad-hossamo-resume.pdf");
  });

  it("pdfUrl is local path /resume.pdf", () => {
    expect(rawResumeAsset.pdfUrl).toBe("/resume.pdf");
  });

  it("lastUpdated is null (PDF not present yet per AC-7)", () => {
    expect(rawResumeAsset.lastUpdated).toBeNull();
  });

  it("pageCount is null (PDF not present yet per AC-7)", () => {
    expect(rawResumeAsset.pageCount).toBeNull();
  });

  it("email matches project-doc.md", () => {
    expect(rawResumeAsset.email).toBe("ahmadhossamo789@gmail.com");
  });

  it("github link is available", () => {
    expect(rawResumeAsset.github.state).toBe("available");
    expect(rawResumeAsset.github.url).toBe("https://github.com/ahmadhossamo");
  });

  it("linkedin link is pending", () => {
    expect(rawResumeAsset.linkedin.state).toBe("pending");
    expect(rawResumeAsset.linkedin.url).toBeNull();
  });
});