# 0004. Positioning, Headline and Skills

**Date**: 2026-12-28

Feature 15 from `docs/scope/scope-upgrades.md`. Moves the site's identity from AI-first to Full-Stack Software Engineer with AI integration as an extra strength, rebuilds the profile copy from the new CV, adds a `/skills` route, and makes `/experience` reachable from the home page.

## Summary

The site's default positioning is Full-Stack Software Engineer now; the AI variant arrives with the feature 18 switch. The profile headline, summary, timeline intro, experience titles and education wording come from the new CV. Skills move to their own `/skills` route as collapsible groups: shared groups (Languages, Frameworks, Data, DevOps & Tools) and an AI group that only the AI variant shows. Every misleading AI-first line in the docs, README, site copy and metadata is rewritten. The home page gains a visible link to `/experience`, which today has no entry point.

## Requirements

**User stories**:

1. As a senior engineering lead hiring for a full-stack role, I want the first screen to say Full-Stack Software Engineer, so that the site matches the CV I am reading.
2. As a senior engineering lead, I want a plain, grouped skills list, so that I can scan the stack in seconds without bars or self-ratings.
3. As a visitor on the home page, I want a direct path to the full experience timeline, so that I do not have to type the URL.

**Acceptance criteria**:

- **AC-1**: `profile.headline` is "Full-Stack Software Engineer" and `profile.summaryProse` is the CV's full-stack summary: "Full-Stack Software Engineer and ICT Engineering graduate (2025) who takes features from requirements through architecture, API design, data modeling, and UI. Builds web and mobile applications with React, Next.js, React Native, TypeScript, Node.js, and PostgreSQL, including authentication and role-based access, background workflows, webhook-based integrations, and AI-assisted features built on third-party model APIs." `timelineIntro` is rewritten to the same positioning. No page claims 3+ years of AI experience or an ML engineer identity.
- **AC-2**: Experience entries and education match the new full-stack CV: role titles "Full-Stack Developer" (Freelance Team, 2024 – Present), "Co-Founder & Technical Team Member" (HIGHFIVE, November 2025 – October 2026), "Technology Instructor (ICDL)" (Syrian Computer Society, June 2026 – September 2026), and education "Bachelor's Degree in ICT Engineering" at "University of Tartus" (2025). Summaries are rewritten from the CV bullets. Periods are unchanged.
- **AC-3**: A new `skills` data file (`src/data/skills.ts`, Zod validated) lists the CV's skills as ordered groups with a stable id, a label and items: shared groups `languages` (Languages), `frameworks` (Frameworks), `data` (Data), `devops` (DevOps & Tools), and one AI-only group `ai` (AI). Docker is listed as "Docker (basic)". Each group carries a `variants` list; `ai` is only in `["ai"]`, the shared groups are in `["full-stack", "ai"]`. MongoDB and GitLab are present. Every item traces to a CV. No item has a score, bar or percentage.
- **AC-4**: `/skills` renders the groups as collapsible `<details>` sections (open by default, native keyboard accessible, no new package), in data order, with the items as plain text or badges. The page reads the default positioning (`full-stack`) and shows the groups whose `variants` include it, so the AI group is hidden on the default route. The screen takes the group list as data; feature 18 passes the switched variant.
- **AC-5**: The home rail links to `/skills` and `/experience` as ordinary internal links (the existing resume link stays). `/skills` and `/experience` are reachable from the home page in the rail's "On this page" list and the mobile drawer, and the skills strip on `/skills` has no sideways scroll at 375px.
- **AC-6**: Metadata and docs follow: `layout.tsx` description names the full-stack positioning; `/skills` has its own title and description; `README.md` lists the 3 projects (Hamsah, MeawTube, AI-Powered Job Board); the misleading AI-first lines in `docs/project-doc.md`, `docs/scope/scope.md`, `docs/scope/scope-upgrades.md` (feature 15 and the Full-Stack default note in feature 18) are rewritten. Tests that assert the old wording are updated.

## Decision

**Chosen option**: edit the existing data layer in place — `profile.ts`, `experience.ts`, and a new `skills.ts` with variant-scoped groups — and add one `/skills` route that renders collapsible `<details>` groups for the default positioning (basis: `docs/specs/0001-portfolio-core/0002-overview-and-timeline.md`, one record feeds the home and timeline readings; `docs/scope/scope-upgrades.md` feature 15, full-stack default and plain grouped skills, and feature 18, variants may reorder, hide or relabel only backed claims).

Inline rationale: the profile, experience and skills are one set of facts; editing them in place keeps home, timeline and `/skills` agreeing with the CV by construction, and the `variants` list on each skill group is the one place feature 18's switch will read. Runner up was a separate `positioning.ts` that held per-variant headline and subline copies. It lost because it duplicates the profile text before feature 18 exists; the variant config comes with feature 18. Runner up two was a skills accordion built from Radix Accordion. It lost because no Radix Accordion primitive is installed, and native `<details>` gives the same collapsible behaviour with no package and native keyboard support.

## Feature design

**Data model sketch**:

- `src/data/skills.ts`: `rawSkillGroups: RawSkillGroup[]`, each `{ id, label, variants, items }`. Groups in display order: `languages`, `frameworks`, `data`, `devops`, `ai`. Items taken from the full-stack CV's TECHNICAL SKILLS section, with the AI items taken from the AI CV's AI group so the AI variant has content:
  - Languages: TypeScript, JavaScript, HTML, CSS
  - Frameworks: React, Next.js, React Native, Expo, TailwindCSS, shadcn/ui, TanStack Query, Redux, Zustand, React Hook Form, Node.js, Hono, Express, tRPC, REST APIs, Next.js Server Actions, Webhooks, Zod
  - Data: PostgreSQL, MongoDB, Drizzle ORM, Prisma, database schema design and migrations
  - DevOps & Tools: Git, GitHub, GitHub Actions, GitLab, Docker (basic), CI/CD, Vercel, pnpm, Turborepo, Vitest, Jest, Playwright
  - AI (AI variant only): Google GenAI (Gemini), LLM-based features via third-party APIs, background AI workflows (Inngest, Upstash Workflow), Prompt Engineering, Structured Output Validation (Zod)
- `src/data/schema.ts`: `skillGroupSchema` (non-empty string fields, `items` array min 1, `variants` array of the two positioning ids, min 1) plus raw/validated variants. `resumePositioningSchema` already exists and is reused.
- `src/data/index.ts`: exports `skillGroups: SkillGroup[]` (validated), a cross-entry check for unique group ids, and `skillsForPositioning(positioning)` returning the groups whose `variants` include the positioning. `defaultResumePositioning` stays `"ai"` for the resume map (feature 17 spec) and the new `defaultProfilePositioning = "full-stack"` is the positioning for profile copy and skills. The two defaults differ until feature 18 unifies them; the scope says Full-Stack is the default now.
- `src/data/profile.ts`: headline, summaryProse and timeline intro rewritten per AC-1. No new fields.
- `src/data/experience.ts`: role, organization, summaries and highlights rewritten from the full-stack CV per AC-2. Periods unchanged; ids unchanged (tests and anchors key on them).
- `src/types/index.ts`: `SkillGroup` (`id`, `label`, `variants`, `items`), `SkillsData` (`groups`, `positioning`).

**State transitions**: none for the default route; the `<details>` open state is native browser state per group, opened by default. No URL or storage state.

**API surface**:

| Surface   | Reads                                                        | Interactive leaves        |
| --------- | ------------------------------------------------------------ | ------------------------- |
| `/skills` | `skillsForPositioning(defaultProfilePositioning)`, `profile` | none (native `<details>`) |

**Value sourcing**:

| Action                                     | Value produced or shown                            | Source                                                           |
| ------------------------------------------ | -------------------------------------------------- | ---------------------------------------------------------------- |
| Render headline, summary                   | profile copy                                       | `profile` fields                                                 |
| Render skills groups                       | label and items per group, filtered by positioning | `skillsForPositioning(positioning)` over validated `skillGroups` |
| Decide which groups show for a positioning | `variants` list per group                          | `skills.ts`                                                      |
| Render the home rail links                 | `/skills`, `/experience` hrefs                     | fixed internal links                                             |

**Key invariants**:

1. Every skill item traces to the CV; no score, percentage or bar exists.
2. Group order is display order; `items` are not sorted at render time.
3. Home, timeline and `/skills` read the same profile and skills data, so the three cannot disagree with the CV.
4. The AI group never renders on the default (full-stack) route.

**Security model**: public read-only pages, no forms, no tracking. Unchanged.

**Configuration required**: none.

**Critical test scenarios**:

- Happy path: `/` shows headline "Full-Stack Software Engineer", the new summary, and rail links to `/skills` and `/experience`; `/skills` shows the 4 shared groups and no AI group; `/experience` shows the CV titles and education, verifies **AC-1**, **AC-2**, **AC-4**, **AC-5**.
- Variant case: `skillsForPositioning("ai")` includes the `ai` group and the 4 shared groups; `skillsForPositioning("full-stack")` excludes it; unknown id throws or falls back to the groups with no variant match, verifies **AC-3**, **AC-4**.
- No-scores review: scan every skills render for digits with `%`, bar or score markup; none appears, verifies **AC-3**.
- Docs case: grep the repo for the old AI-first title strings; none remains outside the Slice 1 history files, verifies **AC-6**.
- Small screen case: `/skills` at 375px has no sideways scroll, verifies **AC-5**.

## Build plan

1. Rewrite `src/data/profile.ts` and `src/data/experience.ts` from the full-stack CV, satisfies **AC-1**, **AC-2**.
2. Add `src/data/skills.ts`, `skillGroupSchema` in `src/data/schema.ts`, and the exports in `src/data/index.ts`, satisfies **AC-3**.
3. Add `src/types/index.ts` skill types and the `SkillsScreen` component with `<details>` groups and the `/skills` route with metadata, satisfies **AC-4**.
4. Add the home rail/drawer links to `/skills` and `/experience` and expose them in the mobile drawer, satisfies **AC-5**.
5. Update README, docs and the affected tests; run the no-scores and docs grep reviews, satisfies **AC-6**.

## Build notes (2026-12-28)

- `defaultProfilePositioning = "full-stack"` in `src/data/index.ts` drives profile copy and `/skills`. `defaultResumePositioning` stays `"ai"` per spec 0003; feature 18 unifies the two defaults when it adds the switch.
- `skillsForPositioning` filters the validated `skillGroups` by each group's `variants` list. `/skills` renders the four shared groups and no AI group; a `skills-screen.test.tsx` case renders the AI state to prove the AI group appears there.
- `/skills` uses native `<details open>` inside `AppShell`; verified in a headless browser that the groups start open, collapse and reopen on click, and the page has 0px sideways scroll at 375px.
- Home rail now lists "Full Experience Timeline" (`/experience`) and "Technical Skills" (`/skills`); the mobile drawer reuses the same `pageLinks`, so both links exist under 375px too.
- Old AI-first wording removed from `src/data/profile.ts`, `src/data/experience.ts`, `src/data/resume.ts` labels, `src/app/layout.tsx` metadata, README and the Slice 1 docs lines that conflicted with feature 15. Historical specs (0001/0002/0003) keep their original wording as records; the scope files and project-doc carry the current positioning.
- `next build` passes with `/skills` added; `tsc --noEmit`, `bun run lint` clean; all 41 test files pass.
- Headings: `/skills` page title is "Technical Skills". Experience page role/education verified from the CV: Full-Stack Developer (Freelance Team), Co-Founder & Technical Team Member (HIGHFIVE), Technology Instructor (ICDL) (Syrian Computer Society), Bachelor's Degree in ICT Engineering, University of Tartus.

## Consequences

**Positive**:

1. Site, CV and docs say the same thing, with one record feeding home, timeline and skills.
2. The `variants` list on skill groups is the only place feature 18 needs to read for skills.

**Negative / tradeoffs**:

1. Unit tests that pin the old AI-first wording must change in the same diff.
2. The resume default stays AI until feature 18 unifies the defaults; the home copy is Full-Stack now. A visitor on `/resume` sees the AI PDF until feature 18; this is the order the scope set.

**Neutral**:

1. Adding a skill is one line in `skills.ts`; adding a variant rule is one id in a group's `variants` list.

## Follow-up

- [ ] Feature 18 wires the variant switch to `skillsForPositioning` and the `/resume` default.
