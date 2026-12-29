import { describe, it, expect } from "vitest";

import {
  caseStudies,
  defaultProfilePositioning,
  experienceEntries,
  getPortfolioView,
  profile,
  profileVariantOptions,
  profileVariants,
  skillGroups,
} from "@/data";
import { rawProfileVariants } from "@/data/profile-variants";
import { profileVariantSchema } from "@/data/schema";
import {
  PROFILE_FLAG,
  buildProfileVariantScript,
  resolveVariant,
  withProfileFlag,
} from "@/lib/profile-variant";

describe("Portfolio variants data (spec 0005 AC-2, AC-3)", () => {
  it("has one config per positioning id", () => {
    expect(Object.keys(rawProfileVariants).sort()).toEqual([
      "ai",
      "full-stack",
    ]);
  });

  it("keeps the full-stack headline and uses the AI CV title for ai", () => {
    expect(rawProfileVariants["full-stack"].headline).toBe(
      "Full-Stack Software Engineer",
    );
    expect(rawProfileVariants.ai.headline).toBe("AI-Enabled Software Engineer");
  });

  it("keeps each subline at 20 words or fewer (user-imposed constraint)", () => {
    for (const config of Object.values(rawProfileVariants)) {
      expect(config.subline.trim().split(/\s+/).length).toBeLessThanOrEqual(20);
    }
  });

  it("orders only existing slugs, skill groups and experience ids", () => {
    const slugs = caseStudies.map((cs) => cs.slug);
    const groupIds = skillGroups.map((g) => g.id);
    const expIds = experienceEntries.map((e) => e.id);
    for (const config of Object.values(rawProfileVariants)) {
      expect([...config.projectSlugs].sort()).toEqual([...slugs].sort());
      expect([...config.skillGroupIds].sort()).toEqual([...groupIds].sort());
      expect([...config.experienceIds].sort()).toEqual([...expIds].sort());
    }
  });

  it("rejects a config with an empty order array or an empty headline", () => {
    expect(
      profileVariantSchema.safeParse({
        label: "AI",
        headline: "",
        subline: "Ok subline.",
        projectSlugs: ["meawtube"],
        skillGroupIds: ["ai"],
        experienceIds: ["freelance-fullstack"],
      }).success,
    ).toBe(false);
    expect(
      profileVariantSchema.safeParse({
        label: "AI",
        headline: "AI-Enabled Software Engineer",
        subline: "Ok subline.",
        projectSlugs: [],
        skillGroupIds: ["ai"],
        experienceIds: ["freelance-fullstack"],
      }).success,
    ).toBe(false);
  });

  it("defaults the profile positioning to full-stack (single default)", () => {
    expect(defaultProfilePositioning).toBe("full-stack");
  });

  it("exposes one shared option list with short labels", () => {
    expect(profileVariantOptions.map((o) => o.label)).toEqual([
      "Full-Stack",
      "AI",
    ]);
    expect(profileVariantOptions.map((o) => o.id)).toEqual([
      "full-stack",
      "ai",
    ]);
  });
});

describe("getPortfolioView selector (spec 0005 AC-3, AC-4, AC-5)", () => {
  it("returns the full-stack view in the existing order with the shared groups", () => {
    const view = getPortfolioView("full-stack");
    expect(view.variant).toBe("full-stack");
    expect(view.profile.headline).toBe("Full-Stack Software Engineer");
    expect(view.profile.summaryProse).toBe(
      rawProfileVariants["full-stack"].subline,
    );
    expect(view.projects.map((p) => p.slug)).toEqual([
      "meawtube",
      "ai-powered-job-board",
    ]);
    expect(view.experience.map((e) => e.id)).toEqual([
      "freelance-fullstack",
      "highfive-cofounder",
      "scs-icdl-instructor",
    ]);
    expect(view.skillGroups.map((g) => g.id)).toEqual([
      "languages",
      "frameworks",
      "data",
      "devops",
    ]);
  });

  it("returns the ai view reordered, with the ai group first", () => {
    const view = getPortfolioView("ai");
    expect(view.variant).toBe("ai");
    expect(view.profile.headline).toBe("AI-Enabled Software Engineer");
    expect(view.projects.map((p) => p.slug)).toEqual([
      "ai-powered-job-board",
      "meawtube",
    ]);
    expect(view.skillGroups.map((g) => g.id)).toEqual([
      "ai",
      "languages",
      "frameworks",
      "data",
      "devops",
    ]);
  });

  it("serves the matching resume per variant", () => {
    expect(getPortfolioView("full-stack").resume.pdfUrl).toBe(
      "/Full_Stack_Engineer_Resume.pdf",
    );
    expect(getPortfolioView("ai").resume.pdfUrl).toBe(
      "/Applied_AI_Engineer_Resume.pdf",
    );
  });

  it("keeps the non-headline profile facts identical across variants", () => {
    for (const variant of ["full-stack", "ai"] as const) {
      const view = getPortfolioView(variant);
      expect(view.profile.fullName).toBe(profile.fullName);
      expect(view.profile.email).toBe(profile.email);
      expect(view.profile.github).toBe(profile.github);
      expect(view.profile.linkedin).toBe(profile.linkedin);
    }
  });

  it("builds both views once in the profileVariants map", () => {
    expect(profileVariants["full-stack"]).toBeDefined();
    expect(profileVariants.ai).toBeDefined();
  });
});

describe("URL flag helpers (spec 0005 AC-1, AC-7)", () => {
  it("resolves a known flag to that variant", () => {
    expect(resolveVariant("ai", ["full-stack", "ai"], "full-stack")).toBe("ai");
  });

  it("falls back to the default for null and unknown values", () => {
    expect(resolveVariant(null, ["full-stack", "ai"], "full-stack")).toBe(
      "full-stack",
    );
    expect(resolveVariant("bogus", ["full-stack", "ai"], "full-stack")).toBe(
      "full-stack",
    );
  });

  it("adds the flag for a non-default variant and strips it for the default", () => {
    expect(withProfileFlag("/skills", "ai", "full-stack")).toBe(
      "/skills?profile=ai",
    );
    expect(
      withProfileFlag("/skills?profile=ai", "full-stack", "full-stack"),
    ).toBe("/skills");
    expect(withProfileFlag("/#systems", "ai", "full-stack")).toBe(
      "/?profile=ai#systems",
    );
  });

  it("never rewrites external, mailto or PDF hrefs", () => {
    expect(withProfileFlag("https://github.com", "ai", "full-stack")).toBe(
      "https://github.com",
    );
    expect(withProfileFlag("mailto:a@b.c", "ai", "full-stack")).toBe(
      "mailto:a@b.c",
    );
    expect(
      withProfileFlag("/Full_Stack_Engineer_Resume.pdf", "ai", "full-stack"),
    ).toBe("/Full_Stack_Engineer_Resume.pdf");
  });

  it("builds the pre-paint script from the same flag and default", () => {
    const script = buildProfileVariantScript(
      ["full-stack", "ai"],
      "full-stack",
    );
    expect(script).toContain(PROFILE_FLAG);
    expect(script).toContain("data-active-variant");
    expect(script).toContain('["full-stack","ai"]');
    expect(script).toContain('"full-stack"');
  });
});
