# AGENTS.md

## Stack

Next.js 15 (App Router, Static Site Generation), TypeScript, Tailwind CSS v4, shadcn/ui, deployed on Vercel.
Zero database; all content is local type-safe files.

## How we work

- Phase specs live in `docs/specs/`; build strictly to the active phase.
- Run `bunx tsc --noEmit`, `bun run lint`, and `bun run build` before finishing any phase.
- Zero `any` types; strict TypeScript with `noUncheckedIndexedAccess`.
- Approved packages only: zod, next-mdx-remote, gray-matter, shiki, lucide-react, shadcn/ui primitives.
- No databases, ORMs, AI SDKs, framer-motion, or client data-fetching libraries.

## Commands

- `bun run dev` — start dev server
- `bun run build` — production static export build
- `bun run start` — start production server
- `bun run lint` — run ESLint
- `bunx tsc --noEmit` — TypeScript type check

## Layout

- `src/app/` — App Router routes
- `src/components/ui/` — shadcn/ui primitives
- `src/lib/` — shared utilities
- `docs/specs/` — phase specifications
