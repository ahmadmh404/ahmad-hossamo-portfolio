import { describe, it, expect } from "vitest";
import { rawResumeAsset } from "@/data/resume";

describe("Raw Resume Asset - Traceability (AC-6)", () => {
  it("fileName is ahmad-hossamo-resume.pdf", () => {
    expect(rawResumeAsset.fileName).toBe("ahmad-hossamo-resume.pdf");
  });

  it("pdfUrl is local path /resume.pdf", () => {
    expect(rawResumeAsset.pdfUrl).toBe("/resume.pdf");
  });

  it("lastUpdated is 2026-11-01 (PDF present)", () => {
    expect(rawResumeAsset.lastUpdated).toBe("2026-11-01");
  });

  it("pageCount is 2 (PDF present)", () => {
    expect(rawResumeAsset.pageCount).toBe(2);
  });

  it("email matches project-doc.md", () => {
    expect(rawResumeAsset.email).toBe("ahmadhossamo789@gmail.com");
  });

  it("github link is available", () => {
    expect(rawResumeAsset.github.state).toBe("available");
    expect(rawResumeAsset.github.url).toBe("https://github.com/ahmadhossamo");
  });

  it("linkedin link is available", () => {
    expect(rawResumeAsset.linkedin.state).toBe("available");
    expect(rawResumeAsset.linkedin.url).toBe(
      "https://www.linkedin.com/in/ahmad-mustafa-houssamo",
    );
  });
});