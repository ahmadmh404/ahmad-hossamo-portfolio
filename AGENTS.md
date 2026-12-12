<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Stack

- Framework: Next.js with App Router, configured for static site generation (`output: "export"`).
- Language: TypeScript strict, `noUncheckedIndexedAccess: true`, zero `any` types.
- Runtime: Node.js build time only, zero runtime server state, zero database connections, zero environment variables to render any route.
- Validation: every data entry parsed through a strict Zod schema at build time.
- Styling: Tailwind CSS v4, shadcn/ui primitives, lucide-react icons, `next/font/google` Inter and JetBrains Mono.
- Banned: no ORMs or databases, no AI SDKs, no heavy animation libraries, no client data fetching libraries.

Source: docs/tech-stack.md

## Build approach

Tracer Bullet (vertical slices; each feature built end to end through every layer, working)
