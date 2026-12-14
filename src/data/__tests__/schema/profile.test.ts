import { describe, it, expect } from "vitest";
import { engineerProfileHeroSchema } from "@/data/schema";

describe("EngineerProfileHero Schema (AC-1)", () => {
  const validProfile = {
    fullName: "Ahmad Hossamo",
    handle: "ahmad.hossamo",
    headline: "Co-Founder & Technical Leader",
    location: "Tartus, Syria",
    summaryProse: "Experienced developer...",
    email: "ahmadhossamo789@gmail.com",
    github: {
      url: "https://github.com/ahmadhossamo",
      state: "available" as const,
    },
    linkedin: {
      url: "https://linkedin.com/in/ahmad",
      state: "available" as const,
    },
  };

  it("accepts valid profile", () => {
    const result = engineerProfileHeroSchema.safeParse(validProfile);
    expect(result.success).toBe(true);
  });

  it("rejects empty fullName", () => {
    const result = engineerProfileHeroSchema.safeParse({
      ...validProfile,
      fullName: "",
    });
    expect(result.success).toBe(false);
  });

  it("rejects empty handle", () => {
    const result = engineerProfileHeroSchema.safeParse({
      ...validProfile,
      handle: "",
    });
    expect(result.success).toBe(false);
  });

  it("rejects empty headline", () => {
    const result = engineerProfileHeroSchema.safeParse({
      ...validProfile,
      headline: "",
    });
    expect(result.success).toBe(false);
  });

  it("rejects empty location", () => {
    const result = engineerProfileHeroSchema.safeParse({
      ...validProfile,
      location: "",
    });
    expect(result.success).toBe(false);
  });

  it("rejects empty summaryProse", () => {
    const result = engineerProfileHeroSchema.safeParse({
      ...validProfile,
      summaryProse: "",
    });
    expect(result.success).toBe(false);
  });

  it("rejects invalid email format", () => {
    const result = engineerProfileHeroSchema.safeParse({
      ...validProfile,
      email: "not-an-email",
    });
    expect(result.success).toBe(false);
  });

  it("rejects missing github link", () => {
    const { github, ...rest } = validProfile;
    expect(github).toBeDefined();
    const result = engineerProfileHeroSchema.safeParse(rest);
    expect(result.success).toBe(false);
  });
});
