# Tech Stack Specification

This document locks the approved technologies and dependency boundaries. Do not install unapproved packages without explicit permission.

## Core Framework & Language

- **Framework:** Next.js 15@latest (App Router) configured for **Static Site Generation (SSG)** (`output: 'export'` or 100% static route segments via `generateStaticParams`).
- **Language:** TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`). Zero `any` types or `@ts-ignore` directives.
- **Runtime Requirement:** Node.js (build-time only). Production deployment requires **zero runtime server state, zero database connections, and zero environment variables** to render any route.
  **Package Manager**: bun
  **Deployment target:** Vercel, production branch `main` (recorded in the Slice 2 deployment feature; see `docs/scope/scope-upgrades.md`)

## Content & Schema Validation

- **Case Study Authoring:** Local TypeScript modules (`src/data/*.ts`) typed by the Zod schemas below; prose sections are typed data, not MDX. The MDX packages installed in phase 1 (`next-mdx-remote`, `gray-matter`) stay unused until a separate decision removes them. Slice 2 adds two more validated local data files on the same pattern: optional `design` entries in case studies (feature 11) and `writing` posts (feature 12).
- **Build-Time Validation:** `zod` — Every project, experience entry, and artifact link is parsed through a strict Zod schema at build time. Invalid URLs, missing trade-offs, or broken schemas must throw a build error immediately.
- **Syntax Highlighting:** `shiki` (server/build-time rendering only—zero client-side JS bundle overhead for code blocks).

## Styling & UI Primitives

- **CSS Engine:** Tailwind CSS v4 (or v3 with CSS variable mapping from `design-system.md`).
- **Component Primitives:** `shadcn/ui` (Radix UI primitives + `class-variance-authority` + `clsx` + `tailwind-merge`).
- **Icons:** `lucide-react` (strictly for functional UI affordances: copy, check, external link, terminal, arrow).
- **Fonts:** `next/font/google` loading `Inter` (`--font-sans`) and `JetBrains Mono` (`--font-mono`).

## Explicitly Banned Dependencies

- **No ORMs / Databases:** No Prisma, Drizzle, Mongoose, PostgreSQL, or Redis clients in this repository.
- **No AI SDKs:** No `@google/genai`, `@anthropic-ai/sdk`, or `ai` SDKs—AI architectures are documented statically, never executed at runtime.
- **No Heavy Animation Libraries:** No `framer-motion` or `three.js`—use native CSS transitions only.
- **No Client Data-Fetching Libraries:** No `TanStack Query`, `SWR`, or `axios`—all data is resolved synchronously at build time.
