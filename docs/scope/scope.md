# Scope: Ahmad Hossamo Portfolio

A visitor lands on an engineering-focused portfolio, scans a concise summary of full-stack software engineering experience with AI integration as an extra strength (see `docs/scope/scope-upgrades.md` feature 15), and inspects deep-dive architectural case studies. Serves senior engineering leads and technical founders evaluating candidates for full-stack or AI-enabled product engineering roles.

**Build approach:** Tracer Bullet (vertical slices; each feature built end to end through every layer, working)
**Workflow:** Alpha (after `/develop`, `/check verify` on the real app; project default level of rigor)

_These are recommendations to keep your build orderly, not requirements. Skip anything that does not fit: if you already know how to build a feature, use `/develop` and skip `/architect`. You decide when a feature is done._

## At a glance

| #   | Feature                               | Phase      | Status   |
| --- | ------------------------------------- | ---------- | -------- |
| 1   | Stack & architecture                  | Foundation | existing |
| 2   | Design system & UI foundation         | Foundation | existing |
| 3   | Content data layer                    | Foundation | done     |
| 4   | Overview & Experience Timeline        | Slice 1    | done     |
| 5   | Case study pages                      | Slice 1    | done     |
| 6   | Artifact Links & Inspectable Diagrams | Slice 1    | done     |
| 7   | Frictionless Contact Actions          | Slice 1    | done     |
| 8   | Downloadable/Viewable Resume          | Slice 1    | done     |

## Foundations

### 1. Stack & architecture · existing

Phase 1 scaffold complete: Next.js App Router SSG, TypeScript strict, Tailwind CSS, shadcn/ui primitives, clean smoke-test shell. code in `./`

### 2. Design system & UI foundation · existing

Tokens and typography (Inter, JetBrains Mono) mapped to CSS variables, hairline borders, zero decorative gradients, 7 shadcn primitives installed. code in `./`

## Slice 1: Portfolio Core

### 3. Content data layer · done

Typed local data layer (MDX or TypeScript modules) for case studies, experience entries, and artifact links, validated against a strict schema at build time so missing architecture summaries or invalid links fail the build.
**Done when:** every content entry is statically typed, schema-validated at build time, and decoupled from UI presentation components.
spec [0001](../specs/0001-portfolio-core/0001-content-data-layer.md) · part of [Portfolio Core umbrella](../specs/0001-portfolio-core/index.md)

- [x] Design it (spec): /architect content data layer
- [x] Build it: /develop content data layer
  - [x] Types moved with two amendments, plus Zod schemas with link rule and firm minimums (AC-1, AC-3, AC-4, AC-5)
  - [x] Seed entries from supplied facts only (AC-6)
  - [x] Cross entry checks, slug derivation, and resume facts gate (AC-2, AC-7)
  - [x] Deliberate breakage proof that the build fails with entry named (AC-1, AC-2, AC-4)
- [x] Verify it: /check verify content data layer

### 4. Overview & Experience Timeline · done

Concise summary of production work (Full-Stack Developer, Co-Founder & Technical Team Member at HIGHFIVE, ICDL Course Instructor) and education (Bachelor's Degree in ICT Engineering, University of Tartus).
**Done when:** a scannable timeline renders with role, employer, dates, and focus areas, all grounded in real experience.
spec [0002](../specs/0001-portfolio-core/0002-overview-and-timeline.md) · part of [Portfolio Core umbrella](../specs/0001-portfolio-core/index.md)

- [x] Design it (spec): /architect overview & experience timeline
- [x] Build it: /develop overview & experience timeline
  - [x] Home hero with profile links and copy email button (AC-1)
  - [x] Project index cards inside the systems anchor section (AC-2)
  - [x] Compact experience list and education line on home (AC-3)
  - [x] Experience page with full highlights and verified artifact chips (AC-4)
  - [x] No invented scores review plus screenshot comparison (AC-5, AC-6)
- [x] Verify it: /check verify overview & experience timeline

### 5. Case study pages · done

Structured deep dives for MeawTube and AI-Powered Job Board (ClineWatch and Multi-Tenant SaaS Boilerplate dropped 2026-12-24; Hamsah joins in Slice 2 feature 16), highlighting architecture, async pipelines, caching/rate-limiting, and trade-offs.
**Done when:** each case study shows system trade-offs, clean architecture diagrams or flow breakdowns, and links directly to live demos or source repositories.
spec [0003](../specs/0001-portfolio-core/0003-case-study-pages.md) · part of [Portfolio Core umbrella](../specs/0001-portfolio-core/index.md)

- [x] Design it (spec): /architect case study pages
- [x] Build it: /develop case study pages
  - [x] Dynamic route from slugs plus unknown slug fallback (AC-1)
  - [x] Page header plus tabbed area with tradeoffs and Shiki highlighted snippet (AC-2, AC-3)
  - [x] Ordered prose sections (AC-4)
  - [x] Next case study footer with systems anchor fallback (AC-5)
  - [x] Per page metadata plus screenshot comparison (AC-6)
- [x] Verify it: /check verify case study pages
- [x] Test it: /test case study pages
- [x] Review it (fresh model): /check review case study pages
- [x] Document it: /document case study pages

### 6. Artifact Links & Inspectable Diagrams · done

Direct links to live deployments and GitHub repositories paired with clean system flow diagrams for each case study, with missing links visibly disabled as "Link pending" rather than fake URLs.
**Done when:** every demo, repo, social, and resume link opens a valid destination or shows an explicit non-broken "Link pending" state; diagrams wrap or scroll cleanly on mobile.
spec [0004](../specs/0001-portfolio-core/0004-artifact-links-and-diagrams.md) · part of [Portfolio Core umbrella](../specs/0001-portfolio-core/index.md)

- [x] Design it (spec): /architect artifact links & diagrams
- [x] Build it: /develop artifact links & diagrams
  - [x] Artifact link component with available, pending, and private states (AC-1, AC-2)
  - [x] Flow viewer with step buttons and detail panel (AC-3, AC-4)
  - [x] Mobile containment for viewer and code blocks (AC-5)
  - [x] Screenshot comparison of badge and selected step states (AC-6)
- [x] Verify it: /check verify artifact links & diagrams

### 7. Frictionless Contact Actions · done

One-click copy-to-clipboard for ahmadhossamo789@gmail.com with visual confirmation, plus direct mailto:, LinkedIn, and GitHub links.
**Done when:** the email copy button copies the address and shows clear confirmation feedback; mailto: opens the system mail client; social links reach valid destinations.
spec [0005](../specs/0001-portfolio-core/0005-contact-actions.md) · part of [Portfolio Core umbrella](../specs/0001-portfolio-core/index.md)

- [x] Design it (spec): /architect frictionless contact actions
- [x] Build it: /develop frictionless contact actions
  - [x] Copy email button with copied and blocked states (AC-1, AC-2)
  - [x] Placement in shell, hero, and resume pending card, plus mail link (AC-1, AC-3)
  - [x] Social links through the artifact link component (AC-4)
  - [x] Blocked clipboard test and single address source audit (AC-2, AC-5)
- [x] Verify it: /check verify frictionless contact actions

### 8. Downloadable/Viewable Resume · done

Direct access to the current PDF resume without requiring a form submission.
**Done when:** the resume is downloadable/viewable directly; if no PDF asset exists yet, the link shows an explicit pending state rather than a dead link.
spec [0006](../specs/0001-portfolio-core/0006-resume-page.md) · part of [Portfolio Core umbrella](../specs/0001-portfolio-core/index.md)

- [x] Design it (spec): /architect downloadable resume
- [x] Build it: /develop downloadable resume
  - [x] Build time file existence and facts check (AC-3, AC-4)
  - [x] File present viewer, asset facts, and download button (AC-1, AC-4)
  - [x] Pending card with copy email button and mail link (AC-2)
  - [x] Internal resume links plus both state checks and screenshot comparison (AC-3, AC-5)
- [x] Verify it: /check verify downloadable resume

## Slice 2: Portfolio Upgrades

Slice 1 is closed above. Slice 2 lives in [`docs/scope/scope-upgrades.md`](scope-upgrades.md) (features 9 to 17) and is the active scope; start with feature 9 (P0, production fix and live verification).

## Deferred

Out of scope for the current build pass, kept so the plan stays honest.

- **Live AI Chatbot / RAG Portfolio Assistant**: adds API cost, latency, and hallucination risk; violates the proof-backed rule.
- **Backend Contact Form & Mailer Service**: introduces server state, spam vectors, and external email API dependencies solved by the email copy button and mailto:.
- **Database or Headless CMS**: case studies change infrequently; a database adds latency, hosting complexity, and failure modes with zero benefit over version-controlled local content.
- **Skill Progress Bars, Star Ratings, or Endorsement Sliders**: arbitrary self-ratings convey no real engineering signal and violate the proof-backed rule.
- **Blog Engine / Comment System**: distracts from fast architectural evaluation and creates ongoing maintenance overhead.

## Legend

**The decision box.** Every feature carries exactly one, the sub-task whose label ends with `(spec)`. Its wording varies (`Design it (spec)` normally), so skills locate it by that `(spec)` suffix, never by an exact label. Every other box is an execution box and `/architect` never ticks one.

**Feature lifecycle**: `planned` → `in-progress` → `done`, plus `existing` (pre-workflow) and `dropped` (de-scoped, kept for history). `existing` rows are never touched by `/develop` or `/sync`.

**needs a decision** = run `/architect` first; otherwise straight to `/develop`. The tag drops once the spec is captured.

**Atomic build tasks live in the spec's `## Build plan`, not here**: the scope carries only the milestone rollup.

**Workflow** (header line) is the project default `Alpha`: after `/develop`, `/check verify` on the real app. No separate test suite or second model review unless a feature needs it. A feature can carry its own tier tag (e.g. `· GA`) to do more; no tag inherits the default.

**Pointer line** (`spec <n> · code in <path>`): the spec link added by `/architect`, the code path by `/develop`.

## References

**Sources** (verifiable): your `docs/project-doc.md` and `CLAUDE.md` drive the proof-backed rule, the static-first stack, and the out-of-scope list; `docs/specs/phase-01.md` records the completed foundation; `docs/scope/scope-upgrades.md` is the Slice 2 scope.

**Practices & standards** (named): foundations before features, vertical slices ship real value early, data model is the costliest thing to redo, every technical claim links to an inspectable artifact.

**Links** (web verified):

- Next.js — https://nextjs.org/
- TypeScript — https://typescriptlang.org/
- Tailwind CSS — https://tailwindcss.com/
- shadcn/ui — https://ui.shadcn.com/
- Vercel — https://vercel.com/
- Zod — https://zod.dev
