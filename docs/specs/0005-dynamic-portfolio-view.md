# 0005. Dynamic Portfolio View

**Date**: 2026-12-29

**Status**: Built and verified (2026-12-29)

Feature 18 from `docs/scope/scope-upgrades.md`. Gives one static site two views, `full-stack` and `ai`, chosen with the `?profile=` query flag from a single validated variant config, with no new package and no server.

## Summary

Every page of the site ships the same content in two views: the Full-Stack view and the AI view. The `?profile=ai` flag picks the AI view. With no flag, or an unknown value, the page shows Full-Stack, which is the view written into the HTML. Each page carries both views' markup in its static HTML: the visible default and a second copy hidden beside it. A small script on the page shows the view the URL asks for, so the header switch changes the page with no reload. Headline, subline, skills, project order, experience order and the resume PDF all follow the chosen view, drawn from a single typed config that may only reorder or relabel facts already backed by the CV.

## Requirements

**User stories**:

1. As a hiring lead looking for an AI role, I want the site to open on my AI profile with one switch or link, so that the first screen speaks to the AI work I care about without contradicting the CV.
2. As a visitor, I want the chosen view to stay with me as I move to a case study, the resume, the skills page or the next project, so that the site does not reset while I browse.
3. As the owner, I want every variant built from one validated config of existing slugs, skill groups and experience ids, so that a variant can never show a claim the CV does not back.

**Acceptance criteria**:

- **AC-1**: The variant ids are `full-stack` (default) and `ai`. The URL flag `?profile=` selects the view. With no flag, or any value other than a known variant id, every page shows the `full-stack` view. The default view is always the visible content in the static HTML of every page, before any script runs; the `ai` markup is in the same HTML, hidden.
- **AC-2**: A new typed data file (`src/data/profile-variants.ts`, Zod validated at build time) holds one entry per variant. Each entry carries its own `headline` and `subline` text, an order of existing case study slugs, an order of existing skill group ids, and an order of existing experience ids. Order arrays are full permutations of the existing lists; a missing or unknown id fails the build. No variant introduces a claim, date, title or skill outside the CV. The headline for `full-stack` is "Full-Stack Software Engineer" (unchanged), the headline for `ai` is "AI-Enabled Software Engineer" (the AI CV title).
- **AC-3**: One selector function (`getPortfolioView(variantId)`) reads the variant config and returns the view data for that variant: a `profile` whose `headline` and `summaryProse` are that variant's text, its `projects` in that variant's order, its `experience` in that variant's order, its `skillGroups` in that variant's order filtered by each group's `variants` list, and its `resume`. Screens take the selected view as data and render one view per page wrapper; there are no per-variant components and no `variant === "ai"` branch in any screen.
- **AC-4**: `/skills` follows the variant: the `ai` group shows only for the `ai` variant, the four shared groups show for both, in the order the variant config names. The page reads the view through the selector; `skillsForPositioning` in `src/data/index.ts` stays the one filter and is called by the selector.
- **AC-5**: `/resume` follows the variant. `/resume?profile=ai` serves the AI PDF and full-stack facts; with no flag it serves the full-stack PDF. The `defaultResumePositioning` constant is removed in favour of the single `defaultProfilePositioning` (`full-stack`); `/resume` and `/skills` and the home page all read `defaultProfilePositioning`. The existing `ResumePositioningSwitch` is reused with its `onSelect` wired to the URL flag.
- **AC-6**: The header carries one variant switch on every page (desktop header and the mobile drawer), built from the same `ResumePositioningSwitch` and the same option list as `/resume`. Selecting a variant updates the page with no reload, updates the URL to `?profile=<id>` (dropping the flag when returning to `full-stack`), and shows the matching view on the page. The switch option labels are the variant names, not the full CV titles the resume switch used; the option list lives in one place (`resumePositioningOptions` or its rename), so both switches read the same entries.
- **AC-7**: Internal links keep the active flag so the view does not reset mid-visit: the home rail links to `/experience`, `/skills`, `/resume`; the case study next link and "All systems" link; the 404 list links; and the resume rail back link. On static HTML the hrefs carry no flag; a small client script adds `?profile=<id>` to links marked for it when the active variant is not the default, and leaves them clean for `full-stack`. External links, mailto links, PDF anchors and in-page `#anchor` links are never rewritten.
- **AC-8**: Metadata is not duplicated per variant at build time (a static export cannot see the query string). Feature 13 owns the per variant title and description and reads them from the variant config's `headline` and `subline`. This spec only requires that the variant config exposes those two fields so feature 13 can read them without a second source.
- **AC-9**: Tests cover: the variant schema rejects a missing or unknown slug, skill group id or experience id in an order array; the selector returns default order for `full-stack` and the reordered view for `ai`; an unknown flag value resolves to `full-stack`; `/skills` under `ai` includes the `ai` group and the shared groups; `/resume` under `ai` serves the AI PDF; existing `/resume` and `/skills` tests are updated to the unified default.

## Decision

**Chosen option**: each page renders two server built view wrappers (one per variant, the default visible and the other hidden, marked with a `data-profile-view` attribute), a tiny inline script in `layout.tsx` sets a `data-active-variant` value on `<html>` before paint so CSS shows only the active wrapper, and a small client `ProfileVariantProvider` keeps the switch, the URL and the marked links in step.

**Implementation skills**: `vercel-react-best-practices` (`vercel-labs/agent-skills`, `.agents/skills/vercel-react-best-practices/`)

## Feature design

**Data model sketch**:

- `src/data/profile-variants.ts`: `rawProfileVariants: Record<ResumePositioning, RawProfileVariant>` with two entries. Per entry: `id` (the map key), `label` (short switch label, e.g. "Full-Stack" and "AI"), `headline`, `subline`, `projectSlugs: string[]`, `skillGroupIds: string[]`, `experienceIds: string[]`.
  - `full-stack`: headline "Full-Stack Software Engineer", subline equal to the current `profile.summaryProse`, `projectSlugs` in the CV order (Hamsah when feature 16 lands, then MeawTube, then AI-Powered Job Board; today the two slugs in their existing order), `skillGroupIds` in the existing `skills.ts` order (`languages`, `frameworks`, `data`, `devops`; `ai` is not included as it is filtered out by its `variants` list), `experienceIds` in the existing order (`freelance-fullstack`, `highfive-cofounder`, `scs-icdl-instructor`).
  - `ai`: headline "AI-Enabled Software Engineer", subline a text that keeps every fact of the full-stack subline plus the AI-assisted features work, `projectSlugs` with the AI-Powered Job Board first then MeawTube then Hamsah (the CV's AI billing), `skillGroupIds` with `ai` first then the shared groups in the existing order, `experienceIds` with `freelance-fullstack` first then the rest in the existing order.
- `src/data/schema.ts`: `profileVariantSchema` with non-empty string fields, and order arrays of at least one non-empty string. A cross-entry check in `src/data/index.ts` verifies each order array is a permutation of the real list (`caseStudies` slugs, `skillGroups` ids, `experienceEntries` ids) and throws a named error naming the variant and the unknown or missing id when it is not.
- `src/data/index.ts`: `defaultProfilePositioning` stays `"full-stack"`. `defaultResumePositioning` is removed, `resumeAssets` stays the validated map keyed by `ResumePositioning`. `resumePositioningOptions` is renamed to `profileVariantOptions` with short labels, and kept as the single option list both switches read. New `profileVariants: Record<ResumePositioning, PortfolioView>` built once at module load through `getPortfolioView`, and `getPortfolioView(variantId: ResumePositioning): PortfolioView`.
- `src/types/index.ts`: `PortfolioView { variant, profile: EngineerProfileHero, projects: ProjectIndexCard[], experience: ExperienceEntry[], skillGroups: SkillGroup[], resume: ResumeAsset }`. `SkillsData` gains no field; `ResumeViewerData` unchanged.

**State transitions**: none persisted. The active variant starts as the URL flag value, or the default when absent or unknown. The switch, the URL and the link rewriting are client state on the active variant; the server HTML is fixed at build time.

**API surface** (module exports and page DOM, no network surface):

| Surface                                                                  | Reads                                                                                                      | Interactive leaves                                                   |
| ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Every page wrapper                                                       | `getPortfolioView("full-stack")` and `getPortfolioView("ai")` rendered as two `data-profile-view` wrappers | `ProfileVariantProvider` (client): switch, URL update, link flagging |
| `/`, `/experience`, `/skills`, `/resume`, `/systems/[slug]`, `not-found` | one `ProfileViewData` pair and the variant options                                                         | the header switch                                                    |
| `/resume`                                                                | `resumeAssets[activeVariant]`                                                                              | `ResumePositioningSwitch` wired to the flag                          |
| inline script in `layout.tsx`                                            | `location.search`                                                                                          | none                                                                 |

**Value sourcing**:

| Action                             | Value produced or shown     | Source                                                                                                                   |
| ---------------------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Pick the active view               | variant id                  | `?profile=` query value, validated by `resumePositioningSchema`, else `defaultProfilePositioning`                        |
| Show the default view in HTML      | visible wrapper content     | `getPortfolioView("full-stack")` from validated config                                                                   |
| Show the active view with no flash | which wrapper is visible    | inline script sets `data-active-variant` on `<html>` from the query; CSS keys on it                                      |
| Render headline and subline        | text per variant            | `profileVariants[id].headline` and `.subline`                                                                            |
| Render project order               | card order                  | `profileVariants[id].projectSlugs` mapped over `projectIndexCards`                                                       |
| Render experience order            | entry order                 | `profileVariants[id].experienceIds` mapped over `experienceEntries`                                                      |
| Render skills order and groups     | group order and showing     | `profileVariants[id].skillGroupIds` filtered by `skillsForPositioning(activeVariant)`                                    |
| Render resume                      | PDF url, file name, facts   | `resumeAssets[activeVariant]`                                                                                            |
| Switch variant                     | new URL and visible wrapper | `ProfileVariantProvider` onSelect: push `?profile=<id>` or drop it, set `data-active-variant`, show wrapper              |
| Keep the flag on internal links    | href query for marked links | `ProfileVariantProvider` rewrites hrefs of `[data-profile-link]` from the active variant; `full-stack` leaves them clean |
| Per variant metadata (feature 13)  | title and description       | `profileVariants[id].headline` and `.subline`                                                                            |

**Key invariants**:

1. Every page's static HTML has the full-stack view as its visible content and both wrappers in the DOM; with JavaScript disabled the site still reads as the full-stack portfolio.
2. No variant config value is a new fact: every slug, group id and experience id must exist in the validated data, and both order arrays must be full permutations, enforced at build time.
3. No screen imports the variant config or branches on the variant id; screens receive view data.
4. The switch, the URL and the marked links always agree on one active variant; an unknown flag value shows the default and leaves the URL as it was.
5. `defaultProfilePositioning` is the single default; no second resume default exists.

**Security model**: public read only pages, static export, no forms, no tracking, no server state. Unchanged.

**Configuration required**: none.

**Critical test scenarios**:

- Happy path: `/` with no flag renders the full-stack headline and project order as visible HTML and the AI headline in the hidden wrapper; the provider shows the full-stack wrapper, verifies **AC-1**, **AC-3**.
- Variant case: with `?profile=ai` the provider activates the AI wrapper; headline, subline, project order and experience order come from the AI config, verifies **AC-1**, **AC-3**.
- Unknown flag case: `?profile=unknown` resolves to `full-stack` and the URL is not changed, verifies **AC-1**.
- Build failure case: remove an id from a variant order array or add an unknown slug; the build throws naming the variant and the id, verifies **AC-2**.
- Skills case: `/skills` under `ai` shows the `ai` group first and the shared groups; under `full-stack` it shows only the shared groups, verifies **AC-4**.
- Resume case: `/resume` with no flag serves the full-stack PDF; with `?profile=ai` it serves the AI PDF and its facts, verifies **AC-5**.
- Switch case: selecting AI in the header switch updates the visible view and the URL without a reload; selecting Full-Stack drops the flag, verifies **AC-6**.
- Link case: on `?profile=ai`, the rail links, next system link and back link carry `?profile=ai`; on the default they have no query; PDF and mailto anchors are untouched, verifies **AC-7**.
- No script case: with JavaScript disabled each route shows the full-stack view only and no hidden AI text is visible, verifies **AC-1**.

## Build plan

1. Add `profileVariantSchema` in `src/data/schema.ts`, `src/data/profile-variants.ts` with the two entries, the permutation check in `src/data/index.ts`, and `getPortfolioView`, `profileVariants`, `profileVariantOptions`; remove `defaultResumePositioning`, satisfies **AC-2**, **AC-3**.
2. Add the `PortfolioView` type and switch every page (`/`, `/experience`, `/skills`, `/resume`, `/systems/[slug]`, `not-found`) to pass both views through one wrapper pair, with the default visible and the `ai` wrapper hidden, satisfies **AC-1**, **AC-3**, **AC-4**, **AC-5**.
3. Add the inline script in `layout.tsx`, the CSS rule keyed on `data-active-variant`, the `ProfileVariantProvider` client component (query read, switch, URL update, marked link rewrite) and the header switch in `AppShell`/`MobileHeader`, satisfies **AC-1**, **AC-6**, **AC-7**.
4. Mark internal links with `data-profile-link` and wire `/resume`'s switch to the shared provider; keep PDF and mailto anchors unmarked, satisfies **AC-5**, **AC-6**, **AC-7**.
5. Update resume, skills and home tests to the unified default and the view data, and add the variant, selector, unknown flag and permutation tests, satisfies **AC-8**, **AC-9**.

## Migration plan

**Strategy**: no migration needed (static site, no stored data).

**Phases**:

1. Data layer: add the variant config and the selector; remove `defaultResumePositioning` so every reader uses the one default.
2. Page layer: wrap each page's content in the two variant wrappers.
3. Client layer: inline script, provider, header switch, link marking.

**Rollback**: one commit revert per phase; the site stays static HTML throughout.

**Risks**: the hidden duplicate doubles the HTML of each page; a screen that reads the variant config directly would break the no per variant component rule; link rewriting must not touch PDF, mailto or `#anchor` links.

## Build notes (2026-12-29)

- Data: `src/data/profile-variants.ts` holds the two entries, `profileVariantSchema` lives in `src/data/schema.ts`, and `src/data/index.ts` exports `profileVariantOptions`, `profileVariants`, `getPortfolioView`, and runs the build-time permutation check for `projectSlugs`, `skillGroupIds`, `experienceIds` (unknown, repeated or missing id throws naming the variant and field). `defaultResumePositioning` and `resumePositioningOptions` are removed; `defaultProfilePositioning` is the single default.
- Both views render through `ProfileViews` (`src/components/shell/profile-views.tsx`). The rail hero wraps only its headline and summary; the shell, section ids and nav render once, so ids stay unique and the header switch appears once per page. Non-default views get variant-scoped anchor ids (`viewIdPrefix`, e.g. `ai-skill-ai`, `ai-role-...`).
- `ProfileVariantProvider` (`src/components/shell/profile-variant-provider.tsx`) is a client leaf mounted in the root layout; options and default arrive as props so the client bundle never imports the data index (`node:fs`). It adopts the URL flag on mount and on `popstate`, and `setVariant` writes `history.pushState` (no reload). `HeaderVariantSwitch` is the `ResumePositioningSwitch` wired to that state, shown in the rail hero and the mobile drawer.
- CSS in `src/app/globals.css`: `[data-profile-view="ai"]` is hidden by default, and the pre-paint script in `layout.tsx` sets `data-active-variant` on `<html>` before first paint; with JavaScript disabled the full-stack view shows.
- Subline length: the user set the variant subline to 20 words or fewer, enforced by `profileVariantSchema` and covered by a test.
- Internal `next/link` and rail links carry `data-profile-link`; the provider rewrites their `href` per active variant. PDFs, mailto and external links are never rewritten (`withProfileFlag` refuses `.pdf` paths as a second guard).
- Verified: `tsc --noEmit`, `bun run lint`, 43 test files / 283 tests pass, `next build` produces the 7 static routes. Browser check against the built export (Playwright/Chrome): default full-stack view visible with AI hidden, `?profile=ai` swaps view and headline/order, unknown flag falls back to full-stack without changing the URL, header switch updates view and URL with no document reload and drops the flag on return to default, marked links carry the flag, PDF and mailto anchors untouched, `/skills?profile=ai` shows the AI group first, `/resume?profile=ai` serves the AI PDF, no-JS shows full-stack only, 0px sideways scroll at 375px.
- Known, pre-existing: Next's static export never emits `next/link` RSC prefetch payloads, so the browser logs 404s for `__next.*.txt` requests on link prefetch. Same as the PDF prefetch noted in spec 0003; not introduced by this feature.

## Consequences

**Positive**:

1. One static export serves both profiles, with no server and no new package.
2. All variant copy and order live in one validated file; a new variant is one entry and type errors point at every place that must read it.
3. Search engines see the full-stack copy in the HTML and all copy is in the page source.

**Negative / tradeoffs**:

1. Each page's HTML roughly doubles because both views are present; on large pages this is noticeable in view source.
2. The active variant is applied by a client script, so per variant metadata waits for feature 13 and an inline script is a small piece of code outside React.
3. With JavaScript disabled the site stays on the full-stack view; the AI view is not reachable.

**Neutral**:

1. `resumePositioningOptions` becomes `profileVariantOptions` with short labels; the two switches share one list.
2. The variant ids stay `ResumePositioning`; the type name may be renamed to `ProfileVariant` in a later cleanup.

## Follow-up

- [ ] Feature 13 reads per variant title and description from `profileVariants[id].headline` and `.subline`.
- [ ] Feature 16 must keep the Hamsah slug in both variant project orders when it lands.
- [ ] `vercel-react-best-practices` conventions are not yet listed in root `AGENTS.md`; they belong at root level as a framework skill.
