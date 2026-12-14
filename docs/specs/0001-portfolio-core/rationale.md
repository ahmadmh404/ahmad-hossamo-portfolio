# 0001. Portfolio Core Rationale

**Date**: 2026-12-11

## Context

> Premise note: This topic spans six distinct decisions (one per Slice 1 scope feature). This umbrella spec holds the shared frame (routes, shell, metadata, build order) and each child spec owns one feature decision, so no single file tries to decide everything.

The scaffold from phase 1 gives you a working Next.js setup with a smoke test shell and nothing portfolio shaped yet. Slice 1, as listed in `docs/scope/scope.md`, needs six features: a content data layer, an overview and experience timeline, case study pages, artifact links with diagrams, contact actions, and a downloadable resume. Each row already carries a plain language goal and a done condition, so the design work is turning those rows into buildable contracts.

The product rule in `docs/project-doc.md` shapes every choice here: every technical claim must link to an inspectable artifact, such as a working demo, a public repository, or a concrete diagram or code breakdown. That rule forbids inventing metrics, skill scores, and placeholder addresses. It also means missing real addresses (demo links, repo links, social links, the resume file) must show as an explicit pending state, because a single dead link tells a senior reviewer the page was not cared for.

Two forces pull in opposite directions. Your project doc and `CLAUDE.md` require static pages with zero runtime backend needs, content validated at build time, and small interactive leaf components. At the same time, the real facts those pages need are not all supplied yet. Project link addresses, exact experience dates and highlights, per case study architecture details, and the resume PDF all still live with you. The design must lock every shape and rule now, while leaving named placeholders (pending link states, owed facts) where your input is still required.

A design source already exists outside the scope file. The files under `docs/screens` hold five screens, each with an HTML structure file and a PNG visual target, plus an anchor shell image and a types file that defines the data shape for every screen. Those files agree with the scope routes and with the proof backed rule, including disabled badges for pending and private links. The spec treats them as the visual contract, and verification compares rendered pages against the PNG files.

## Options considered

### Option 1: Umbrella spec with one child per feature, TypeScript modules, separate pages

One umbrella decision holds routes, shell, metadata, and build order. Six child specs own the data layer, overview and timeline, case study pages, links and diagrams, contact actions, and resume page. Content lives in TypeScript data files checked by Zod (a library that verifies data shape at build time), and each screen is its own route. This is the chosen option (basis: `docs/scope/scope.md`, one row per feature with its own done condition; `docs/types.ts`, screen data shapes already defined in TypeScript).

**Pros**:

1. Each feature keeps its own acceptance criteria and build steps, so `/develop` and `/check verify` can work slice by slice.
2. The screen data shapes in `docs/types.ts` become the view contracts directly, with no translation layer.
3. Shared concerns (shell, links, metadata) get decided once in the umbrella or one child, instead of six times.

**Cons**:

1. Prose inside TypeScript objects is harder to skim than plain documents when you edit content by hand.
2. Eight files is more writing up front than one long spec.

### Option 2: One single page spec with MDX content files

All screens and prose live in one long spec, and case study text lives in MDX files (documents mixing prose with code) using the `next-mdx-remote` and `gray-matter` packages already installed in phase 1 (basis: `docs/specs/phase-01.md`, approved packages for content work).

**Pros**:

1. Long case study prose reads like a document while you write it.
2. The phase 1 packages already sit in `package.json`, so nothing new is needed.

**Cons**:

1. The screen contracts in `docs/types.ts` already replaced an MDX payload with typed prose sections, so MDX means a second shape to keep in step with the screen types.
2. One long page buries each case study, which weakens the shareable link per case study that a reviewer needs.
3. One spec file carrying six features makes acceptance checks mushy, because a failure rarely points at one feature.

### Option 3: Six unrelated top level specs with no umbrella

Each scope feature gets a standalone spec at the top level, and shared concerns get decided inside whichever spec builds first.

**Pros**:

1. Each spec stays small and independently numbered.
2. Features can be built in any order without a shared frame.

**Cons**:

1. The shell, routes, link states, and metadata rules would be decided early and then repeated or contradicted by later specs.
2. Build order across features becomes tribal knowledge instead of a written rule, which fights the tracer bullet approach in the scope (basis: `docs/scope/scope.md` header, build approach).

### Option 4: Home page only, with timeline and resume as sections

The whole portfolio is one page. Experience, case studies in full, and resume access all sit as sections on home, with no per case study route.

**Pros**:

1. One route to build and test.
2. A reviewer sees everything on one scroll.

**Cons**:

1. Case studies become very long sections, and there is no single link to send for one system.
2. The screen set in `docs/screens` already defines separate routes for experience, systems, and resume, so this option throws away a finished design contract.
3. Deep diagram and tradeoff content at full length on home fights fast scanning, which is the stated job of the overview (basis: `docs/project-doc.md`, scan first, then inspect deep dives).

## Rationale

The umbrella shape wins because the six scope features share one frame and differ in one decision each. Routes, shell, metadata, and the not found page are slice level facts, so they live in the umbrella index. Everything else (field shapes, link states, copy behavior, resume file handling) belongs to exactly one feature, so each child spec can be read and built alone. This matches how the scope already slices the work and how the build approach wants thin working slices in order (basis: tracer bullet slices, foundations before features).

TypeScript modules win over MDX files for one concrete reason: your screen contracts already exist in TypeScript. The types file defines profile, experience, education, case study, flow node, tradeoff, snippet, prose section, and resume shapes, and its comments state that typed prose sections replaced an MDX payload so the page layer needs no MDX library. Building the data layer to those shapes means validation, types, and screens all speak one language. MDX would work, and it stays the runner up if prose editing ever hurts enough to justify a second shape, but today it buys document comfort at the price of a translation layer and a drift risk between file frontmatter (facts at the top of a document file) and screen types.

Separate pages win because the screen set already designs them, and because a case study deserves its own address. A reviewer who wants to judge one system should be able to open one link and read that system alone, with its diagram, tradeoffs, and snippet together. Home stays a scanning surface: profile, project index cards, compact experience, education, and contact actions.

The smaller choices follow the same pattern. Missing links render as disabled badges (Link pending, Repo private) because hiding a link leaves a reviewer guessing whether you forgot it, and the types file already specifies badge rendering. Diagrams use clickable steps because the data shape gives each step a detail field holding its data contract and failure handling note, and a static picture would strand that field unused. The resume page shows a viewer when the file exists and a pending card when it does not, because the scope requires direct access with no form, and a build that hard fails on a missing PDF would block every other slice. Firm minimums per case study (at least 3 flow steps, at least 2 tradeoffs, problem and architecture and failure prose, exactly 1 snippet) turn the proof backed rule into a build check instead of a hope.

One more force sits under all of this: nothing here needs a new package. Zod, Lucide icons, and the seven interface primitives are installed, and the data layer needs no MDX parser once content lives in TypeScript. Boring and already present beats new and exciting for a static portfolio (basis: `CLAUDE.md`, never install a package without asking; `docs/specs/phase-01.md`, approved package list). The MDX packages from phase 1 simply stay unused until a later spec decides their fate. The highlighting package from phase 1 gets used for case study snippets: web checks during the cross check fixes confirmed that Shiki renders in server components at build time, so visitors download finished colored markup and zero highlighting code, while browser side highlighters ship their library to every reader for content that never changes after the build (basis: Shiki Next.js integration guidance in References).

## References

**Project sources** (verifiable, in this repo):

1. `CLAUDE.md`: stack, static output rules, package approval rule, and working agreements.
2. `docs/project-doc.md`: proof backed rule, out of scope list, and shipping conditions.
3. `docs/scope/scope.md`: Slice 1 feature rows, done conditions, build approach, and deferred list.
4. `docs/specs/phase-01.md`: completed foundation, installed packages, and interface primitives.
5. `docs/types.ts`: screen data shapes, link states, and flow node contract.
6. `docs/screens/`: five screen HTML and PNG pairs, plus `docs/anchor.html` and `docs/anchor.png` for the shell.
7. `docs/v0-prompts.md`: screen build prompts, route names, and the shell component list.
8. `package.json`: installed versions, including Zod and the interface primitive libraries.

**Practices & standards**:

1. Tracer bullet slices: thin vertical slices that work end to end, then thicken.
2. Fail at build time: invalid content stops the build with a named error, instead of rendering a broken page.
3. Progressive enhancement: static HTML first, small interactive leaf components second.
4. Proof backed claims: every technical claim links to an inspectable artifact or shows a pending state.

**Links** (web verified only, `sources+links` level only):

1. Next.js: https://nextjs.org/
2. TypeScript: https://typescriptlang.org/
3. Tailwind CSS: https://tailwindcss.com/
4. shadcn/ui: https://ui.shadcn.com/
5. Vercel: https://vercel.com/
6. Zod: https://zod.dev
7. Shiki for Next.js (server component rendering): https://shiki.style/packages/next

## Evidence inventory

1. Screen routes confirmed in `docs/v0-prompts.md`: home at `/`, case studies at `/systems/[slug]`, timeline at `/experience`, resume at `/resume`, and the not found screen.
2. Case study slugs confirmed in the same file: `meawtube`, `ai-job-board`, `clinewatch`, `multi-tenant-saas`.
3. The MeawTube mock fixture in that file carries 5 flow steps (client, api, queue, ai, db), 2 tradeoffs, and one code snippet. The firm minimums in child spec 0001 sit at or below that depth so real entries can meet them.
4. Installed packages confirmed in `package.json`: Next.js, React, TypeScript, Tailwind CSS, Zod, Lucide, seven interface primitives, plus `next-mdx-remote`, `gray-matter`, and `shiki` from phase 1. The two MDX packages stay unused under this decision. `shiki` renders case study snippets at build time under child spec 0003, using a fine grained highlighter with only the languages present in entries.
5. Source size is small (10 TypeScript and TSX files under `src/`), so the design read the page and layout files directly. No codebase scout subagent was needed.
6. Git state at design time: branch `main`, zero commits behind the remote, and the design files under `docs/` untracked. The follow up list in the umbrella index covers committing them.
7. A cross check by a second model found 14 completeness gaps and 6 soundness notes. The owner approved fixes 1 to 5 (navigation and anchor, metadata table, resume type amendments, internal resume link, slug only references) and rejected fix 6 (exact prose section ids), so prose topics stay as ordered sections validated by presence and order in child spec 0001. The remaining gaps stay open for a later pass. Snippet highlighting was settled in the same round: web checks on 2026-12-11 compared build time server rendering against browser side highlighters, and Shiki won because snippet content is fixed at build time. An agent skill search for Shiki found one relevant candidate below the quality bar, so no skill was installed (child spec 0003 follow up).
