import { describe, it, expect } from "vitest";
import { tradeOffSchema } from "@/data/schema";

describe("TradeOff Schema (AC-3)", () => {
  const validTradeOff = {
    decision: "Use Mux for video",
    reasoning: "Self-hosted FFmpeg adds cost",
    failureModePrevented: "Stuck uploads with no visibility",
  };

  it("accepts valid tradeoff", () => {
    const result = tradeOffSchema.safeParse(validTradeOff);
    expect(result.success).toBe(true);
  });

  it("rejects empty decision", () => {
    const result = tradeOffSchema.safeParse({ ...validTradeOff, decision: "" });
    expect(result.success).toBe(false);
  });

  it("rejects empty reasoning", () => {
    const result = tradeOffSchema.safeParse({ ...validTradeOff, reasoning: "" });
    expect(result.success).toBe(false);
  });

  it("rejects empty failureModePrevented", () => {
    const result = tradeOffSchema.safeParse({
      ...validTradeOff,
      failureModePrevented: "",
    });
    expect(result.success).toBe(false);
  });
});