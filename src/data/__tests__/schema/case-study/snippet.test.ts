import { describe, it, expect } from "vitest";
import { implementationSnippetSchema } from "@/data/schema";

describe("ImplementationSnippet Schema (AC-3)", () => {
  const validSnippet = {
    filename: "src/server/procedures.ts",
    language: "typescript",
    code: "const x = 1;",
  };

  it("accepts valid snippet", () => {
    const result = implementationSnippetSchema.safeParse(validSnippet);
    expect(result.success).toBe(true);
  });

  it("rejects empty filename", () => {
    const result = implementationSnippetSchema.safeParse({
      ...validSnippet,
      filename: "",
    });
    expect(result.success).toBe(false);
  });

  it("rejects empty language", () => {
    const result = implementationSnippetSchema.safeParse({
      ...validSnippet,
      language: "",
    });
    expect(result.success).toBe(false);
  });

  it("rejects empty code", () => {
    const result = implementationSnippetSchema.safeParse({
      ...validSnippet,
      code: "",
    });
    expect(result.success).toBe(false);
  });
});