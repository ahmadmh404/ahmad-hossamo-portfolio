import type { RawSkillGroups } from "./schema";

/**
 * Skills from the CVs (spec 0004). Shared groups apply to every positioning;
 * the AI group carries `variants: ["ai"]` so the default full-stack route and
 * the full-stack variant never show it (feature 18 passes the switched id).
 */
export const rawSkillGroups: RawSkillGroups = [
  {
    id: "languages",
    label: "Languages",
    variants: ["full-stack", "ai"],
    items: ["TypeScript", "JavaScript", "HTML", "CSS"],
  },
  {
    id: "frameworks",
    label: "Frameworks",
    variants: ["full-stack", "ai"],
    items: [
      "React",
      "Next.js",
      "React Native",
      "Expo",
      "TailwindCSS",
      "shadcn/ui",
      "TanStack Query",
      "Redux",
      "Zustand",
      "React Hook Form",
      "Node.js",
      "Hono",
      "Express",
      "tRPC",
      "REST APIs",
      "Next.js Server Actions",
      "Webhooks",
      "Zod",
    ],
  },
  {
    id: "data",
    label: "Data",
    variants: ["full-stack", "ai"],
    items: [
      "PostgreSQL",
      "MongoDB",
      "Drizzle ORM",
      "Prisma",
      "Database schema design and migrations",
    ],
  },
  {
    id: "devops",
    label: "DevOps & Tools",
    variants: ["full-stack", "ai"],
    items: [
      "Git",
      "GitHub",
      "GitHub Actions",
      "GitLab",
      "Docker (basic)",
      "CI/CD",
      "Vercel",
      "pnpm",
      "Turborepo",
      "Vitest",
      "Jest",
      "Playwright",
    ],
  },
  {
    id: "ai",
    label: "AI",
    variants: ["ai"],
    items: [
      "Google GenAI (Gemini)",
      "LLM-based features via third-party APIs",
      "Background AI workflows (Inngest, Upstash Workflow)",
      "Prompt Engineering",
      "Structured Output Validation (Zod)",
    ],
  },
];
