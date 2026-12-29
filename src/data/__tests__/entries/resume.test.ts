import { describe, it, expect } from "vitest";
import { rawResumeAssets } from "@/data/resume";

describe("Raw Resume Assets - per positioning (spec 0003 AC-1, AC-3, AC-6)", () => {
  it("has exactly the two positioning entries", () => {
    expect(Object.keys(rawResumeAssets).sort()).toEqual(["ai", "full-stack"]);
  });

  describe("ai", () => {
    const entry = rawResumeAssets.ai;

    it("points at the Applied AI Engineer PDF", () => {
      expect(entry.fileName).toBe("Applied_AI_Engineer_Resume.pdf");
      expect(entry.pdfUrl).toBe("/Applied_AI_Engineer_Resume.pdf");
    });

    it("states the PDF facts: 2026-12-24, 2 pages", () => {
      expect(entry.lastUpdated).toBe("2026-12-24");
      expect(entry.pageCount).toBe(2);
    });

    it("carries the shared contact facts", () => {
      expect(entry.email).toBe("ahmadhossamo789@gmail.com");
      expect(entry.github.state).toBe("available");
      expect(entry.github.url).toBe("https://github.com/ahmadmh404");
      expect(entry.linkedin.state).toBe("available");
      expect(entry.linkedin.url).toBe(
        "https://www.linkedin.com/in/ahmad-mustafa-houssamo",
      );
    });
  });

  describe("full-stack", () => {
    const entry = rawResumeAssets["full-stack"];

    it("points at the Full Stack Engineer PDF", () => {
      expect(entry.fileName).toBe("Full_Stack_Engineer_Resume.pdf");
      expect(entry.pdfUrl).toBe("/Full_Stack_Engineer_Resume.pdf");
    });

    it("states the PDF facts: 2026-12-27, 2 pages", () => {
      expect(entry.lastUpdated).toBe("2026-12-27");
      expect(entry.pageCount).toBe(2);
    });

    it("carries the shared contact facts", () => {
      expect(entry.email).toBe("ahmadhossamo789@gmail.com");
      expect(entry.github.state).toBe("available");
      expect(entry.github.url).toBe("https://github.com/ahmadmh404");
      expect(entry.linkedin.state).toBe("available");
      expect(entry.linkedin.url).toBe(
        "https://www.linkedin.com/in/ahmad-mustafa-houssamo",
      );
    });
  });
});
