import type { RawProfileVariants } from "./schema";

/**
 * Portfolio variants (spec 0005). One entry per positioning id; each can
 * reorder or relabel only facts already validated elsewhere: the headline and
 * subline text is the only new copy, and every order array must be a full
 * permutation of the real list, enforced at build time in src/data/index.ts.
 */
export const rawProfileVariants: RawProfileVariants = {
  "full-stack": {
    label: "Full-Stack",
    headline: "Full-Stack Software Engineer",
    subline:
      "Full-Stack Software Engineer covering requirements, architecture, API design and UI, with AI-assisted features on third-party model APIs.",
    projectSlugs: ["meawtube", "ai-powered-job-board"],
    skillGroupIds: ["languages", "frameworks", "data", "devops", "ai"],
    experienceIds: [
      "freelance-fullstack",
      "highfive-cofounder",
      "scs-icdl-instructor",
    ],
  },
  ai: {
    label: "AI",
    headline: "AI-Enabled Software Engineer",
    subline:
      "AI-Enabled Software Engineer building React, Next.js and PostgreSQL apps with AI-assisted features, background workflows and webhook integrations.",
    projectSlugs: ["ai-powered-job-board", "meawtube"],
    skillGroupIds: ["ai", "languages", "frameworks", "data", "devops"],
    experienceIds: [
      "freelance-fullstack",
      "highfive-cofounder",
      "scs-icdl-instructor",
    ],
  },
};
