# 0003. Case Study Pages

**Date**: 2026-12-11
**Updated**: 2026-12-15

Part of [0001 Portfolio Core](index.md). This child owns scope feature 5 and builds one deep page per system. This update elaborates step 5 of the umbrella build plan using your design files in `docs/ui/components/02-project-case-study/`, adapted to the shell, components, and data layer you already built in steps 1 to 4.

## Summary

Each case study gets its own page where you can read the problem, study the architecture, pick through the flow diagram, weigh the tradeoffs, and inspect one real code snippet. The page exists because the data entry exists, so publishing a new system means adding facts, not adding routes by hand. This update settles every open choice for step 5, including the rail card, the diagram tab, the tabs library, the snippet rendering, and the footer, so you can build this step without inventing decisions along the way.

## Requirements

**User stories**:

1. As a senior engineering lead, I want one page per system with its architecture, tradeoffs, and failure handling laid out, so that I can judge the engineering without asking you anything.
2. As a senior engineering lead, I want a direct path from a case study to the next one, so that I can keep reading without returning home each time.

**Acceptance criteria**:

1. **AC-1**: A static page exists at `/systems/<slug>` for every case study entry, generated at build time from the data layer slug list. A slug with no matching entry takes the framework not found path, and the custom not found content for unknown addresses lands with step 8 in the umbrella plan.
2. **AC-2**: Each page shows a case study rail card with the case number, title text, summary, short core stack labels derived from the verified stack list (at most five, in data order, matching the home project cards), demo and repo actions through the artifact link component (child spec 0004), page links made of System Inspection plus one link per prose section (heading text linked to the section anchor), and the copy email button. The main column header shows a breadcrumb from Systems Index to the slug, an H1 reading `<title> Architecture`, and the subtitle.
3. **AC-3**: Each page shows a tabbed inspection area with four tabs labeled Problem, Failures & Data, System Flow Diagram, Trade-Offs & Failure Modes, and Implementation Snippet, with the details tab selected by default. The details tab holds the prose sections in data order. The diagram tab holds the clickable flow viewer, built in this step under the label and containment rules of child spec 0004. The tradeoffs tab lists each tradeoff with its decision, reasoning, and failure mode prevented, under a Prevents badge. The code tab shows the entry snippet, highlighted at build time by the server code block in Feature design, with its file name and language. The tab list scrolls sideways inside its own container on narrow screens.
4. **AC-4**: Each page renders its prose sections in data order inside the details tab, covering problem, architecture decisions, and failure modes as validated in child spec 0001. Each section keeps its own anchor id, so the rail page links can jump to it.
5. **AC-5**: Each page ends with a footer card. When the stored next slug is set, the card shows the eyebrow Next System, the next title in large semibold text derived from that target entry, and an arrow, and links to that entry page. When the stored slug is null, the same card shape shows the eyebrow All systems and the title Selected Systems in large semibold text, linking to the home systems anchor (`/#systems`) instead of showing a dead end.
6. **AC-6**: The page title and description metadata come from the entry title and summary fields. The page matches `docs/screens/02-project-case-study.png` under screenshot comparison at desktop width and at 375px, including one open diagram step and the code tab, and at 375px wide the page itself never scrolls sideways while the diagram and code areas scroll inside their own containers.

## Decision

**Chosen option**: one dynamic route generated from data slugs, with a case study rail card, the tabbed inspection area, and prose sections adapted from your design files in `docs/ui/components/02-project-case-study/` to your built shell and components, on the data shapes in `src/types/index.ts` (basis: `docs/types.ts`, detail shape and tab list already defined; `docs/v0-prompts.md`, route `/systems/[slug]` with static params from slugs).

Inline rationale: your design files were generated against older component shapes, so this spec adapts them instead of copying them. The rail is the case study card from your design files, not the profile card from home and experience, because the screen target puts the short core stack labels and the demo and repo actions in that rail (runner up was the profile card rail, which would move those actions into the header and break the screen match). The flow viewer is built in this step, not left as an empty slot for step 6, because your design file for it is ready and the screenshot check in AC-6 needs one open diagram step (runner up was the empty slot, which ships an unfinished looking tab). Tabs reuse your installed Radix component in `src/components/ui/tabs.tsx` with line styling added in the panel file (runner up was the Base UI tabs file from your design files, which needs a new package and maintains a second tabs system). Demo and repo actions go through the artifact link component with the fixed labels from child spec 0004 (runner up was the hand written buttons in your design files, which duplicate the link guard and break the fixed label rule). Snippets are highlighted by an async server component using Shiki (a highlighter that colors code at build time and ships no highlighting code to the browser), handed into the client tabs panel as a slot (runner up was plain code in the client panel, which loses the colors this spec already requires, and a browser highlighter, which ships code for content that never changes). The rail renders once through the shell at every width (runner up was the duplicated mobile copy in your design files, which breaks your one rail node rule and puts two copy email buttons on the page).

## Feature design

**Data model sketch**: consumes the full case study entry from child spec 0001. No new data fields and no schema change. One types amendment: `CaseStudyScreenData` in `src/types/index.ts` changes its profile pick to `handle` and `email` only, because the mobile top bar needs your handle from profile data and the case study rail needs only your email for the copy button. Your GitHub and LinkedIn values are not part of this screen data, since this rail shows no social links.

**Page composition** (in render order):

1. Mobile top bar with your handle and the side panel menu, fed by the page links below.
2. The shell rail, rendered once, stacking first on small screens: back link labeled Back to Systems Index to `/#systems`, case eyebrow reading `CASE STUDY · {caseStudyNumber}` with the case title text, summary, short core stack badges, demo and repo actions, page links nav, copy email button.
3. Main column header: breadcrumb, H1, subtitle.
4. Tabbed inspection area with anchor id `inspection-panel`, named Interactive System Inspection for assistive technology.
5. Prose sections in data order, carried into the inspection area as the details tab content (see AC-3 and AC-4).
6. Next footer card, or the systems index card when no next slug is stored.

**Component inventory**:

| File                                                                    | Kind          | Owns                                                                                                                         |
| ----------------------------------------------------------------------- | ------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `src/app/systems/[slug]/page.tsx`                                       | server route  | slug generation, metadata, params lookup, screen data assembly                                                               |
| `src/components/02-project-case-study/02-project-case-study-screen.tsx` | server screen | mobile top bar, shell, loading and error states, page links derivation                                                       |
| `src/components/02-project-case-study/case-study-rail.tsx`              | server        | rail card content                                                                                                            |
| `src/components/02-project-case-study/case-study-detail.tsx`            | server        | main column: header, panel slots, prose, footer composition                                                                  |
| `src/components/02-project-case-study/prose-section.tsx`                | server        | one prose or bullets section                                                                                                 |
| `src/components/02-project-case-study/next-case-study-footer.tsx`       | server        | footer card for both the next and the null case                                                                              |
| `src/components/02-project-case-study/inspection-panel.tsx`             | client leaf   | Radix tabs shell and the tradeoffs list                                                                                      |
| `src/components/02-project-case-study/flow-viewer.tsx`                  | client leaf   | step buttons in a top row that scrolls sideways inside its own box, detail panel below the row, with its own selection state |
| `src/components/02-project-case-study/code-block.tsx`                   | async server  | Shiki highlighting and the code box chrome                                                                                   |

Your design files map onto this inventory with three adaptations you should expect in the build. Your hand written sheet drawer becomes the built `MobileHeader` component. Your hand written demo and repo buttons become the artifact link component, extended with one optional button appearance for the rail actions while keeping the default look everywhere else and keeping states and labels owned by child spec 0004. Your Base UI tabs file is not copied, and the line look comes from classes inside the panel file on your Radix tabs.

**State transitions**: the selected tab is local state inside the client tabs panel, defaulting to the details tab. The selected flow step is local state inside the flow viewer, defaulting to the first step in list order. The copy email button carries its own state from child spec 0005. No state touches the URL or any storage, so a shared link cannot preselect a tab or a step.

**API surface**:

| Surface                 | Reads                                                  | Interactive leaves                         |
| ----------------------- | ------------------------------------------------------ | ------------------------------------------ |
| `/systems/[slug]` route | one case study entry by slug, profile handle and email | tabs panel, flow viewer, copy email button |
| `generateStaticParams`  | the slug of every case study entry                     | none                                       |
| `generateMetadata`      | title and summary fields of the matched entry          | none                                       |
| `InspectionPanel` props | diagram slot, tradeoffs list, code slot                | tab picking                                |
| `FlowViewer` props      | step list                                              | step picking                               |
| `CodeBlock` props       | snippet file name, language, and code                  | none, it renders on the server             |

The route awaits the params promise, lists slugs from the data layer, sets metadata title to `<entry title> | Ahmad Hossamo` and description to the entry summary, and takes the framework not found path when the slug matches no entry. The page alone owns that path: when no entry matches, `generateMetadata` returns your root default title and description instead of failing. Before coding the route, read the current Next.js route and metadata guidance in `node_modules/next/dist/docs/`, per your `AGENTS.md` note that this Next.js version differs from older training data.

**Value sourcing**:

| Action                                | Value produced or shown                                                                                                               | Source                                                                                                                  |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Generate routes                       | slug list                                                                                                                             | `caseStudies` array in the data layer                                                                                   |
| Set metadata                          | title and description                                                                                                                 | entry title and summary fields                                                                                          |
| Render the rail                       | case number, title text, summary, short core stack labels | the matched entry fields, with labels derived from the verified stack list (at most five, in data order, matching the home project cards) |
| Render the rail actions               | demo and repo destinations or badges                                                                                                  | entry liveDemo and repo values through the artifact link component                                                      |
| Render page links                     | System Inspection plus one link per prose section                                                                                     | the fixed inspection anchor, plus section id and heading pairs from the entry in order                                  |
| Render the mobile top bar             | your handle and the same page links                                                                                                   | amended profile pick, plus the page links above                                                                         |
| Render the header                     | breadcrumb slug, H1, subtitle                                                                                                         | entry slug and title fields, subtitle field, Systems Index target `/#systems`                                           |
| Render diagram steps                  | layer name and label per button                                                                                                       | stored layer value mapped to a plain name (Client, API, Queue, AI, Database, per child spec 0004), plus the label field |
| Render the step detail                | contract and failure note of the selected step                                                                                        | the selected node detail field, first step by default                                                                   |
| Render tradeoffs                      | DECISION label with the number padded to two digits, decision, reasoning, badge text reading Prevents plus the failure mode prevented | list order gives the number; fields from each entry tradeoff                                                            |
| Render the code tab                   | file name, language, highlighted code markup                                                                                          | entry snippet fields, highlighted by the code block at build time                                                       |
| Render prose                          | headings, paragraphs or bullets per section                                                                                           | entry prose section list in order, by kind                                                                              |
| Render the next footer                | next title and target                                  | stored next slug, with the title derived from the target entry by the data layer                                      |
| Render the footer when no next exists | fixed card wording and the systems index target                                                                                       | wording decided in AC-5, target `/#systems`                                                                             |
| Copy the email                        | your email address                                                                                                                    | profile email through the amended pick                                                                                  |

**Key invariants**:

1. The page never renders a case study that failed validation. Invalid entries stop the build in child spec 0001, and a slug with no entry takes the not found path instead of rendering.
2. Tabs change what is visible, never what data exists. All four panels receive server rendered content as props or slots, so picking a tab only toggles visibility in the browser.
3. Snippet highlighting runs only at build time inside the async server code block. It builds one fine grained highlighter that preloads only the languages present in snippet entries plus two themes, `github-light` for light mode and `github-dark` for dark mode (runner up theme pair was the vitesse pair, which reads less neutrally against your zinc palette), then calls the Shiki html renderer with both themes and places the finished markup in a scrollable box under a file name and language header. A small block in `src/app/globals.css` switches the emitted color variables under your existing `.dark` class. No highlighting code ships to the browser. An unsupported language value fails the build, because the renderer cannot guess a grammar. The current entries use `typescript`, a supported Shiki language id. The highlighted markup comes only from validated local data at build time, so inserting it by markup prop opens no user input path.
4. The rail node renders exactly once through `AppShell` at every width, and one page links array feeds both the rail nav and the mobile side panel. The rail width comes from the shell `railClassName` prop with `lg:w-70`, matching the 280px intent in your design files without selector hacks.
5. The main column header owns the single H1. The rail title and case number are plain styled text, prose headings are H2, and tradeoff decisions are H3 inside the panel.
6. Lists key by stable position or id, never by text content: prose paragraphs and bullets and tradeoff cards by index, flow steps by node id.
7. No new packages in this step. Tabs come from your installed Radix component, and highlighting uses the installed `shiki` package.

**Security model**: public read only page with no sign in, write path, or compliance scope. The snippet is published source text you chose to show, so treat it as public forever and never paste secrets into it. External demo and repo links follow child spec 0004 rules, opening in a new tab with safe relationship attributes. Your email address is public static text by your own choice in the umbrella security model.

**Configuration required**: none. No environment variables, no new packages.

**Critical test scenarios**:

1. Happy path: open `/systems/meawtube`, confirm the rail shows the short core stack labels and a pending badge for the demo, the page has exactly one H1 and one copy email button, then switch through all four tabs, read the prose in the default details tab, and read each tradeoff and the highlighted snippet with file name and language visible, verifies **AC-2**, **AC-3**.
2. Interaction case: pick the second flow step by click and by keyboard. The detail panel changes to that step detail, and the first step shows by default before any pick, verifies **AC-3**.
3. Happy path: follow the next footer from the first case study to the second, verifies **AC-5**.
4. Fallback case: open `/systems/ai-powered-job-board`, whose stored next slug is null. The footer card links to `/#systems`, verifies **AC-5**.
5. Failure case: render the code block with an unsupported language value. The build time highlight call fails, and the production build stays red until the value is fixed, verifies **AC-3**. Open `/systems/does-not-exist`. The framework not found path runs instead of rendering a page, verifies **AC-1**.
6. Small screen case: open every case study page at 375px wide. The page never scrolls sideways, the diagram step row and the code box scroll inside their own containers, and the rail card stacks above the header with page links reachable, verifies **AC-6**.
7. Visual case: compare the page against its PNG file at desktop width and 375px, including one open diagram step and the code tab, verifies **AC-6**.
8. Screen state case: render the screen in loading and error states. The skeleton and the error card show in the main column while the top bar and rail stay intact, verifies **AC-2**.

## Build plan

The order follows the project build approach, Tracer Bullet (basis: `AGENTS.md`, `docs/scope/scope.md` header), meaning the route thread works end to end first and each later task thickens the working page.

1. Amend the profile pick in `CaseStudyScreenData` to handle and email in `src/types/index.ts`, then add the route at `src/app/systems/[slug]/page.tsx` with slug generation, metadata, params lookup, and the not found path, plus the screen component with the mobile top bar, shell, page links, loading and error states, rail card, and main header. A case study page now renders real content end to end, satisfies **AC-1**, **AC-2**, **AC-6**.
2. Add the main column composition with ordered prose sections and the footer card for both the next case and the null case, satisfies **AC-4**, **AC-5**.
3. Add the flow viewer as a client leaf with internal selection and plain layer names, and the client inspection panel on your Radix tabs holding the diagram viewer and the tradeoffs list, satisfies **AC-3**.
4. Add the async server code block with Shiki dual theme highlighting, the theme variable block in `src/app/globals.css`, and the code slot wiring into the panel, satisfies **AC-3**, **AC-6**.
5. Extend the artifact link component with the optional button appearance for the rail actions, keeping its default look, states, and labels unchanged. Task 1 ships with the current component look, so this polish task stays contained and cannot change link behavior, satisfies **AC-2**, **AC-6**.
6. Add tests following your built screen test patterns: the case study screen (rail contents, single H1, single copy email button, prose kinds in order, both footer branches, loading and error states), the flow viewer (default step, picking by click and keyboard, plain layer names), the inspection panel (tab labels, tradeoff contents, code slot contents), the code block (file name and language, highlighted markup present, unsupported language fails), and the route helpers (slug list matches the data layer, metadata from entry fields), satisfies **AC-1**, **AC-2**, **AC-3**, **AC-4**, **AC-5**.
7. Run linting, the test suite, and the production build with static output. Then capture each case study page at desktop width and 375px, including one open diagram step and the code tab, and compare against `docs/screens/02-project-case-study.png` with an image capable model, satisfies **AC-6**.

## Consequences

**Positive**:

1. Step 5 ships the complete page, diagram included, so the screenshot check compares a finished surface instead of a placeholder.
2. Every piece reuses what steps 1 to 4 already proved, the shell, the artifact link, the copy button, the Radix tabs, and the data layer, so no new package or pattern enters the codebase.
3. A new case study entry becomes a full page with no route work, and tabs keep the three proof artifacts one click apart without a punishing scroll.

**Negative / tradeoffs**:

1. The umbrella build plan wording for steps 5 and 6 goes stale, because the flow viewer moves into this step. Step 6 keeps the mobile containment proof for the viewer and code blocks plus the badge and selected step screenshot states. The wording update is listed in Follow-up.
2. This page rail shows case facts instead of your profile, so your GitHub and LinkedIn links do not appear on case study pages. Your email stays one click away in the rail and in the mobile top bar your handle stays visible, so contact stays short. This matches your screen target, and it is the accepted cost of that target.
3. Highlighting adds an async server component and a small theme block in your global styles to know about. It buys editor accurate colors with zero browser cost, and each snippet language must be a supported Shiki language id or the build fails.
4. Tab state and flow state are browser only, so a shared link cannot point at a preselected tab or step. Acceptable for a portfolio read.

**Neutral**:

1. The data layer currently holds two case studies, while the scope names four systems. Pages for the other two systems appear automatically when their entries land, with no route change.
2. Prose depth is enforced by child spec 0001 minimums, so thin pages cannot sneak through this build.

## Follow-up

- [ ] Update the build plan wording in `docs/specs/0001-portfolio-core/index.md` for steps 5 and 6: step 5 now includes the flow viewer, and step 6 keeps mobile containment for the diagram and code blocks plus the badge and selected step screenshot states.
- [ ] Commit your design files in `docs/ui/components/02-project-case-study/` together with the other design sources listed in the umbrella Follow-up, so a fresh clone keeps the layout record this spec adapts.
- [ ] You supply demo addresses as they become real. Until then the rail shows pending badges by design, per child spec 0004.
- [ ] Optional agent skill, searched and not installed: `shiki-code-blocks` from `andrelandgraf/fullstackrecipes` (252 installs, 22 repository stars at search time) covers server side Shiki blocks with light and dark themes. It stayed below the quality bar for automatic install, and the official Shiki Next.js guidance linked in `rationale.md` covers this slice. Revisit only if highlighting needs grow past one snippet per case study.
- [ ] The `vercel-react-best-practices` skill shaped the server and client split in this spec and is not yet referenced in your root `AGENTS.md`. Adding a one line pointer there belongs at root level, since framework conventions apply to every file.
