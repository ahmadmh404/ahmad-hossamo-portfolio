import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";

import { resumeAssets } from "@/data";

describe("Resume file check (spec 0003 AC-1, AC-2)", () => {
  it("both public PDFs exist and the old public/resume.pdf does not", () => {
    const publicDir = join(process.cwd(), "public");
    expect(existsSync(join(publicDir, "Applied_AI_Engineer_Resume.pdf"))).toBe(
      true,
    );
    expect(existsSync(join(publicDir, "Full_Stack_Engineer_Resume.pdf"))).toBe(
      true,
    );
    expect(existsSync(join(publicDir, "resume.pdf"))).toBe(false);
  });

  it("every resume pdfUrl resolves to the file the check verified", () => {
    for (const entry of Object.values(resumeAssets)) {
      const filePath = join(
        process.cwd(),
        "public",
        entry.pdfUrl.replace(/^\//, ""),
      );
      expect(existsSync(filePath)).toBe(true);
      expect(entry.fileName).toBe(entry.pdfUrl.replace(/^\//, ""));
    }
  });

  it("each positioning points at a different PDF", () => {
    expect(resumeAssets.ai.pdfUrl).not.toBe(resumeAssets["full-stack"].pdfUrl);
  });
});
