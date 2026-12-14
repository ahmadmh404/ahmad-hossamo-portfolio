import { describe, it, expect } from "vitest";
import { caseStudyDetailSchema } from "@/data/schema";

describe("CaseStudyDetail Schema (AC-1, AC-3)", () => {
  const validCaseStudy = {
    slug: "meawtube",
    caseStudyNumber: "01",
    title: "MeawTube",
    summary: "Video platform...",
    subtitle: "Async AI pipelines...",
    verifiedStack: ["Next.js", "TypeScript"],
    liveDemo: { url: null, state: "pending" as const },
    repo: { url: null, state: "pending" as const },
    systemFlowNodes: [
      {
        id: "1",
        label: "Step 1",
        layer: "client" as const,
        detail: "Detail 1",
      },
      { id: "2", label: "Step 2", layer: "api" as const, detail: "Detail 2" },
      { id: "3", label: "Step 3", layer: "queue" as const, detail: "Detail 3" },
    ],
    keyTradeOffs: [
      { decision: "D1", reasoning: "R1", failureModePrevented: "F1" },
      { decision: "D2", reasoning: "R2", failureModePrevented: "F2" },
    ],
    snippet: { filename: "a.ts", language: "typescript", code: "x" },
    sections: [
      {
        id: "problem",
        heading: "Problem",
        kind: "prose" as const,
        paragraphs: ["P"],
      },
      {
        id: "architecture-decisions",
        heading: "Architecture",
        kind: "prose" as const,
        paragraphs: ["A"],
      },
      {
        id: "failure-modes",
        heading: "Failures",
        kind: "bullets" as const,
        bullets: ["F"],
      },
    ],
    nextCaseStudy: null,
  };

  it("accepts valid case study with all minimums met", () => {
    const result = caseStudyDetailSchema.safeParse(validCaseStudy);
    expect(result.success).toBe(true);
  });

  it("rejects case study with less than 3 flow steps", () => {
    const result = caseStudyDetailSchema.safeParse({
      ...validCaseStudy,
      systemFlowNodes: [
        {
          id: "1",
          label: "Step 1",
          layer: "client" as const,
          detail: "Detail 1",
        },
        { id: "2", label: "Step 2", layer: "api" as const, detail: "Detail 2" },
      ],
    });
    expect(result.success).toBe(false);
  });

  it("rejects case study with less than 2 tradeoffs", () => {
    const result = caseStudyDetailSchema.safeParse({
      ...validCaseStudy,
      keyTradeOffs: [
        { decision: "D1", reasoning: "R1", failureModePrevented: "F1" },
      ],
    });
    expect(result.success).toBe(false);
  });

  it("rejects case study with less than 3 sections", () => {
    const result = caseStudyDetailSchema.safeParse({
      ...validCaseStudy,
      sections: [
        {
          id: "problem",
          heading: "Problem",
          kind: "prose" as const,
          paragraphs: ["P"],
        },
        {
          id: "architecture-decisions",
          heading: "Architecture",
          kind: "prose" as const,
          paragraphs: ["A"],
        },
      ],
    });
    expect(result.success).toBe(false);
  });

  it("rejects case study missing required section 'problem'", () => {
    const result = caseStudyDetailSchema.safeParse({
      ...validCaseStudy,
      sections: [
        {
          id: "architecture-decisions",
          heading: "Architecture",
          kind: "prose" as const,
          paragraphs: ["A"],
        },
        {
          id: "failure-modes",
          heading: "Failures",
          kind: "bullets" as const,
          bullets: ["F"],
        },
        {
          id: "extra",
          heading: "Extra",
          kind: "prose" as const,
          paragraphs: ["E"],
        },
      ],
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]!.message).toMatch(/must include problem/);
    }
  });

  it("rejects case study missing required section 'architecture-decisions'", () => {
    const result = caseStudyDetailSchema.safeParse({
      ...validCaseStudy,
      sections: [
        {
          id: "problem",
          heading: "Problem",
          kind: "prose" as const,
          paragraphs: ["P"],
        },
        {
          id: "failure-modes",
          heading: "Failures",
          kind: "bullets" as const,
          bullets: ["F"],
        },
        {
          id: "extra",
          heading: "Extra",
          kind: "prose" as const,
          paragraphs: ["E"],
        },
      ],
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]!.message).toMatch(
        /must include problem, architecture-decisions, and failure-modes/,
      );
    }
  });

  it("rejects case study missing required section 'failure-modes'", () => {
    const result = caseStudyDetailSchema.safeParse({
      ...validCaseStudy,
      sections: [
        {
          id: "problem",
          heading: "Problem",
          kind: "prose" as const,
          paragraphs: ["P"],
        },
        {
          id: "architecture-decisions",
          heading: "Architecture",
          kind: "prose" as const,
          paragraphs: ["A"],
        },
        {
          id: "extra",
          heading: "Extra",
          kind: "prose" as const,
          paragraphs: ["E"],
        },
      ],
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]!.message).toMatch(
        /must include problem, architecture-decisions, and failure-modes/,
      );
    }
  });

  it("rejects case study with sections in wrong order", () => {
    const result = caseStudyDetailSchema.safeParse({
      ...validCaseStudy,
      sections: [
        {
          id: "failure-modes",
          heading: "Failures",
          kind: "bullets" as const,
          bullets: ["F"],
        },
        {
          id: "problem",
          heading: "Problem",
          kind: "prose" as const,
          paragraphs: ["P"],
        },
        {
          id: "architecture-decisions",
          heading: "Architecture",
          kind: "prose" as const,
          paragraphs: ["A"],
        },
      ],
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]!.message).toMatch(/must appear in order/);
    }
  });

  it("rejects case study with duplicate section ids", () => {
    const result = caseStudyDetailSchema.safeParse({
      ...validCaseStudy,
      sections: [
        {
          id: "problem",
          heading: "Problem",
          kind: "prose" as const,
          paragraphs: ["P"],
        },
        {
          id: "problem",
          heading: "Problem Again",
          kind: "prose" as const,
          paragraphs: ["P2"],
        },
        {
          id: "failure-modes",
          heading: "Failures",
          kind: "bullets" as const,
          bullets: ["F"],
        },
      ],
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]!.message).toMatch(
        /must include problem, architecture-decisions, and failure-modes/,
      );
    }
  });

  it("rejects case study with duplicate flow step ids", () => {
    const result = caseStudyDetailSchema.safeParse({
      ...validCaseStudy,
      systemFlowNodes: [
        {
          id: "1",
          label: "Step 1",
          layer: "client" as const,
          detail: "Detail 1",
        },
        { id: "1", label: "Step 2", layer: "api" as const, detail: "Detail 2" },
        {
          id: "3",
          label: "Step 3",
          layer: "queue" as const,
          detail: "Detail 3",
        },
      ],
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]!.message).toMatch(
        /flow step ids must be unique/,
      );
    }
  });

  it("rejects empty verifiedStack array", () => {
    const result = caseStudyDetailSchema.safeParse({
      ...validCaseStudy,
      verifiedStack: [],
    });
    expect(result.success).toBe(false);
  });

  it("rejects empty slug", () => {
    const result = caseStudyDetailSchema.safeParse({ ...validCaseStudy, slug: "" });
    expect(result.success).toBe(false);
  });

  it("rejects empty title", () => {
    const result = caseStudyDetailSchema.safeParse({ ...validCaseStudy, title: "" });
    expect(result.success).toBe(false);
  });

  it("rejects empty caseStudyNumber", () => {
    const result = caseStudyDetailSchema.safeParse({
      ...validCaseStudy,
      caseStudyNumber: "",
    });
    expect(result.success).toBe(false);
  });

  it("accepts nextCaseStudy with valid slug, title, hook", () => {
    const result = caseStudyDetailSchema.safeParse({
      ...validCaseStudy,
      nextCaseStudy: { slug: "next", title: "Next", hook: "Hook" },
    });
    expect(result.success).toBe(true);
  });

  it("accepts nextCaseStudy as null", () => {
    const result = caseStudyDetailSchema.safeParse({
      ...validCaseStudy,
      nextCaseStudy: null,
    });
    expect(result.success).toBe(true);
  });
});