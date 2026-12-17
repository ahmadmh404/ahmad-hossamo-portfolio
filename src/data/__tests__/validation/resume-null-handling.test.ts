import { describe, it, expect } from "vitest";
import { resumeAsset } from "@/data";

describe("Data Layer - Resume Present State (AC-4)", () => {
  it("resume asset has non-null lastUpdated and pageCount when PDF present", () => {
    expect(resumeAsset.lastUpdated).not.toBeNull();
    expect(resumeAsset.pageCount).not.toBeNull();
    expect(resumeAsset.lastUpdated).toBe("2026-11-01");
    expect(resumeAsset.pageCount).toBe(2);
  });

  it("resume asset email is valid", () => {
    expect(resumeAsset.email).toMatch(/^[^@]+@[^@]+\.[^@]+$/);
  });
});
