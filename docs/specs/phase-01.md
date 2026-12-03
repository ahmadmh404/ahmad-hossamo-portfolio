# Phase 1 Spec: Next.js Scaffold, Approved Packages & Shadcn/UI Foundation

## Objective

Initialize a clean, strict-TypeScript Next.js App Router repository with Tailwind CSS, the exact design system tokens, required build-time packages, and the required Shadcn/UI primitives—establishing a verified, zero-warning build foundation before writing content schemas or pages.

## Prerequisites & Inputs

- Read `CLAUDE.md`, `docs/tech-stack.md`, and `docs/design-system.md`.
- Do not invent folder structures for content yet and do not build project pages or Zod schemas in this phase; keep Phase 1 strictly scoped to environment, package, token, and UI primitive readiness.

## Required Behavior

### 1. Next.js & TypeScript Initialization

- Initialize a Next.js (App Router) project using TypeScript and Tailwind CSS.
- Enforce strict compiler settings in `tsconfig.json`:
  - `"strict": true`
  - `"noUncheckedIndexedAccess": true`
- Configure Next.js for static site generation readiness (`images: { unoptimized: true }` if exporting statically, or standard static App Router defaults with zero server runtime dependencies).

### 2. Package Installation (Strict Allowlist)

- Install only the approved packages needed for content validation, MDX compilation, syntax highlighting, and functional icons:
  - `zod` (build-time schema validation)
  - `next-mdx-remote` and `gray-matter` (or `@next/mdx`—choose one clean build-time MDX parser and frontmatter extractor)
  - `shiki` (build-time syntax highlighting with zero client JS)
  - `lucide-react` (functional UI icons)
- Verify that `package.json` contains **zero** banned packages (no databases/ORMs, no AI SDKs, no `framer-motion`, no client data-fetching libraries).

### 3. Design System Tokens & Typography Setup

- Configure `next/font/google` in the root layout to load:
  - `Inter` mapped to `--font-sans`
  - `JetBrains Mono` mapped to `--font-mono`
- Map the exact Light Mode (`:root`) and Dark Mode (`.dark`) hex color tokens from `docs/design-system.md` into the global CSS file (`--background`, `--foreground`, `--card`, `--card-foreground`, `--primary`, `--primary-foreground`, `--secondary`, `--secondary-foreground`, `--muted`, `--muted-foreground`, `--accent`, `--accent-foreground`, `--border`).
- Set crisp default base styles: `bg-background text-foreground antialiased`, hairline `1px` borders, and zero decorative gradients or shadows.

### 4. Shadcn/UI Primitive Installation

- Initialize `shadcn/ui` configured to consume the CSS variables defined in Step 3.
- Install strictly the 7 primitives specified in `docs/design-system.md`:
  - `card`
  - `badge`
  - `button`
  - `tooltip`
  - `tabs`
  - `separator`
  - `sheet`

### 5. Minimal Smoke-Test Landing Shell

- Replace the default Next.js starter template on `/` with a minimal, clean smoke-test shell (`max-w-3xl mx-auto`) rendering:
  - Engineer name (`Ahmad Hossamo`) and headline in `Inter`
  - A monospace `JetBrains Mono` status badge (`Scaffold Ready`) using Shadcn `Badge` and `Card`
- Remove all unused Next.js starter SVGs, boilerplate CSS, and template links.

## Automated Agent Checks (Run Before Stopping)

1. **Dependency Audit:** Inspect `package.json` to confirm `zod`, MDX parser, `shiki`, `lucide-react`, and all 7 Shadcn primitives are installed, and zero banned libraries exist.
2. **Type Check:** Run `npx tsc --noEmit` -> exits with `0` errors.
3. **Lint Check:** Run `npm run lint` -> exits with `0` warnings or errors.
4. **Production Build:** Run `npm run build` -> compiles cleanly as a static route with zero errors.

## Hand-Run Acceptance Check (User Verification)

1. **Clean Dev & Prod Render:** Start the app (`npm run dev` or `npm run start`) and open `http://localhost:3000`.
2. **Typography & Token Check:** Inspect the page in browser DevTools to confirm `Inter` and `JetBrains Mono` load cleanly, the `#FAFAFA` off-white background and `1px` `#E4E4E7` card border render accurately, and zero default Next.js boilerplate remains.
