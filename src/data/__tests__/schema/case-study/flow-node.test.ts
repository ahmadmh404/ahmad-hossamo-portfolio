import { describe, it, expect } from "vitest";
import { systemFlowNodeSchema } from "@/data/schema";

describe("SystemFlowNode Schema (AC-3)", () => {
  const validNode = {
    id: "step-1",
    label: "Client uploads",
    layer: "client" as const,
    detail: "User uploads file...",
  };

  it("accepts valid flow node", () => {
    const result = systemFlowNodeSchema.safeParse(validNode);
    expect(result.success).toBe(true);
  });

  it("rejects empty id", () => {
    const result = systemFlowNodeSchema.safeParse({ ...validNode, id: "" });
    expect(result.success).toBe(false);
  });

  it("rejects empty label", () => {
    const result = systemFlowNodeSchema.safeParse({ ...validNode, label: "" });
    expect(result.success).toBe(false);
  });

  it("rejects empty detail", () => {
    const result = systemFlowNodeSchema.safeParse({ ...validNode, detail: "" });
    expect(result.success).toBe(false);
  });

  it("rejects invalid layer", () => {
    const result = systemFlowNodeSchema.safeParse({
      ...validNode,
      layer: "invalid",
    });
    expect(result.success).toBe(false);
  });
});
