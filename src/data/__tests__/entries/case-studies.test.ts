import { describe, it, expect } from "vitest";
import { rawCaseStudies } from "@/data/case-studies";

describe("Raw Case Study Entries - Traceability (AC-6)", () => {
  it("has 2 entries (first 2 of 4 from project-doc.md)", () => {
    expect(rawCaseStudies).toHaveLength(2);
  });

  it("entry 0: MeawTube", () => {
    const cs = rawCaseStudies[0]!;
    expect(cs.slug).toBe("meawtube");
    expect(cs.caseStudyNumber).toBe("01");
    expect(cs.title).toBe("MeawTube");
    expect(cs.summary).toContain("video platform");
    expect(cs.subtitle).toContain("async AI pipelines");
    expect(cs.verifiedStack).toContain("Next.js 15 (App Router)");
    expect(cs.verifiedStack).toContain("tRPC v11");
    expect(cs.verifiedStack).toContain("Drizzle ORM + PostgreSQL");
    expect(cs.verifiedStack).toContain("Mux (video processing & delivery)");
    expect(cs.verifiedStack).toContain("Upstash Workflow (QStash)");
    expect(cs.liveDemo.state).toBe("available");
    expect(cs.liveDemo.url).toBe("https://youtube-clone-chi-fawn.vercel.app/");
    expect(cs.repo.state).toBe("available");
    expect(cs.repo.url).toBe("https://github.com/ahmadmh404/youtube-clone/tree/main");
  });

  it("entry 1: AI-Powered Job Board", () => {
    const cs = rawCaseStudies[1]!;
    expect(cs.slug).toBe("ai-powered-job-board");
    expect(cs.caseStudyNumber).toBe("02");
    expect(cs.title).toBe("AI-Powered Job Board");
    expect(cs.summary).toContain("multi-tenant hiring platform");
    expect(cs.subtitle).toContain("Durable Inngest pipelines");
    expect(cs.verifiedStack).toContain("Next.js 16");
    expect(cs.verifiedStack).toContain("Clerk");
    expect(cs.verifiedStack).toContain("Inngest");
    expect(cs.verifiedStack).toContain("Groq API");
    expect(cs.liveDemo.state).toBe("available");
    expect(cs.liveDemo.url).toBe("https://ai-powered-job-board-ten.vercel.app/");
    expect(cs.repo.state).toBe("available");
    expect(cs.repo.url).toBe(
      "https://github.com/ahmadmh404/ai-powered-job-board",
    );
  });

  it("each case study has at least 3 flow steps", () => {
    for (const cs of rawCaseStudies) {
      expect(cs.systemFlowNodes.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("each case study has at least 2 tradeoffs", () => {
    for (const cs of rawCaseStudies) {
      expect(cs.keyTradeOffs.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("each case study has at least 3 prose sections", () => {
    for (const cs of rawCaseStudies) {
      expect(cs.sections.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("each case study has exactly 1 snippet", () => {
    for (const cs of rawCaseStudies) {
      expect(cs.snippet).toBeDefined();
      expect(cs.snippet.filename).toBeTruthy();
      expect(cs.snippet.language).toBeTruthy();
      expect(cs.snippet.code).toBeTruthy();
    }
  });

  it("MeawTube has nextSlug pointing to ai-powered-job-board", () => {
    expect(rawCaseStudies[0]!.nextSlug).toBe("ai-powered-job-board");
  });

  it("AI-Powered Job Board has nextSlug as null (last in current list)", () => {
    expect(rawCaseStudies[1]!.nextSlug).toBeNull();
  });

  it("no invented link addresses - pending links have null URLs", () => {
    for (const cs of rawCaseStudies) {
      if (cs.liveDemo.state === "pending") {
        expect(cs.liveDemo.url).toBeNull();
      }
      if (cs.repo.state === "pending") {
        expect(cs.repo.url).toBeNull();
      }
      if (cs.repo.state === "available") {
        expect(cs.repo.url).toMatch(/^https:\/\//);
      }
    }
  });

  it("all stack tags are non-empty strings", () => {
    for (const cs of rawCaseStudies) {
      for (const tag of cs.verifiedStack) {
        expect(tag.trim()).not.toBe("");
      }
    }
  });

  it("all flow step details are non-empty", () => {
    for (const cs of rawCaseStudies) {
      for (const node of cs.systemFlowNodes) {
        expect(node.detail.trim()).not.toBe("");
      }
    }
  });

  it("all tradeoff fields are non-empty", () => {
    for (const cs of rawCaseStudies) {
      for (const to of cs.keyTradeOffs) {
        expect(to.decision.trim()).not.toBe("");
        expect(to.reasoning.trim()).not.toBe("");
        expect(to.failureModePrevented.trim()).not.toBe("");
      }
    }
  });

  it("all prose section paragraphs/bullets are non-empty", () => {
    for (const cs of rawCaseStudies) {
      for (const section of cs.sections) {
        if (section.kind === "prose") {
          for (const p of section.paragraphs) {
            expect(p.trim()).not.toBe("");
          }
        } else {
          for (const b of section.bullets) {
            expect(b.trim()).not.toBe("");
          }
        }
      }
    }
  });
});
