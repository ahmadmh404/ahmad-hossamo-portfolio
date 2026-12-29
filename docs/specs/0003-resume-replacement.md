# 0003. Resume Replacement

**Date**: 2026-12-28

Feature 17 from `docs/scope/scope-upgrades.md`. Builds the two resumes into the data layer and the `/resume` page, with a positioning switch that serves each positioning's own PDF.

## Summary

Both new resumes are in `public/`, one per positioning: `Applied_AI_Engineer_Resume.pdf` and `Full_Stack_Engineer_Resume.pdf`. The resume data entry becomes a validated map keyed by the two positioning ids, and the data layer checks each referenced PDF exists at build time. The `/resume` page serves the PDF that matches the active positioning, defaulting to AI, and has a switch between the two resumes. The old `public/resume.pdf` stays removed; nothing in code points at it.

## Requirements

**User stories**:

1. As a senior engineering lead, I want the resume page to serve the CV for the role I am hiring for, so that the page and the PDF do not contradict each other.
2. As the owner, I want one resume entry per positioning, validated at build time, so that a missing or unlisted PDF fails the build instead of rendering a dead download.

**Acceptance criteria**:

- **AC-1**: `public/Applied_AI_Engineer_Resume.pdf` and `public/Full_Stack_Engineer_Resume.pdf` exist, are each 2 pages, and `public/resume.pdf` does not exist. The resume schema requires exactly one entry per positioning id (`ai`, `full-stack`). Removing one entry or leaving one with a null fact fails the build.
- **AC-2**: For each positioning entry, the data layer checks at build time that the PDF named by its `pdfUrl` exists under `public/`. A missing file fails the build naming the entry and path.
- **AC-3**: Each entry states its real facts. Dates come from each PDF's embedded creation date, page count from the PDF itself: AI updated 2026-12-24, full-stack updated 2026-12-27, both 2 pages. Titles follow the CVs: AI uses "AI-Enabled Software Engineer" (the PDF header); full-stack uses "Full-Stack Software Engineer". No fact is guessed.
- **AC-4**: The `/resume` page renders the AI entry by default, using the existing viewer states (embed, open in new tab, download, asset facts) over that entry's PDF. A positioning switch on the page switches to the other resume. The same entry is selected through the positioning id, so the page reads one map and the viewer takes one `ResumeAsset`. No structure or copy in the viewer is duplicated per positioning.
- **AC-5**: Tests and metadata match the new entries. The three resume test files and the happy-path test assert the new values and the two-entry rule, plus one test for the switch. The page metadata reads from the served entry.

## Decision

**Chosen option**: one validated `resumeAssets` map keyed by the positioning id (`ai`, `full-stack`), with per-entry build time file existence checking and a single selector the page reads (basis: `docs/scope/scope-upgrades.md` feature 17, replace the 2-page CV and update date, page count and tests; feature 18, everything visible follows the positioning variant).

Inline rationale: the two PDFs differ by positioning, which is the same axis the Slice 2 positioning variant already names. Keying the resume by that id means the page, the metadata, and the switch all read the same key, and adding or removing a positioning later is one config change in two files with the type system pointing at every place that must agree. Runner up was one entry per positioning in separate data files reading `?profile=` without a switch. It lost because the page is server rendered static HTML; a query string is not known at build time, so the default must already be the AI entry in the HTML and the switch reads the same `?profile=` flag feature 18 will own. Runner up two was a single entry hardcoded to one PDF until feature 18 lands. It lost because it would need redoing within days and would publish a page and download that disagree with each other for a wrong-positioning visitor.

## Feature design

**Data model sketch**:

- New `resumePositioningSchema = z.enum(["ai", "full-stack"])` in `src/data/schema.ts`. The same ids feature 18's profile variants will use, so no second vocabulary exists.
- `src/data/resume.ts` exports `rawResumeAssets: Record<ResumePositioning, RawResumeAsset>` with two entries. Per entry: `fileName`, `pdfUrl`, `lastUpdated`, `pageCount`, `email`, `github`, `linkedin` as today, plus the positioning id is the map key.
- `src/data/index.ts` exports `resumeAssets: Record<ResumePositioning, ResumeAsset>` (the existing validated shape, unchanged) and `defaultResumePositioning = "ai"`. The `resumeFileExists` boolean export is removed; the build time existence check per entry replaces it.
- The existing `ResumeAsset` type in `src/types/index.ts` is unchanged: one PDF's facts, not a positioning. No new fields.
- One small leaf component, `ResumePositioningSwitch` in `src/components/04-resume-viewer/`, renders the two positioning labels and exposes the active id. It is the only client interactivity added; the page keeps rendering the default AI entry as static HTML and the switch swaps the entry through state. Feature 18 reuses this component for the `?profile=` flag and the header switch.

**State transitions**: the active positioning starts at `defaultResumePositioning` (`ai`) on every load and changes only through the switch. Each positioning entry is either present (its PDF exists, facts non null) or the build fails. The legacy pending card is no longer reachable through the data layer because both PDFs exist now; its code path in the screen is left untouched.

**API surface** (module exports, no network surface):

| Export                     | Shape                                 | Consumers                               |
| -------------------------- | ------------------------------------- | --------------------------------------- |
| `resumeAssets`             | validated map keyed by positioning id | `/resume` page, metadata, switch, tests |
| `defaultResumePositioning` | `"ai"` constant                       | `/resume` page default, feature 18      |

**Value sourcing**:

| Action                      | Value produced or shown                     | Source                                             |
| --------------------------- | ------------------------------------------- | -------------------------------------------------- |
| Embed or download the PDF   | the active entry's `pdfUrl`                 | validated `resumeAssets[activePositioning].pdfUrl` |
| Show asset facts            | file name, updated date, page count         | validated entry fields                             |
| Switch the resume           | active positioning id                       | `ResumePositioningSwitch` state, default `ai`      |
| Decide the build time check | per-positioning file present or build error | `existsSync` on `public/<basename of pdfUrl>`      |

**Key invariants**:

1. The map type `Record<ResumePositioning, ResumeAsset>` makes a missing positioning a type error, not a runtime branch. The Zod parsing of the raw map catches shape errors before the type does.
2. No code or test references `resume.pdf` after this feature.
3. The viewer screen keeps taking one `ResumeAsset`; only the switch and the map lookup know about positionings, so the viewer has no per-positioning branching. The page renders the default entry in static HTML before any client script runs.

**Security model**: unchanged from child spec 0006. Two public PDFs, read only, no form, no tracking.

**Configuration required**: none.

**Critical test scenarios**:

- Happy path: both entries validate, both build time file checks pass, `/resume` renders the AI PDF by default, verifies **AC-1**, **AC-2**, **AC-4**.
- Switch case: on `/resume`, switching to full-stack shows the full-stack PDF, file name, date and page count; switching back shows the AI one, verifies **AC-4**.
- Failure case: remove a positioning entry or null one fact. The build fails naming the entry, verifies **AC-1**.
- Failure case: point one entry at a PDF that is not under `public/`. The build fails naming the entry and path, verifies **AC-2**.
- Traceability case: compare each entry's date and page count against its PDF's embedded metadata, verifies **AC-3**.
- Visual case: `/resume` at desktop width and 375px shows the AI PDF in the viewer with no sideways scroll, verifies **AC-4**.

## Build plan

1. Add `resumePositioningSchema` and change `rawResumeAssetSchema` consumers to a positioned map; keep `resumeAssetSchema` per entry, satisfies **AC-1**.
2. Rewrite `src/data/resume.ts` with both entries and their PDF facts, satisfies **AC-3**.
3. Replace the single existence check in `src/data/index.ts` with a per-entry check over `pdfUrl`, export `resumeAssets` and `defaultResumePositioning`, remove `resumeFileExists`, satisfies **AC-1**, **AC-2**.
4. Point `/resume` page and metadata at `resumeAssets[defaultResumePositioning]`, and add `ResumePositioningSwitch` that selects among the two entries, satisfies **AC-4**, **AC-5**.
5. Update the three resume test files and the happy-path test to the new values and two-entry rule, and add a switch test, satisfies **AC-5**.

## Build notes (2026-12-28)

- `ResumePositioning` and `ResumePositioningOption` live in `src/types/index.ts`; `resumePositioningSchema` in `src/data/schema.ts` is typed `z.ZodType<ResumePositioning>` so both sides cannot drift. `resumePositioningOptions` in `src/data/index.ts` pairs each id with its CV title ("AI-Enabled Software Engineer", "Full-Stack Software Engineer").
- The per-entry existence check and the child-spec 0001 AC-7 facts check (file present requires non-null `lastUpdated` and `pageCount`) both live in `src/data/index.ts`. Verified failure paths by hand: a missing PDF fails with `Resume asset "full-stack" points at a missing PDF: public/...`; a null fact beside an existing PDF fails with `Validation failed for resume assets: full-stack.lastUpdated: lastUpdated and pageCount must both be present or both be null`; removing the `full-stack` key fails with `full-stack: Invalid input: expected object, received undefined`.
- PDF links on `/resume` are plain anchors, not `next/link`. With `next/link`, the client prefetched `/Full_Stack_Engineer_Resume.pdf/__next._tree.txt`, which 404s on the static export. Plain anchors removed all 404s in the browser check.
- `ResumePositioningSwitch` is a `role="radiogroup"` with arrow-key selection and only the active option in the tab order.
- Verified live on the built export at 1280px and 375px: default AI entry renders with `/Applied_AI_Engineer_Resume.pdf`, the switch to full-stack swaps the embed, both new-tab links, download target, file name, date and page count, 0px sideways scroll, no console errors, no failed requests.
- `next build` passes (6 static routes: `/`, `/experience`, `/resume`, `/_not-found`, `/systems/meawtube`, `/systems/ai-powered-job-board`), `tsc --noEmit` and `bun run lint` clean, full test suite passing.
- The rail's file name wraps mid-word at 375px (`break-all`); harmless, left as is.

## Consequences

**Positive**:

1. One positioning id repeated across resume, and later the profile variants, instead of two parallel vocabularies.
2. A missing PDF is a build failure with a named path, not a dead download on production.

**Negative / tradeoffs**:

1. The switch is local state on the page; the URL flag and the shared header switch are feature 18's work. The resume switch reads the same positioning ids and is reused there, so there is one switch and one map.
2. The legacy pending card code stays in the viewer screen even though the map cannot reach it, because child spec 0006 defines that state and deleting it is a separate decision.

**Neutral**:

1. Adding a third positioning later is one enum value, one entry in `resume.ts`, and one `docs/project-doc.md` line. TypeScript flags every place that must agree.

## Follow-up

- [ ] None. Both PDFs and their facts are present in the repository.
