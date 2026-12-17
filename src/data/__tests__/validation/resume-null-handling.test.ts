import { describe, it, expect } from "vitest";
import { resumeAsset } from "@/data";

describe("Data Layer - Resume Null Handling (AC-7)", () => {
  it("resume asset has null lastUpdated and null pageCount when PDF absent", () => {
    expect(resumeAsset.lastUpdated).toBeNull();
    expect(resumeAsset.pageCount).toBeNull();
  });

  it("resume asset email is valid", () => {
    expect(resumeAsset.email).toMatch(/^[^@]+@[^@]+\.[^@]+$/);
  });
});