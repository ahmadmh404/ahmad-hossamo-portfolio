# 0007. Build Resume Page (Slice 1 Step 7)

**Date**: 2026-12-16
**Status**: In Progress

## Summary

This spec covers step 7 of the portfolio core build plan: implementing the resume page at `/resume` with two build time states. The PDF file already exists at `public/resume.pdf`. The data layer must be updated with real page count and last updated values, a build time file existence check determines which state renders, and the page matches the visual target in `docs/screens/04-resume-viewer.png`.

## Requirements

**User stories**:

1. As a senior engineering lead, I want to view or download the resume directly from the page, so that I can save it with one click and pass it along.
2. As the site owner, I want the page to stay honest before the file exists, so that no reviewer meets a broken download.

**Acceptance criteria**:

- **AC-1**: The resume page lives at `/resume`. When the PDF file exists at `public/resume.pdf`, the page embeds it in a viewer frame with a visible title and a working download button pointing at the same file.
- **AC-2**: When the PDF file does not exist, the page shows a pending card: a short message that the resume file is being added, the copy email button, and the mail link. No download button renders in this state.
- **AC-3**: File existence is decided at build time in the data layer. The served page never links to a missing file.
- **AC-4**: The page shows resume asset facts (file name, last updated text, page count) only in the file present state, and both facts are required non empty in that state, or the build fails. No mock preview content ships in the production build.
- **AC-5**: The page matches `docs/screens/04-resume-viewer.png` under screenshot comparison in whichever state the final data produces, and shows no sideways scroll at 375px wide.

## Context

The resume page is scope feature 8 from the portfolio core umbrella spec. The child spec 0006-resume-page.md defines the two state design (viewer when file exists, pending card when absent) and mandates a build time existence check in the resume data module. The PDF file `public/resume.pdf` already exists in the repository (67,599 bytes). The current `src/data/resume.ts` has `lastUpdated: null` and `pageCount: null`, which represents the pending state. Per the schema validation in `src/data/schema.ts` (resumeAssetSchema), both `lastUpdated` and `pageCount` must be either both present or both null. The build must fail if the file exists but the data entry has null values.

The UI reference in `docs/ui/components/04-resume-viewer/` shows the intended design: a viewer frame with PDF embed, download button, asset facts card in the rail, and copy email button. The mobile header uses the Sheet primitive for the side panel. The page must use the shared `AppShell` with a rail that shows the asset details and contact actions.

## Options considered

### Option 1: Build time file check with derived boolean in data module (chosen)

Add a `fileExists` boolean to the resume data export in `src/data/index.ts` by checking `fs.existsSync` for `public/resume.pdf` at module load time. Update `src/data/resume.ts` with real `lastUpdated` and `pageCount` values. The page component reads this boolean to choose between the viewer state and pending state.

**Pros**:
- Exact build time decision, no runtime guessing
- Schema validation catches missing facts when file exists
- Single source of truth for file existence

**Cons**:
- Requires Node.js `fs` in the data module (runs at build time only)
- Page count and last updated must be supplied manually

### Option 2: Runtime file check in the page component

Check file existence in `getStaticProps` or a server component at request time.

**Pros**:
- No build time fs dependency in data layer

**Cons**:
- Violates AC-3 (build time decision required)
- Next.js static export with `output: export` has no server runtime
- Could serve a page that links to missing file

### Option 3: Fail build until file exists

Make the build fail if `public/resume.pdf` is missing.

**Pros**:
- Guarantees file is always present

**Cons**:
- Blocks all other slices behind one asset (rejected in child spec 0006 rationale)
- The pending state exists precisely to avoid this

## Decision

**Chosen option**: Option 1: Build time file check with derived boolean in data module.

The resume data module will export a `fileExists` boolean determined by `fs.existsSync('public/resume.pdf')` at build time. The `resume.ts` data entry will be updated with real `lastUpdated` (ISO date string) and `pageCount` (positive integer) values. The schema validation ensures both are non-null when the file exists. The page component consumes this boolean to render either the viewer with embed and download, or the pending card with copy email button.

**Implementation skills**: `vercel-react-best-practices` (C:\Users\yamen\.agents\skills\vercel-react-best-practices\) · `frontend-design` (C:\Users\yamen\.kilocode\skills\frontend-design\)

## Feature design

**Data model sketch**:

The existing `ResumeAsset` type in `src/types/index.ts` is used:
```typescript
export interface ResumeAsset {
  fileName: string;
  pdfUrl: string;
  lastUpdated: string | null;
  email: string;
  github: ArtifactLink;
  linkedin: ArtifactLink;
  pageCount: number | null;
}
```

A new derived export `resumeFileExists: boolean` is added to `src/data/index.ts`.

**State transitions**:

Exactly two states decided once at build time:
- `fileExists === true` → viewer state (embed + download + asset facts)
- `fileExists === false` → pending card state (message + copy email + mail link)

No runtime switching.

**API surface**:

| Route     | Reads                                                          | Interactive leaves                          |
| --------- | -------------------------------------------------------------- | ------------------------------------------- |
| `/resume` | resume asset entry, profile email and social links, fileExists | copy email button in pending state          |

**Value sourcing**:

| Action                     | Value produced or shown                | Source                                                                           |
| -------------------------- | -------------------------------------- | -------------------------------------------------------------------------------- |
| Embed the viewer           | the PDF address inside the frame       | resume asset `pdfUrl`, gated by `fileExists === true`                            |
| Render the download button | the same PDF file as a download        | resume asset `pdfUrl`, `fileExists === true` only                                |
| Render asset facts         | file name, updated text, page count    | resume asset entry fields, supplied with the PDF file                            |
| Render the pending card    | message plus contact actions           | fixed wording in this spec, email from the profile entry                         |
| Decide the state           | present or pending for the whole build | `fs.existsSync('public/resume.pdf')` in resume data module at build time         |

**Key invariants**:

1. A download or embed address is rendered only after the build time check confirms the file exists. There is no third state and no client side guessing.
2. Profile level resume links elsewhere on the site (hero, rail, navigation) point at `/resume` the page as ordinary internal links, never directly at the file and never through the artifact link component.
3. Mock preview content from the screen stage never reaches the production build, in either state.
4. The page uses the shared `AppShell` with a rail containing asset facts and contact actions, and a mobile header using `Sheet` for the side panel.

**Security model**: Public read only page serving a public file. The PDF itself is a published document, so the build must never place private files under `public/`. No form, no gate, no tracking. External links open in a new tab with safe relationship attributes.

**Configuration required**: none.

## Build plan

The order follows the project build approach (Tracer Bullet), meaning each step leaves a working slice.

1. **Extract PDF metadata and update data entry**: Determine the page count of `public/resume.pdf` and choose a last updated date (ISO format). Update `src/data/resume.ts` with real `lastUpdated` and `pageCount` values, satisfies **AC-1**, **AC-4**.
2. **Add build time file existence check in data layer**: In `src/data/index.ts`, import `fs` from `node:fs` and `path` from `node:path`, compute `resumeFileExists` by checking `public/resume.pdf` at module load, export it alongside `resumeAsset`, satisfies **AC-3**.
3. **Build the file present state page**: Create `src/app/resume/page.tsx` that reads `resumeAsset` and `resumeFileExists` from `@/data`, renders the viewer frame with `<object data={pdfUrl} type="application/pdf">` fallback to iframe, download button, asset facts in the rail, and copy email button, satisfies **AC-1**, **AC-4**.
4. **Build the pending card state**: Same page component, when `fileExists === false` renders the pending card with message, copy email button, and mail link (no download button), satisfies **AC-2**.
5. **Wire mobile header and rail**: Use `AppShell` with rail from the reference design, `MobileHeader` using `Sheet` primitives for the side panel, jump links for resume page (document preview, systems index, experience timeline), satisfies **AC-2**, **AC-5**.
6. **Add page metadata**: Title `Resume | Ahmad Hossamo`, description `Downloadable resume of Ahmad Hossamo.`, satisfies **AC-3**.
7. **Run verification pass**: Type checking, linting, production build, then screenshot comparison of `/resume` at desktop width and 375px against `docs/screens/04-resume-viewer.png`, satisfies **AC-4**, **AC-5**.

## Consequences

**Positive**:

1. The route works today and upgrades itself the moment the file lands, with no code change.
2. The build time check makes a broken download impossible to ship.
3. Schema validation catches missing `lastUpdated` or `pageCount` when the file exists.

**Negative / tradeoffs**:

1. Embedded PDF rendering depends on the visitor browser viewer. Some mobile browsers download instead of embedding, so the download button is the guaranteed path and must stay visible.
2. Page count and updated text are owed facts that only make sense beside the real file, so the pending state cannot show them.
3. The page count must be determined manually or via a build time script; it is not auto extracted in this step.

**Neutral**:

1. Replacing the PDF later means replacing one file and updating one data entry. No page code changes.
2. The `shiki` package from phase 1 is not used here (no code snippets on resume page).

## Follow-up

- [x] Page count: 2 (supplied)
- [x] Last updated: 2026-11-01 (45 days ago from 2026-12-16)
- [ ] After implementation, run the visual comparison against `docs/screens/04-resume-viewer.png` at both desktop and 375px widths.

## References

**Project sources** (verifiable, in this repo):
- `docs/specs/0001-portfolio-core/0006-resume-page.md` (child spec for scope feature 8)
- `docs/ui/components/04-resume-viewer/` (UI reference implementation)
- `src/data/resume.ts` (current data entry with pending state)
- `src/data/schema.ts` (resumeAssetSchema validation rules)
- `src/data/index.ts` (data layer exports and validation)
- `src/types/index.ts` (ResumeAsset UI type)
- `docs/screens/04-resume-viewer.png` (visual target)

**Practices & standards**:
- Tracer Bullet build approach (vertical slices, each feature end to end)
- Build time validation over runtime guessing (portfolio core invariant)
- Static site generation with zero runtime server state
- Isolate client side interaction to small leaf components (copy email button)