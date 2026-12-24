import type { RawProfile, RawEducation } from "./schema";

export const rawProfile: RawProfile = {
  fullName: "Ahmad Hossamo",
  handle: "ahmad.hossamo",
  headline: "AI-Enabled Software Engineer · Full-Stack & AI Integrations",
  location: "Tartus, Syria",
  summaryProse:
    "Building asynchronous LLM pipelines, durable background queues, and type-safe backend systems.",
  email: "ahmadhossamo789@gmail.com",
  github: {
    url: "https://github.com/ahmadmh404",
    state: "available",
  },
  linkedin: {
    url: "https://www.linkedin.com/in/ahmad-mustafa-houssamo",
    state: "available",
  },
};

export const rawTimelineIntro =
  "Production engineering timeline across applied AI pipelines, multi-tenant SaaS architecture, and technical instruction, linked directly to shipped systems.";

export const rawEducation: RawEducation = {
  degree: "Bachelor in ICTE (IT)",
  institution: "Tartus University",
  graduationYear: "2025",
};
