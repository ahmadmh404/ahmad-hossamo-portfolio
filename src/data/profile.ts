import type { RawProfile, RawEducation } from "./schema";

/**
 * Profile facts from the full-stack CV (public/Full_Stack_Engineer_Resume.pdf).
 * Default positioning is Full-Stack Software Engineer; the AI variant arrives
 * with feature 18.
 */
export const rawProfile: RawProfile = {
  fullName: "Ahmad Hossamo",
  handle: "ahmad.hossamo",
  headline: "Full-Stack Software Engineer",
  location: "Tartus, Syria",
  summaryProse:
    "Full-Stack Software Engineer and ICT Engineering graduate (2025) who takes features from requirements through architecture, API design, data modeling, and UI. Builds web and mobile applications with React, Next.js, React Native, TypeScript, Node.js, and PostgreSQL, including authentication and role-based access, background workflows, webhook-based integrations, and AI-assisted features built on third-party model APIs.",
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
  "Full-stack engineering timeline across web and mobile applications, API and data modeling, background workflows, and technical instruction, linked directly to shipped systems.";

export const rawEducation: RawEducation = {
  degree: "Bachelor's Degree in ICT Engineering",
  institution: "University of Tartus",
  graduationYear: "2025",
};
