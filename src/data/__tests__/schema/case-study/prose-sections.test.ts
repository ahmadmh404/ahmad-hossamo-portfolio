import { describe, it, expect } from "vitest";
import { proseSectionSchema } from "@/data/schema";

describe("ProseSection Schema (AC-3)", () => {
  it("accepts prose section with paragraphs", () => {
    const result = proseSectionSchema.safeParse({
      id: "problem",
      heading: "Problem",
      kind: "prose",
      paragraphs: ["Para 1", "Para 2"],
    });
    expect(result.success).toBe(true);
  });

  it("rejects prose section with empty paragraphs array", () => {
    const result = proseSectionSchema.safeParse({
      id: "problem",
      heading: "Problem",
      kind: "prose",
      paragraphs: [],
    });
    expect(result.success).toBe(false);
  });

  it("rejects prose section with empty paragraph", () => {
    const result = proseSectionSchema.safeParse({
      id: "problem",
      heading: "Problem",
      kind: "prose",
      paragraphs: ["Valid", ""],
    });
    expect(result.success).toBe(false);
  });

  it("accepts bullets section with bullets", () => {
    const result = proseSectionSchema.safeParse({
      id: "failure-modes",
      heading: "Failure Modes",
      kind: "bullets",
      bullets: ["Bullet 1", "Bullet 2"],
    });
    expect(result.success).toBe(true);
  });

  it("rejects bullets section with empty bullets array", () => {
    const result = proseSectionSchema.safeParse({
      id: "failure-modes",
      heading: "Failure Modes",
      kind: "bullets",
      bullets: [],
    });
    expect(result.success).toBe(false);
  });

  it("rejects bullets section with empty bullet", () => {
    const result = proseSectionSchema.safeParse({
      id: "failure-modes",
      heading: "Failure Modes",
      kind: "bullets",
      bullets: ["Valid", ""],
    });
    expect(result.success).toBe(false);
  });
});