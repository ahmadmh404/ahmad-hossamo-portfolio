import { describe, it, expect } from "vitest";
import { resumeAssets } from "@/data";
import type { ResumePositioning } from "@/types";

describe("Data Layer - Resume Present State (AC-4)", () => {
  it("every positioning has non-null lastUpdated and pageCount while its PDF exists", () => {
    const expected: Record<ResumePositioning, { lastUpdated: string; pageCount: number }> = {
      ai: { lastUpdated: "2026-12-24", pageCount: 2 },
      "full-stack": { lastUpdated: "2026-12-27", pageCount: 2 },
    };
    for (const positioning of Object.keys(expected) as ResumePositioning[]) {
      const entry = resumeAssets[positioning];
      expect(entry.lastUpdated).not.toBeNull();
      expect(entry.pageCount).not.toBeNull();
      expect(entry.lastUpdated).toBe(expected[positioning].lastUpdated);
      expect(entry.pageCount).toBe(expected[positioning].pageCount);
    }
  });

  it("every resume asset email is valid", () => {
    for (const entry of Object.values(resumeAssets)) {
      expect(entry.email).toMatch(/^[^@]+@[^@]+\.[^@]+$/);
    }
  });
});
