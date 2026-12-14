import { describe, it, expect } from "vitest";
import { flowLayerSchema } from "@/data/schema";

describe("FlowLayer Schema (AC-3)", () => {
  it("accepts valid flow layers", () => {
    expect(flowLayerSchema.safeParse("client").success).toBe(true);
    expect(flowLayerSchema.safeParse("api").success).toBe(true);
    expect(flowLayerSchema.safeParse("queue").success).toBe(true);
    expect(flowLayerSchema.safeParse("ai").success).toBe(true);
    expect(flowLayerSchema.safeParse("db").success).toBe(true);
  });

  it("rejects invalid flow layer", () => {
    const result = flowLayerSchema.safeParse("invalid");
    expect(result.success).toBe(false);
  });
});