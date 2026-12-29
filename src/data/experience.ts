import type { RawExperienceEntry } from "./schema";

/**
 * Experience facts from the full-stack CV. Ids and periods are unchanged so
 * anchors and tests keep working; role, organization, summaries and highlights
 * follow the CV wording.
 */
export const rawExperienceEntries: RawExperienceEntry[] = [
  {
    id: "freelance-fullstack",
    role: "Full-Stack Developer",
    organization: "Freelance Team",
    period: "September 2024 - Present",
    kindLabel: "Freelance",
    summary:
      "Build web applications with React, Next.js, and TypeScript in collaborative Git-based workflows, implementing REST APIs, backend logic, and data-loading strategies.",
    architecturalHighlights: [
      "Build web applications with React, Next.js, and TypeScript in collaborative environments with Git-based workflows",
      "Implement REST API integrations, backend logic, authentication, authorization, caching, and data-loading strategies",
      "Work with PostgreSQL, MongoDB, Prisma, Drizzle ORM, Node.js, Express, and Server Actions",
      "Apply SSR/SSG, route-level data loading, cache invalidation, and prefetching to improve performance",
      "Use CI/CD and Vercel; write tests with Vitest and Playwright",
    ],
    verifiedArtifactSlugs: ["meawtube", "ai-powered-job-board"],
  },
  {
    id: "highfive-cofounder",
    role: "Co-Founder & Technical Team Member",
    organization: "HIGHFIVE",
    period: "November 2025 - October 2026",
    kindLabel: "Startup",
    summary:
      "Co-founded a seven-person technical team building software products, AI integrations, and mentoring programs; took full development responsibility for one project and contributed to another.",
    architecturalHighlights: [
      "Contributed across frontend development, product design, and technical decisions as part of a seven-person technical team",
      "Took part in about 15 projects and mentoring engagements, including paid client work, working directly with teammates and clients",
      "Took full development responsibility for one project and contributed to another",
      "Took over a partially finished Flutter application after its developer left, learned the framework, and completed the remaining development",
    ],
    verifiedArtifactSlugs: [],
  },
  {
    id: "scs-icdl-instructor",
    role: "Technology Instructor (ICDL)",
    organization: "Syrian Computer Society (SCS)",
    period: "June 2026 - September 2026",
    kindLabel: "Education",
    summary:
      "Independently deliver the full ICDL curriculum to university students and adults, designing exercises and mentoring learners on practical software and AI questions.",
    architecturalHighlights: [
      "Independently deliver the full ICDL curriculum to university students and adults",
      "Design exercises and adapt explanations to learners' needs",
      "Troubleshoot learners' technical problems and mentor them on practical software and AI questions",
    ],
    verifiedArtifactSlugs: [],
  },
];
