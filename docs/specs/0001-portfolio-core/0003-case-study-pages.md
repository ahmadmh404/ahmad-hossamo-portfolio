# 0003. Case Study Pages

**Date**: 2026-12-11

Part of [0001 Portfolio Core](index.md). This child owns scope feature 5 and builds one deep page per system.

## Summary

Each case study gets its own page where a reviewer can read the problem, study the architecture, pick through the flow diagram, weigh the tradeoffs, and inspect one real code snippet. The page exists because the data entry exists, so publishing a new system means adding facts, not adding routes by hand.

## Requirements

**User stories**:

1. As a senior engineering lead, I want one page per system with its architecture, tradeoffs, and failure handling laid out, so that I can judge the engineering without asking you anything.
2. As a senior engineering lead, I want a direct path from a case study to the next one, so that I can keep reading without returning home each time.

**Acceptance criteria**:

1. **AC-1**: A static page exists at `/systems/<slug>` for every case study entry, generated from the data layer slug list at build time. An unknown slug renders the custom not found page content (umbrella contract).
2. **AC-2**: Each page header shows the case study number, title, subtitle, stack tags, and the demo and repo links through the artifact link component (child spec 0004).
3. **AC-3**: Each page shows a tabbed inspection area with three tabs: diagram, tradeoffs, and code. The diagram tab holds the clickable flow viewer from child spec 0004. The tradeoffs tab lists each tradeoff with its decision, reasoning, and failure mode prevented. The code tab shows the entry snippet, highlighted at build time (see Feature design), with its file name and language.
4. **AC-4**: Each page renders its prose sections in data order below the inspection area, covering problem, architecture decisions, and failure modes as validated in child spec 0001.
5. **AC-5**: Each page ends with a next case study footer when the stored next slug is set, showing the next title and hook derived from that target entry, with a working link. When the stored slug is null, the footer links to the home systems anchor (`/#systems`) instead of showing a dead end.
6. **AC-6**: The page title and description metadata come from the entry title and summary fields. The page matches `docs/screens/02-project-case-study.png` under screenshot comparison, and at 375px wide the page itself never scrolls sideways (diagrams and code scroll inside their own containers).

## Decision

**Chosen option**: one dynamic route generated from data slugs, with the tabbed inspection area and prose sections from `docs/types.ts` (`CaseStudyDetail`, `InspectionTab`) (basis: `docs/types.ts`, detail shape and tab list already defined; `docs/v0-prompts.md`, route `/systems/[slug]` with static params from slugs).

Inline rationale: the route pattern lets the data layer stay the only place where systems are listed. Tabs keep three heavy proof artifacts (diagram, tradeoffs, code) one click apart without one endless scroll, matching the screen design. Snippets are highlighted with Shiki (a highlighter that colors code at build time and ships no highlighting code to the browser), because snippet content is known in advance at build time and the package is already installed from phase 1 (basis: Shiki Next.js integration guidance, server rendering needs no bundle size worry; `package.json`, `shiki` installed). Runner up was one long page with headed sections and no tabs. It lost because the screen image shows tabs, and because long pages at mobile width bury the prose under diagram height. Runner up for snippets was a browser side highlighter such as highlight.js. It lost because it ships highlighting code to every visitor for content that never changes after the build.

## Feature design

**Data model sketch**: consumes the full case study entry from child spec 0001. The page also receives the profile email, GitHub, and LinkedIn values for the rail contact block, per the screen data shape (`CaseStudyScreenData`).

**State transitions**: the selected tab is local browser state inside the tab component. The selected flow step is local state inside the flow viewer (child spec 0004). Neither state touches the URL or any storage.

**API surface**:

| Route             | Reads                                                | Interactive leaves                                             |
| ----------------- | ---------------------------------------------------- | -------------------------------------------------------------- |
| `/systems/[slug]` | one case study entry by slug, profile contact fields | tabs, flow viewer (child 0004), copy email button (child 0005) |

**Value sourcing**:

| Action                 | Value produced or shown                              | Source                                              |
| ---------------------- | ---------------------------------------------------- | --------------------------------------------------- |
| Generate routes        | slug list                                            | `caseStudies` array in the data layer               |
| Render the header      | number, title, subtitle, stack tags, link states     | the matched case study entry                        |
| Render tradeoffs tab   | decision, reasoning, failure mode prevented per item | the entry tradeoff list in order                    |
| Render code tab | file name, language, highlighted code markup | the entry snippet fields, highlighted by the code block renderer below |
| Render prose | headings and paragraphs or bullets per section | the entry prose section list in order |
| Render the next footer | next title, hook, and target | the stored next slug on the current entry, with title and hook derived from the target entry, or `/#systems` when null |
| Set metadata           | title and description                                | entry title and summary fields                      |

**Key invariants**:

1. The page never renders a case study that failed validation. Invalid entries stop the build in child spec 0001.
2. Tabs change what is visible, never what data exists. All three tabs render server side content.
3. Snippet highlighting runs only at build time inside an async server code block component. It calls Shiki with a fine grained highlighter that preloads only the languages present in snippet entries plus the light and dark themes, then inserts the finished markup inside a scrollable container with the file name header. Colors switch with the existing light and dark theme classes. No highlighting code ships to the browser. An unknown language value fails the build, because the renderer cannot guess a grammar.

**Security model**: public read only page. The code snippet is published source text you chose to show, so treat it as public forever and never paste secrets into it. External demo and repo links follow child spec 0004 rules.

**Configuration required**: none.

**Critical test scenarios**:

1. Happy path: open `/systems/meawtube`, then switch through all three tabs and read each tradeoff and the highlighted snippet with file name visible, verifies **AC-2**, **AC-3**.
2. Happy path: follow the next footer from the first case study to the second, verifies **AC-5**.
3. Failure case: open `/systems/does-not-exist`. The not found content appears with real case study links, verifies **AC-1**.
4. Visual case: compare the page against its PNG file at desktop width and 375px, including one open diagram step and the code tab, verifies **AC-6**.

## Build plan

1. Add the dynamic route with static slug generation and the not found fallback for unknown slugs, satisfies **AC-1**.
2. Build the page header with number, title, subtitle, stack tags, and artifact links, satisfies **AC-2**.
3. Build the tabbed inspection area with the tradeoffs list and the Shiki server code block component for the highlighted snippet, leaving the diagram tab slot ready for child spec 0004, satisfies **AC-3**.
4. Render the ordered prose sections, satisfies **AC-4**.
5. Add the next case study footer with the null pointer fallback, satisfies **AC-5**.
6. Add per page metadata from entry fields and run the screenshot comparison, satisfies **AC-6**.

## Consequences

**Positive**:

1. A new case study entry becomes a full page with no route work.
2. Tabs keep proof artifacts dense without a punishing scroll.

**Negative / tradeoffs**:

1. Tab state and flow state are browser only, so a shared link cannot point at a preselected tab or step. Acceptable for a portfolio read.
2. Highlighting adds build time work and an async renderer to know about. It buys editor accurate colors with zero browser cost, and each snippet language must be a supported Shiki language id or the build fails.

**Neutral**:

1. Prose depth is enforced by child spec 0001 minimums, so thin pages cannot sneak through this build.

## Follow-up

- [ ] You supply the final prose and snippet text per case study (facts owed in child spec 0001). The mock fixture copy from the screen files must not ship as if it were your real wording unless you confirm it is accurate. Each snippet language must be a supported Shiki language id, such as `ts` or `tsx`.
- [ ] Optional agent skill, searched and not installed: `shiki-code-blocks` from `andrelandgraf/fullstackrecipes` (252 installs, 22 repository stars at search time) covers server side Shiki blocks with light and dark themes. It stayed below the quality bar for automatic install, and the official Shiki Next.js guidance linked in `rationale.md` covers this slice. Revisit only if highlighting needs grow past one snippet per case study.
