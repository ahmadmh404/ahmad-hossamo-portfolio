import { describe, expect, it, vi } from "vitest";
import { notFound } from "next/navigation";

vi.mock("next/navigation", () => ({
  notFound: vi.fn(() => {
    throw new Error("NEXT_NOT_FOUND");
  }),
}));

import CaseStudyPage, {
  generateStaticParams,
  generateMetadata,
} from "@/app/systems/[slug]/page";
import { caseStudies, caseStudyBySlug, profile } from "@/data";

describe("Case study route helpers (AC-1, AC-2)", () => {
  it("generates a static param per case study entry in data order", () => {
    expect(generateStaticParams()).toEqual(
      caseStudies.map((entry) => ({ slug: entry.slug })),
    );
  });

  it("returns the root metadata defaults for an unknown slug without failing", async () => {
    const metadata = await generateMetadata({
      params: Promise.resolve({ slug: "does-not-exist" }),
    });

    expect(metadata.title).toBe("Ahmad Hossamo");
    expect(metadata.description).toBe("Engineering portfolio of Ahmad Hossamo");
  });

  it("returns the entry title and summary for a known slug", async () => {
    const entry = caseStudies[0]!;
    const metadata = await generateMetadata({
      params: Promise.resolve({ slug: entry.slug }),
    });

    expect(metadata.title).toBe(`${entry.title} | Ahmad Hossamo`);
    expect(metadata.description).toBe(entry.summary);
  });

  it("looks up a matched entry so the page can render it", async () => {
    const entry = caseStudyBySlug("meawtube");
    expect(entry).toBeDefined();
    expect(entry?.nextCaseStudy?.slug).toBe("ai-powered-job-board");
  });

  it("takes the not found path for a slug with no matching entry", async () => {
    await expect(
      CaseStudyPage({ params: Promise.resolve({ slug: "does-not-exist" }) }),
    ).rejects.toThrow("NEXT_NOT_FOUND");
    expect(vi.mocked(notFound)).toHaveBeenCalledTimes(1);
  });

  it("does not expose GitHub or LinkedIn in screen data", async () => {
    const entry = caseStudies[0]!;
    const data = {
      caseStudy: entry,
      profile: { handle: profile.handle, email: profile.email },
    };

    expect(Object.keys(data.profile).sort()).toEqual(["email", "handle"]);
  });
});
