# 0006. Resume Page

**Date**: 2026-12-11

Part of [0001 Portfolio Core](index.md). This child owns scope feature 8 and builds the direct resume page.

## Summary

The resume page opens your PDF in the page itself with a download button beside it, no form and no email gate. Until the PDF file lands in the project, the same page shows a calm pending card with the copy email button, so the route is never a dead end.

## Requirements

**User stories**:

1. As a senior engineering lead, I want to view or download your resume directly, so that I can save it with one click and pass it along.
2. As you, the owner, I want the page to stay honest before the file exists, so that no reviewer meets a broken download.

**Acceptance criteria**:

1. **AC-1**: The resume page lives at `/resume`. When the PDF file exists at `public/resume.pdf` in the project, the page embeds it in a viewer frame with a visible title and a working download button pointing at the same file.
2. **AC-2**: When the PDF file does not exist, the page shows a pending card instead: a short message that the resume file is being added, the copy email button from child spec 0005, and the mail link. No download button renders in this state.
3. **AC-3**: File existence is decided at build time in the data layer, not guessed in the browser. The served page never links to a missing file.
4. **AC-4**: The page shows the resume asset facts from the data entry (file name, last updated text, page count) only in the file present state, and both facts are required non empty in that state, or the build fails (child spec 0001, AC-7). No mock resume preview content ships in the production build.
5. **AC-5**: The page matches `docs/screens/04-resume-viewer.png` under screenshot comparison in whichever state the final data produces, and shows no sideways scroll at 375px wide.

## Decision

**Chosen option**: build time file existence check with two page states, viewer plus download when the file exists and a pending card when it does not (basis: `docs/scope/scope.md` feature 8, direct access with an explicit pending state when no PDF asset exists; `docs/types.ts`, mock preview content removed at integration when a real embed replaces it).

Inline rationale: the PDF file is an owed input, not a build blocker. A hard build failure on a missing file would freeze every other slice behind one asset, while a viewer that always renders would risk a broken embed. Deciding existence at build time keeps the promise exact: the served page only ever offers what the build verified. Runner up was a download link only page with no embedded viewer. It lost because the screen design shows a viewer plus download, and viewing without saving is the common reviewer path. Runner up two was failing the build until the file lands. It lost for the blocking reason above.

## Feature design

**Data model sketch**: consumes the resume asset entry from child spec 0001 (file name, PDF path `/resume.pdf`, last updated text or null, page count or null, email, GitHub link, LinkedIn link). The moved screen types match this shape with the two amendments in child spec 0001: no mock preview field exists, and null facts are allowed only in the pending state. The data layer adds one derived boolean, whether the file exists under `public/` at build time. Links from other pages (hero, rail, navigation) point at the `/resume` page itself as ordinary internal links, never directly at the file and never through the artifact link component, so the pending state stays reachable and honest from every entry point (see invariants).

**State transitions**: the page has exactly two states decided once at build time: file present, or pending. No runtime switching occurs.

**API surface**:

| Route     | Reads                                                                     | Interactive leaves                                  |
| --------- | ------------------------------------------------------------------------- | --------------------------------------------------- |
| `/resume` | resume asset entry, profile email and social links, file existence result | copy email button (child 0005) in the pending state |

**Value sourcing**:

| Action                     | Value produced or shown                | Source                                                                           |
| -------------------------- | -------------------------------------- | -------------------------------------------------------------------------------- |
| Embed the viewer           | the PDF address inside the frame       | resume asset PDF path, signed by the build time existence check                  |
| Render the download button | the same PDF file as a download        | resume asset PDF path, file present state only                                   |
| Render asset facts         | file name, updated text, page count    | resume asset entry fields, supplied with the PDF file                            |
| Render the pending card    | message plus contact actions           | fixed wording in this spec, email from the profile entry                         |
| Decide the state           | present or pending for the whole build | filesystem check for `public/resume.pdf` in the resume data module at build time |

**Key invariants**:

1. A download or embed address is rendered only after the build time check confirms the file exists. There is no third state and no client side guessing.
2. Profile level resume links elsewhere on the site (hero, rail, navigation) point at `/resume` the page as ordinary internal links, never directly at the file and never through the artifact link component.
3. Mock preview content from the screen stage never reaches the production build, in either state.

**Security model**: public read only page serving a public file. The PDF itself is a published document, so the build must never place private files under `public/`. No form, no gate, no tracking.

**Configuration required**: none.

**Critical test scenarios**:

1. Present state: place a PDF at `public/resume.pdf`, rebuild, and confirm the viewer shows the document and the download button saves the same file, verifies **AC-1**, **AC-4**.
2. Pending state: remove the file, rebuild, and confirm the pending card shows with the copy button working and no download button anywhere on the page, verifies **AC-2**, **AC-3**.
3. Entry point case: from home in the pending state, follow the resume link and land on the pending card rather than a missing file error, verifies **AC-3**.
4. Visual case: compare the active state capture against `docs/screens/04-resume-viewer.png` at desktop width and 375px, verifies **AC-5**.

## Build plan

1. Add the build time existence and facts check in the resume data module: file present requires non null page count and updated date, satisfies **AC-3**, **AC-4**.
2. Build the file present state: viewer frame, asset facts, and download button, satisfies **AC-1**, **AC-4**.
3. Build the pending card state with the copy email button and mail link, satisfies **AC-2**.
4. Point profile resume links at the `/resume` page and run both state checks plus the screenshot comparison, satisfies **AC-3**, **AC-5**.

## Consequences

**Positive**:

1. The route works today and upgrades itself the moment the file lands, with no code change.
2. The build time check makes a broken download impossible to ship.

**Negative / tradeoffs**:

1. Embedded PDF rendering depends on the visitor browser viewer. Some mobile browsers download instead of embedding, so the download button is the guaranteed path and must stay visible.
2. Page count and updated text are owed facts that only make sense beside the real file, so the pending state cannot show them.

**Neutral**:

1. Replacing the PDF later means replacing one file and one data entry. No page code changes.

## Follow-up

- [ ] You place the current resume PDF at `public/resume.pdf` and supply its page count and last updated text for the data entry. Until then the pending state ships.
