import { describe, it, expect } from "vitest";
import { rawProfile, rawTimelineIntro } from "@/data/profile";

describe("Raw Profile Entries - Traceability (AC-6)", () => {
  it("fullName matches project-doc.md", () => {
    expect(rawProfile.fullName).toBe("Ahmad Hossamo");
  });

  it("email matches project-doc.md and scope.md", () => {
    expect(rawProfile.email).toBe("ahmadhossamo789@gmail.com");
  });

  it("headline reflects the current engineering focus", () => {
    expect(rawProfile.headline).toBe("AI-Enabled Software Engineer · Full-Stack & AI Integrations");
  });

  it("location is Tartus, Syria (supplied fact)", () => {
    expect(rawProfile.location).toBe("Tartus, Syria");
  });

  it("handle is ahmad.hossamo (supplied fact)", () => {
    expect(rawProfile.handle).toBe("ahmad.hossamo");
  });

  it("summaryProse matches the amended spec wording", () => {
    expect(rawProfile.summaryProse).toBe(
      "Building asynchronous LLM pipelines, durable background queues, and type-safe backend systems.",
    );
  });

  it("timeline intro matches the screen design sentence", () => {
    expect(rawTimelineIntro).toBe(
      "Production engineering timeline across applied AI pipelines, multi-tenant SaaS architecture, and technical instruction, linked directly to shipped systems.",
    );
  });

  it("github link is available with correct URL", () => {
    expect(rawProfile.github.state).toBe("available");
    expect(rawProfile.github.url).toBe("https://github.com/ahmadmh404");
  });

  it("linkedin link is available with correct URL", () => {
    expect(rawProfile.linkedin.state).toBe("available");
    expect(rawProfile.linkedin.url).toBe(
      "https://www.linkedin.com/in/ahmad-mustafa-houssamo",
    );
  });
});
