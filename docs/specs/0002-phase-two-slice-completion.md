# 0002. Phase Two Slice Completion

**Date**: 2026-12-24
**Status**: In Progress

## Summary

Phase two closes out Slice 1 by completing the remaining feature 6 work, aligning the codebase type contracts with AGENTS.md rules, and refreshing stale documentation. The portfolio already renders all five routes statically with validated local data. What remains is finishing the artifact links and diagrams feature (screenshot comparison), reconciling two diverging type files, updating an outdated data contract document, and aligning scope.md sub tasks with built reality. All work stays within the existing stack with zero new dependencies.

## Context

Slice 1 (Portfolio Core) has eight features in scope.md. Features 1 through 5 and 7 through 8 are marked done. Feature 6 (Artifact Links & Inspectable Diagrams) is in progress. Its artifact link component is built, its flow viewer component exists in code, but scope.md still lists its sub tasks as unchecked, and screenshot comparison has not run. Separately, `docs/types.ts` and `src/types/index.ts` define overlapping but non identical contracts, and `docs/api-data-contract.md` describes schemas that do not match the implemented data layer. These divergences create drift between documentation and code that `/develop` and `/check verify` cannot resolve automatically.

AGENTS.md enforces: TypeScript strict with zero `any`, zero runtime database or external fetch dependencies, no ORMs or AI SDKs, shadcn/ui primitives, Tailwind CSS v4, lucide-react icons, next/font/google fonts, bun package manager, static export output, Zod build time validation, calm documentation grade aesthetic. Every page must compile statically with zero environment variables. All content lives in checked TypeScript data files validated at build time.

## Requirements

**User stories:**

1. As a senior engineering lead evaluating this portfolio, I want every feature 6 acceptance criterion verified so that I can trust the artifact links and flow diagrams are complete and correct.
2. As the portfolio owner, I want one authoritative type contract so that the data layer, UI components, and documentation all agree on field names and shapes.
3. As a reviewer reading the docs, I want the data contract document to match the implemented schemas so that I am not misled about field names or validation rules.

**Acceptance criteria:**

- **AC-1**: Feature 6 scope sub tasks in scope.md reflect built reality: artifact link component checked, flow viewer checked, mobile containment checked, screenshot comparison checked.
- **AC-2**: `docs/types.ts` and `src/types/index.ts` define identical field names and shapes for shared interfaces (EngineerProfileHero, ResumeAsset, CaseStudyScreenData) with no divergent or orphaned fields.
- **AC-3**: `docs/api-data-contract.md` describes the same schemas as `src/data/schema.ts` (same field names, same validation rules, same derived types).
- **AC-4**: All four case studies named in project-doc.md (MeawTube, AI-Powered Job Board, ClineWatch, Multi-Tenant SaaS Boilerplate) exist as validated data entries, or project-doc.md is updated to match the two that exist.
- **AC-5**: Screenshot comparison runs for feature 6 badge states and one selected flow step at desktop width and 375px, matching `docs/screens` PNG files.
- **AC-6**: TypeScript strict reports zero errors, linting reports zero problems, and the production build succeeds with static output after all changes.

## Options considered

### Option 1: Complete feature 6 only, leave docs drift alone

Fix scope.md sub tasks and run screenshot comparison for feature 6. Do not touch docs/types.ts, src/types/index.ts, or api-data-contract.md.

**Pros:** Minimal change, fastest to ship, directly addresses the one in progress feature.

**Cons:** Docs drift remains. Future developers reading docs/types.ts or api-data-contract.md will build against a contract that does not exist in code. New contributors will waste time reconciling mismatched field names.

### Option 2: Fix docs drift only, leave feature 6 incomplete

Reconcile docs/types.ts with src/types/index.ts, update api-data-contract.md, align project-doc.md with existing case studies. Do not complete feature 6 sub tasks or run screenshot comparison.

**Pros:** Documentation becomes trustworthy again. Type contracts are authoritative.

**Cons:** Feature 6 stays in progress indefinitely. The scope shows work as unchecked that is already built in code, creating a false picture of completion status.

### Option 3: Complete feature 6 and fix docs drift together (recommended)

Do everything: check feature 6 sub tasks, run screenshot comparison, reconcile type files, refresh api-data-contract.md, align project-doc.md with existing case studies.

**Pros:** Single phase closes all known gaps. Scope, code, docs, and tests all agree. No lingering drift for the next contributor to discover the hard way.

**Cons:** Larger change set across multiple files. Requires careful ordering so nothing is left half done.

## Decision

**Chosen option**: Option 3.

Complete feature 6 and fix docs drift together in one phase. The three problem areas are load bearing for the same reason: scope.md, type files, and data contract docs are the three surfaces a developer reads before writing code. If any one of them lies about the system, the build spec, tests, and review all operate on false premises. Fixing them together in one phase is the smallest change that restores trust across all three surfaces.

## Feature design

**Data model sketch**: No new data entities. The work touches existing types only:

- `EngineerProfileHero` in `src/types/index.ts` (remove `resumePdfPath` if present, ensure `github`/`linkedin` match docs)
- `ResumeAsset` in `src/types/index.ts` (remove `previewContent` if present)
- `CaseStudyScreenData.profile` in `src/types/index.ts` (ensure `handle`/`email` only, matching actual usage)
- Raw entry schemas in `src/data/schema.ts` remain unchanged (they are the source of truth and already validated at build time)

**State transitions**: None. This is documentation and type alignment, not runtime behavior.

**API surface**: No network surface. All changes are to TypeScript type definitions, markdown documentation, and scope.md sub task checkboxes.

**Value sourcing:**

| Action                    | Value produced / displayed                  | Source                                                   |
| ------------------------- | ------------------------------------------- | -------------------------------------------------------- |
| Scope sub task status     | Checked or unchecked boxes in feature 6 row | scope.md feature 6 row, matched against built components |
| Type field names          | Interface field definitions                 | src/types/index.ts as the implementation source of truth |
| Data contract field names | Schema field names and validation rules     | src/data/schema.ts as the build time validation source   |
| Case study list           | Named projects in project-doc.md            | data/case-studies.ts entries (two exist)                 |

**Key invariants:**

1. No new runtime dependencies. Every change is to type definitions, markdown docs, or scope checkboxes.
2. Zero environment variables added. No new build time or runtime config.
3. All pages remain statically rendered SSG with no runtime fetch or database.
4. TypeScript strict reports zero errors after changes.

**Security model:** No change. All pages remain public and read only. No auth, no write path, no user data.

**Configuration required:** none.

**Critical test scenarios:**

- Happy path: run `bun run build` and confirm static export succeeds with `out/_not-found.html` present, verifies **AC-6**.
- Failure case: remove a required field from a data entry and confirm the build fails naming the entry and field, verifies **AC-6** (regression guard).
- Small screen case: open every route at 375px wide, confirm no sideways scroll, verifies **AC-5** (existing AC-4 from umbrella spec).
- Visual case: capture feature 6 routes at desktop width and 375px, compare against `docs/screens` PNG files, verifies **AC-5**.

## Build plan

The order follows Tracer Bullet (thin vertical slice, end to end through every layer, then thicken). Each step leaves a working state verifiable before the next begins.

1. Update scope.md feature 6 sub tasks to reflect built components (artifact link, flow viewer, mobile containment), satisfies **AC-1**.
2. Reconcile `docs/types.ts` with `src/types/index.ts`: remove orphaned fields (`resumePdfPath`, `previewContent`, extra `github`/`linkedin` on CaseStudyScreenData.profile), align shared interfaces, satisfies **AC-2**.
3. Update `docs/api-data-contract.md` to match `src/data/schema.ts` field names and validation rules, satisfies **AC-3**.
4. Update `docs/project-doc.md` case study list to match the two existing data entries (MeawTube, AI-Powered Job Board), satisfies **AC-4**.
5. Add screenshot comparison test for feature 6 badge states and selected flow step at desktop and 375px, satisfies **AC-5**.
6. Run full verification: TypeScript strict, lint, production build, satisfies **AC-6**.

## Consequences

**Positive:**

1. Scope.md accurately reflects built reality; no false "in progress" signal for completed work.
2. One authoritative type contract prevents future contributors from building against nonexistent fields.
3. Data contract docs match implementation; reviewers can trust what they read.

**Negative / tradeoffs:**

1. Touching three documentation surfaces in one phase is a larger diff than any single fix. Each is independently reviewable but the phase is not shippable until all three are done.
2. Screenshot comparison requires an image capable model; this is a manual step that cannot be automated in CI without that capability.

**Neutral:**

1. `docs/types.ts` currently sits at the docs root while `src/types/index.ts` is the imported source. Keeping both files is acceptable as long as they stay aligned; consolidating into one is a future refactor decision.
2. The two existing case studies fully cover the portfolio's current content; adding ClineWatch and Multi-Tenant SaaS Boilerplate is a separate content decision, not part of this phase.

## Follow-up

- [ ] After this phase, consider consolidating `docs/types.ts` into `src/types/index.ts` so there is one type file instead of two.
- [ ] Add ClineWatch and Multi-Tenant SaaS Boilerplate case studies as data entries when real facts are available (do not invent URLs or metrics).
- [ ] Consider adding a `design.md` at the project root if a formal UI design source beyond `docs/design-system.md` is needed.

## Rationale

Option 3 was chosen because the three gap areas (scope status, type drift, stale contract docs) compound: a developer reading any one of them gets a different picture of the system. Fixing all three in one phase is the smallest change that restores a single source of truth across scope, types, and contracts. Options 1 and 2 each leave a lingering trust problem that will resurface during the next `/develop` or `/check verify` cycle.

The Tracer Bullet ordering keeps each step independently verifiable: scope.md checkboxes can be checked against code immediately, type reconciliation is verified by the typechecker, doc alignment is verified by reading both files, and screenshot comparison closes the visual acceptance loop.

## References

**Project sources** (verifiable, in this repo):

- `AGENTS.md`: stack rules, conventions, banned dependencies
- `docs/scope/scope.md`: feature table, feature 6 in progress status, sub task checklist
- `docs/project-doc.md`: proof-backed rule, out-of-scope list, visual comparison method
- `docs/design-system.md`: color palette, typography, component mapping
- `docs/tech-stack.md`: approved dependencies, banned dependency list
- `docs/codebase-architecture.md`: three-layer unidirectional architecture rules
- `src/types/index.ts`: implemented TypeScript type contracts
- `src/data/schema.ts`: Zod build time validation schemas
- `docs/api-data-contract.md`: stale data contract document to be refreshed

**Practices & standards:**

- Single source of truth for type contracts
- Documentation drift is technical debt that blocks future contributors
- Tracer Bullet slices leave working state at every step
