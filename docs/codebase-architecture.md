# Codebase Architecture & Layering Rules

The codebase follows a strict **three-layer unidirectional architecture**: `Content/Data Layer -> Application Routing Layer -> UI Presentation Layer`.

## Layer Boundaries

### 1. Content & Domain Validation Layer

- **Responsibility:** Holds all raw case studies, structured experience/education records, profile metadata, and the Zod validation schemas that parse them, as local TypeScript modules (prose is typed data, not MDX).
- **Behavioral Rules:**
  - Must be 100% pure TypeScript with zero imports from `react`, `next/navigation`, or UI components.
  - Exposes deterministic synchronous/build-time functions (`getAllProjects()`, `getProjectBySlug(slug)`, `getEngineerProfile()`).
  - Enforces the **Artifact-First Rule**: computes each project's `artifactStatus` (`'live' | 'repo_only' | 'link_pending'`) automatically from the presence of valid `liveDemoUrl` and `repoUrl` fields.

### 2. Application Routing Layer (Next.js App Router)

- **Responsibility:** Maps static routes (`/`, `/systems/[slug]`, `/experience`, `/resume`, `not-found`, plus `/writing` once the Slice 2 writing page exists, and build-time `sitemap`/`robots` in feature 13) to validated data contracts and generates static HTML + metadata (`generateMetadata`, `generateStaticParams`).
- **Behavioral Rules:**
  - Every dynamic route (`/systems/[slug]`) must pre-render all known slugs via `generateStaticParams` with `dynamicParams = false` so unknown slugs hit the static 404 boundary cleanly.
  - Passes only serializable `View DTO` props down to page components—never raw file paths or unvalidated frontmatter.

### 3. UI Presentation Layer

- **Responsibility:** Renders semantic HTML, typography, bounded system diagrams, and isolated interactive leaf components.
- **Behavioral Rules:**
  - **Server Components by default:** Page shells, prose, experience timelines, and syntax-highlighted code blocks render as React Server Components with zero client JavaScript.
  - **Isolated Client Leaves (`'use client'`):** Only interactive controls (`CopyEmailButton`, `SystemFlowInspector`, `MobileNavSheet`, `CaseStudyTabs`) use client state.
  - **Mobile Containment Guarantee:** Every diagram and `<pre>` code block must wrap in a bounded `overflow-x-auto` container so a `375px` viewport never triggers horizontal page scroll.

## Dependency Direction Test

- If a content validation file imports anything from the UI layer, **the layering is broken**.
- If a UI component reads directly from the filesystem (`fs`) instead of receiving typed DTO props, **the layering is broken**.
- If adding a new case study requires editing more than adding one data entry, **the architecture is over-coupled**.
