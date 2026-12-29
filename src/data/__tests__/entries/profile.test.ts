import { describe, it, expect } from "vitest";
import { rawProfile, rawTimelineIntro } from "@/data/profile";

describe("Raw Profile Entries - Traceability (AC-6)", () => {
  it("fullName matches project-doc.md", () => {
    expect(rawProfile.fullName).toBe("Ahmad Hossamo");
  });

  it("email matches project-doc.md and scope.md", () => {
    expect(rawProfile.email).toBe("ahmadhossamo789@gmail.com");
  });

  it("headline is the full-stack positioning from the new CV (spec 0004)", () => {
    expect(rawProfile.headline).toBe("Full-Stack Software Engineer");
  });

  it("location is Tartus, Syria (supplied fact)", () => {
    expect(rawProfile.location).toBe("Tartus, Syria");
  });

  it("handle is ahmad.hossamo (supplied fact)", () => {
    expect(rawProfile.handle).toBe("ahmad.hossamo");
  });

  it("summaryProse is the full-stack CV summary (spec 0004)", () => {
    expect(rawProfile.summaryProse).toBe(
      "Full-Stack Software Engineer and ICT Engineering graduate (2025) who takes features from requirements through architecture, API design, data modeling, and UI. Builds web and mobile applications with React, Next.js, React Native, TypeScript, Node.js, and PostgreSQL, including authentication and role-based access, background workflows, webhook-based integrations, and AI-assisted features built on third-party model APIs.",
    );
  });

  it("timeline intro follows the full-stack positioning (spec 0004)", () => {
    expect(rawTimelineIntro).toBe(
      "Full-stack engineering timeline across web and mobile applications, API and data modeling, background workflows, and technical instruction, linked directly to shipped systems.",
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
