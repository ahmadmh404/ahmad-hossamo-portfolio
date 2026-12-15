# Review, main, 2026-12-15

**Reviewed by**: Meta Muse Ember 1.1 (free) (author on Auto Free)
**Scope**: 26 files, uncommitted
**Verdict**: Changes requested

## Summary
The step 5 case study page is built end to end and largely faithful to the reconciled spec 0003: static route with metadata and not-found path, single rail through the shell, four-tab inspection panel with server-rendered Shiki slot, flow viewer, and both footer branches, all with real tests. Two issues should be fixed before merge: the available repo action renders as a button with no surface because no Button variant is ever passed, and the diff quietly relaxes the schema and deletes the architecture-decisions prose that the same diff's spec text still promises and explicitly says needs no schema change.

## Major
### 🟠 Available repo button has no variant surface, `src/components/shell/artifact-link.tsx:33`
**Problem**: The `buttonAppearance` branch renders `<Button asChild>` with no `variant` prop. In `src/components/ui/button.tsx:21` the primary surface only applies when `variant === "default"`, so an available link rendered without a caller `bg-*` class gets no background or border at all. The rail passes `className="bg-primary ..."` only to the demo link (`case-study-rail.tsx:54`), not to the repo link (`case-study-rail.tsx:60`), whose data is available on the AI-Powered Job Board page (`case-studies.ts:187`).
**Why it matters**: The one available repo action on a shipped page renders as bare unstyled text instead of the rail button the design and AC-2 require, and the two rail actions look like different components.
**Suggested fix**: Give the button-appearance branch an explicit default variant in `ArtifactLink` (for example `variant="secondary"`, overridable via the caller className merge) and add a test that renders an available link with `buttonAppearance` and no caller className and asserts the surface class is present.

### 🟠 Schema minimum and architecture prose removed against the spec in the same diff, `src/data/schema.ts:161`
**Problem**: `docs/specs/0001-portfolio-core/0003-case-study-pages.md:36` states "No new data fields and no schema change" and AC-4 still requires prose "covering problem, architecture decisions, and failure modes as validated in child spec 0001". This diff removes `architecture-decisions` from both schema refines, deletes that section (and the async-pipeline / query-patterns sections) from both entries in `case-studies.ts`, truncates the remaining prose to one paragraph and three bullets, and updates `detail.test.ts` and `case-study-minimums.test.ts` to bless the weaker minimum.
**Why it matters**: The firm minimums are the guardrail spec 0003's Consequences rely on ("thin pages cannot sneak through this build"). Relaxing them silently in the implementation diff means a future entry can ship without any architecture section while every document still claims otherwise, and the deleted decisions content was the substantive engineering material of both case studies.
**Suggested fix**: Either restore the `architecture-decisions` requirement and content, or explicitly amend spec 0003 AC-4 and child spec 0001 to drop that minimum with the reasoning recorded, before merging the schema relaxation.

## Minor
### 🟡 Caller button classes leak onto the pending badge, `src/components/shell/artifact-link.tsx:52`
**Problem**: The badge branch applies the caller's `className` unconditionally. The rail passes `bg-primary text-primary-foreground hover:bg-primary/90` to the demo link, and since MeawTube's demo is pending, its "Link pending" badge renders primary-filled via twMerge, while the pending repo badge beside it renders muted secondary.
**Why it matters**: Two items in the same state render in two different visual states, and the pending demo reads as a filled call-to-action button, undermining the honest pending-state rule in spec 0004 AC-1.
**Suggested fix**: Only apply the caller className in the available branch, or stop passing surface classes from the rail and let `ArtifactLink` own the button-appearance styling per state.

### 🟡 Lists keyed by text content against spec invariant 6, `src/components/02-project-case-study/prose-section.tsx:23`
**Problem**: Paragraphs key by `paragraph` and bullets by `bullet`; the same pattern appears at `case-study-rail.tsx:75` and was introduced in `mobile-header.tsx:56` (changed from `href` to `label` in this diff). Spec 0003 invariant 6 requires keys by index or id, never by text content. The schema does not forbid duplicate bullet or paragraph text.
**Why it matters**: Duplicate strings produce duplicate React keys and reconciliation warnings, and text keys silently degrade if copy is ever edited or repeated, which the data layer permits.
**Suggested fix**: Key prose paragraphs and bullets by index, and page links by `href` (unique via the section-id uniqueness refine) at both call sites.

### 🟡 Rail title is an H2 before the page H1, `src/components/02-project-case-study/case-study-rail.tsx:39`
**Problem**: The rail case title renders as `<h2>`, but the rail precedes the main column in DOM order, so the outline is an H2 followed by the H1 in `case-study-detail.tsx:27`. Spec 0003 invariant 5 requires the rail title to be plain styled text because the main header owns the single H1.
**Why it matters**: Screen-reader heading navigation announces a subsection before the page title, which contradicts the spec's own heading contract.
**Suggested fix**: Render the rail title as a styled span or paragraph.

### 🟡 Flow layer label for AI steps deviates from spec 0004, `src/components/02-project-case-study/flow-viewer.tsx:19`
**Problem**: `ai` maps to "AI Worker", but spec 0004 AC-4 and spec 0003 value sourcing fix the plain labels as Client, API, Queue, AI, Database. The flow-viewer test data contains no `ai` or `db` node, so the deviation is also untested.
**Why it matters**: The label vocabulary is part of the 0004 contract shared with the step 6 diagram work; drifting it here invites a mismatch there.
**Suggested fix**: Map `ai` to "AI" and add an `ai` node to the flow-viewer test fixtures asserting the plain label.

### 🟡 CodeBlock nests a full Shiki pre inside pre/code, and the theme variable block is dead, `src/components/02-project-case-study/code-block.tsx:48`
**Problem**: `codeToHtml` already returns `<pre class="shiki"><code>…</code></pre>`, and the component wraps it again in `<pre><code dangerouslySetInnerHTML>`, producing invalid nested pre/code markup. Separately, the roughly 66 `--shiki-*` token variables added in `src/app/globals.css:26` and the `.dark` block never take effect: Shiki dual-theme output sets inline `color: light-dark(…)` and `--shiki-light/--shiki-dark` per span (verified against the installed shiki), so the stylesheet variables are overridden before they can apply. Spec 0003 invariant 3 describes this block as the mechanism that switches colors.
**Why it matters**: Invalid nesting is fragile markup that happens to render today, and the dead CSS misleads the next reader into thinking palette customization lives there when it does not.
**Suggested fix**: Inject the Shiki markup directly without the outer pre/code (keep only the scrollable wrapper div), and delete the unused token variables or switch the highlighter to CSS-variable mode if palette control is actually wanted.

### 🟡 Section anchors dead-end when a non-details tab is active, `src/components/02-project-case-study/case-study-rail.tsx:73`
**Problem**: Rail and drawer links jump to `#<section-id>`, but those sections live inside the Radix details tab panel. After switching to the diagram, tradeoffs, or code tab, activating a section link targets hidden content and nothing visible happens. AC-4 promises the rail links "can jump to it".
**Why it matters**: The primary in-page navigation silently fails in three of the four tab states, with no feedback.
**Suggested fix**: Lift the tab state so anchor navigation activates the details tab before scrolling, or intercept section-link clicks in the screen to select the details tab.

### 🟡 Tautological screen-data test and missing button-surface assertion, `src/app/systems/[slug]/__tests__/page.test.tsx:55`
**Problem**: `page.test.tsx:55` constructs the profile object literally in the test and asserts its own keys, exercising no production code; the sibling test at line 42 checks the data helper rather than the page. Meanwhile no test renders an available, className-less repo action through the rail, which is how the missing-variant bug above shipped past a fully green suite.
**Why it matters**: Tests that assert literals give false confidence, and the one rail state that differs between the two real pages (available repo) is the one state with no coverage.
**Suggested fix**: Replace the literal-object test with one that renders the page (or screen data assembly) and inspects the result, and add the available-button surface assertion described in the Major finding.

## Nits
- ⚪ `.gitignore:12`, `/docs/ui/*` ignores the design sources that spec 0003's Follow-up says to commit with this step; confirm the ignore is intended before merging.
- ⚪ `src/components/02-project-case-study/flow-viewer.tsx:28`, `internalSelected` never resets, so after the first click it permanently overrides the controlled `selectedNodeId` prop; latent today since the panel uses uncontrolled selection.
- ⚪ `src/app/systems/[slug]/page.tsx:24`, unknown-slug metadata hardcodes copies of the root defaults; drift risk if the root metadata changes.
- ⚪ `src/components/shell/artifact-link.tsx:44`, the non-button anchor return is formatted on squeezed lines unlike the rest of the file.

## Strengths
- Server/client split follows the spec precisely: Shiki highlighting stays in an async server component handed into the client tabs panel as a slot, `dangerouslySetInnerHTML` is justified in a comment, and no highlighting code ships to the browser.
- Route correctly awaits the params promise, generates static params from the data layer, and returns root metadata instead of throwing for unknown slugs, with matching tests.
- Test coverage is genuinely behavior-based for the screen, panel, and flow viewer: single H1, one copy-email button, both footer branches, tab order and defaults, click and keyboard step selection.

## Test coverage
Strong overall for a 227-test suite: route helpers, screen (rail contents, prose kinds, footer branches, loading/error states), inspection panel, flow viewer, code block (including unsupported-language failure), schema, and artifact-link button appearance are all covered. Gaps called out above: the available repo button without caller classes (the shipped Major), plain `ai`/`db` layer labels, and section-anchor behavior from non-details tabs. Two tests are weaker than they look: the literal profile-object assertion in `page.test.tsx` and screen tests that click the already-selected details tab.
