import { describe, it, expect } from "vitest";
import { artifactLinkSchema } from "@/data/schema";

describe("ArtifactLink Schema (AC-4)", () => {
  it("accepts available state with valid https url", () => {
    const result = artifactLinkSchema.safeParse({
      url: "https://github.com/user/repo",
      state: "available",
    });
    expect(result.success).toBe(true);
  });

  it("rejects available state with null url", () => {
    const result = artifactLinkSchema.safeParse({
      url: null,
      state: "available",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]!.message).toMatch(
        /url must be present only when state is available/,
      );
    }
  });

  it("accepts pending state with null url", () => {
    const result = artifactLinkSchema.safeParse({
      url: null,
      state: "pending",
    });
    expect(result.success).toBe(true);
  });

  it("rejects pending state with non-null url", () => {
    const result = artifactLinkSchema.safeParse({
      url: "https://example.com",
      state: "pending",
    });
    expect(result.success).toBe(false);
  });

  it("accepts private state with null url", () => {
    const result = artifactLinkSchema.safeParse({
      url: null,
      state: "private",
    });
    expect(result.success).toBe(true);
  });

  it("rejects private state with non-null url", () => {
    const result = artifactLinkSchema.safeParse({
      url: "https://example.com",
      state: "private",
    });
    expect(result.success).toBe(false);
  });

  it("rejects http url (must be https)", () => {
    const result = artifactLinkSchema.safeParse({
      url: "http://example.com",
      state: "available",
    });
    expect(result.success).toBe(false);
  });

  it("rejects invalid state value", () => {
    const result = artifactLinkSchema.safeParse({
      url: "https://example.com",
      state: "unknown",
    });
    expect(result.success).toBe(false);
  });
});