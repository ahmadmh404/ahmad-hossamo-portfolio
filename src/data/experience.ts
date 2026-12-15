import type { RawExperienceEntry } from "./schema";

export const rawExperienceEntries: RawExperienceEntry[] = [
  {
    id: "freelance-fullstack",
    role: "Frontend & Full-Stack Developer",
    organization: "Self-Employed",
    period: "September 2024 - Present",
    kindLabel: "Freelance",
    summary:
      "Worked on freelance and collaborative web development projects, building and maintaining production-ready applications.",
    architecturalHighlights: [
      "Built web applications using React, Next.js, and TypeScript",
      "Developed responsive interfaces and reusable component-based UI systems",
      "Integrated frontend applications with REST APIs and backend services",
      "Implemented authentication, authorization, data management, and application workflows",
      "Collaborated on technical requirements and translated them into functional software solutions",
      "Worked with PostgreSQL, MongoDB, Prisma, Drizzle ORM, Node.js, and related technologies",
      "Applied performance optimization, caching, testing, and deployment practices",
    ],
    verifiedArtifactSlugs: ["meawtube", "ai-powered-job-board"],
  },
  {
    id: "highfive-cofounder",
    role: "Co-Founder & Technical Leader",
    organization: "Highfive Technical Solutions",
    period: "November 2025 - October 2026",
    kindLabel: "Startup",
    summary:
      "Co-founded a technical team focused on building software products, providing mentoring, and developing AI integrations. Contributed across product discussions, experience design, frontend development, and technical decision-making.",
    architecturalHighlights: [
      "Participated in product and feature definition by analyzing problems, clarifying scope, and considering user value alongside technical constraints",
      "Translated feature requirements into user flows, experience concepts, prototypes, and frontend interfaces",
      "Explored and presented alternative solutions, explaining their rationale and trade-offs to support collaborative product decisions",
      "Contributed to the design and development of an educator course-building experience, restructuring a lengthy form into a section-based workspace with clearer navigation, completion indicators, and contextual guidance",
      "Considered interaction states, save feedback, unsaved changes, and connection-failure recovery as part of the overall user experience",
      "Worked with team members and clients to deliver software products and practical technical solutions",
    ],
    verifiedArtifactSlugs: [],
  },
  {
    id: "scs-icdl-instructor",
    role: "ICDL Course Instructor",
    organization: "Syrian Computer Society (SCS)",
    period: "June 2026 - September 2026",
    kindLabel: "Education",
    summary:
      "Delivered the ICDL curriculum to university students and adult learners, combining structured instruction with practical exercises.",
    architecturalHighlights: [
      "Independently delivered course modules and adapted explanations and exercises to learners' needs",
      "Guided learners through practical tasks and helped them troubleshoot technical issues",
      "Explained technical concepts and software applications in an accessible, structured way",
      "Supported learners with questions related to software development, technology, and AI",
    ],
    verifiedArtifactSlugs: [],
  },
];
