import { describe, it, expect } from "vitest";
import { projectIndexCards, shortCoreStackLabels } from "@/data";

describe("Short core stack labels (home cards only)", () => {
  it("maps known long entries to short core labels", () => {
    expect(shortCoreStackLabels(["Next.js 15 (App Router)"])).toEqual([
      "Next.js",
    ]);
    expect(shortCoreStackLabels(["Next.js 16"])).toEqual(["Next.js"]);
    expect(shortCoreStackLabels(["tRPC v11"])).toEqual(["tRPC"]);
    expect(shortCoreStackLabels(["React 19"])).toEqual(["React"]);
    expect(shortCoreStackLabels(["Drizzle ORM + PostgreSQL"])).toEqual([
      "PostgreSQL",
    ]);
    expect(
      shortCoreStackLabels(["Mux (video processing & delivery)"]),
    ).toEqual(["Mux"]);
    expect(shortCoreStackLabels(["Upstash Workflow (QStash)"])).toEqual([
      "Upstash",
    ]);
    expect(
      shortCoreStackLabels(["Cloudflare AI (Flux-1-Schnell)"]),
    ).toEqual(["Cloudflare AI"]);
    expect(
      shortCoreStackLabels(["UploadThing (asset storage)"]),
    ).toEqual(["UploadThing"]);
    expect(shortCoreStackLabels(["Clerk (authentication)"])).toEqual([
      "Clerk",
    ]);
    expect(shortCoreStackLabels(["Tailwind CSS + shadcn/ui"])).toEqual([
      "Tailwind CSS",
    ]);
    expect(shortCoreStackLabels(["Inngest Agent Kit"])).toEqual(["Inngest"]);
    expect(shortCoreStackLabels(["PostgreSQL (Neon)"])).toEqual(["PostgreSQL"]);
  });

  it("keeps unmapped entries as they are", () => {
    expect(
      shortCoreStackLabels(["Groq API", "Resend", "Zod", "TypeScript", "Drizzle ORM"]),
    ).toEqual(["Groq API", "Resend", "Zod", "TypeScript", "Drizzle ORM"]);
  });

  it("dedupes preserving data order", () => {
    expect(shortCoreStackLabels(["Inngest", "Inngest Agent Kit", "Groq API"])).toEqual([
      "Inngest",
      "Groq API",
    ]);
  });

  it("caps the list at five labels", () => {
    expect(shortCoreStackLabels(["a", "b", "c", "d", "e", "f", "g"])).toEqual([
      "a",
      "b",
      "c",
      "d",
      "e",
    ]);
  });

  it("generic fallback strips parenthetical qualifiers and trailing version tokens", () => {
    expect(shortCoreStackLabels(["Next.js 15"])).toEqual(["Next.js"]);
    expect(shortCoreStackLabels(["Some Tool v2"])).toEqual(["Some Tool"]);
  });

  it("derives the expected short core labels for the real case studies", () => {
    const meawtube = projectIndexCards.find((c) => c.slug === "meawtube");
    const jobBoard = projectIndexCards.find((c) => c.slug === "ai-powered-job-board");
    if (!meawtube || !jobBoard) {
      throw new Error("case study cards not found");
    }
    expect(meawtube.verifiedStack).toEqual([
      "Next.js",
      "tRPC",
      "PostgreSQL",
      "Mux",
      "Upstash",
    ]);
    expect(jobBoard.verifiedStack).toEqual([
      "Next.js",
      "Inngest",
      "Groq API",
      "PostgreSQL",
      "Clerk",
    ]);
  });
});
