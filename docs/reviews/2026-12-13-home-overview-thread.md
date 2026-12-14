# Review, main, 2026-12-13

**Reviewed by**: Meta Muse Ember 1.1 free (author on Kilo Auto (kilo-auto/free))
**Reviewer note**: Claude Opus was first choice for this review. Payment failed, so this free strong model stands in as reviewer. The author and reviewer are still from different model families.
**Scope**: 44 files, uncommitted (28 tracked changes plus 16 untracked step 3 files, with the untracked docs trees noted only as a scope question)
**Verdict**: Changes requested

## Summary

You built the home overview thread from validated data: hero contact row, project cards with honest link badges, compact experience list, education line, and the copy email leaf. The artifact link states, clipboard behavior, and short stack labels are solid and well tested, and typecheck, lint, tests, and the static build all pass. The headline issues are structural: the hero renders twice in the page source, the shared shell guarantee moved out of the root layout into the home screen alone, and several new interaction paths have no test coverage yet.

## Major

### 🟠 Hero renders twice in the DOM, `src/components/01-engineering-overview/01-engineering-overview-screen.tsx:40`

**Problem**: The same `rail` element is passed to `AppShell` and also rendered inside a `lg:hidden` wrapper in the main column at line 58. One React node placed in two spots renders twice, so the built page source holds two `h1` headings, two profile blocks, two on this page nav landmarks, and two copy email buttons. I confirmed two `h1` elements in the built home HTML. This also cuts against the amended spec sentence in `docs/specs/0001-portfolio-core/0002-overview-and-timeline.md:20`, which asks for the rail profile block as the hero with no second hero block in the main column.
**Why it matters**: CSS hides one copy per breakpoint, so sighted use looks fine, but crawlers, find in page, and source readers see duplicate headings and contact blocks, and you pay hydration cost for a second interactive copy button that nobody can use. The current home test counts text with a greater than zero check at `src/components/01-engineering-overview/__tests__/01-engineering-overview-screen.test.tsx:37`, so this duplication passes silently.
**Suggested fix**: Render the profile hero once and let responsive layout placement show that single node as the rail on large screens and as the top block on small screens, then assert in a test that exactly one `h1` and one Copy Email button exist in the rendered tree.

### 🟠 Shared shell guarantee removed from the root layout, `src/app/layout.tsx:33`

**Problem**: The root layout now renders `children` bare, and the old shared `Shell` plus its rail, mobile drawer, nav derivation, and nav tests are deleted. Only the home screen mounts `MobileHeader` and `AppShell`, at `src/components/01-engineering-overview/01-engineering-overview-screen.tsx:46`. The umbrella spec still states at `docs/specs/0001-portfolio-core/index.md:30` that every route shows the same shell with per screen jump links.
**Why it matters**: Nothing now enforces that promise in one place. Each later screen has to remember to mount the shell itself, and any route that does not go through this screen, including the default not found page the build produced, renders with no rail and no top bar. The deleted step 2 shell carried route links that the new home drawer no longer offers, such as a link to the experience page and to home, so the replacement behavior is thinner than the old one even allowing for the amended per screen jump link contract.
**Suggested fix**: Decide where the shell guarantee lives and make it hard to miss, either by restoring a shared shell in the root layout with a slot for per screen jump links, or by keeping per screen mounting but adding a test that proves the home route carries the shell and repeating that check as each later route lands in steps 4 to 8.

### 🟠 Step 3 wiring paths have no tests, `src/components/shell/mobile-header.tsx:18`

**Problem**: The new mobile header owns open state, backdrop clicks, link clicks that close the drawer, and an Escape key listener, yet no test file covers it. The overview loading and error branches at `src/components/01-engineering-overview/01-engineering-overview-screen.tsx:52` are also untested. The home test never asserts the hero contact wiring: the mail link built from the profile email at `src/components/01-engineering-overview/engineer-profile-hero.tsx:50`, the resume link to `/resume` at line 41, or the GitHub and LinkedIn links rendered through `ArtifactLink` at lines 56 and 63. The deleted `nav.test.ts` and `NavLinks.test.tsx` coverage has no full replacement.
**Why it matters**: Mail address source, resume destination, social link states in place, drawer behavior, and screen state branches are core step 3 promises that can regress without any red test. The unit tests for `ArtifactLink` and `CopyEmailButton` are good, but they do not prove the home page wires them to real profile data and real destinations.
**Suggested fix**: Add focused tests for drawer open, close, Escape, and link activation close, for the two screen state branches, and for the hero row destinations taken from profile data, and tighten the systems count check so it expects exactly one match.

## Minor

### 🟡 Systems count bypasses the data layer export, `src/data/index.ts:285`

**Problem**: The spec value table at `docs/specs/0001-portfolio-core/0002-overview-and-timeline.md:51` says the rail count is derived in the data layer from the case study list length. The data layer now exports `systemsCount` for that job, but nothing imports it, and the screen computes `data.projects.length` at `src/components/01-engineering-overview/01-engineering-overview-screen.tsx:35` instead.
**Why it matters**: The count is correct today because project cards map every case study, but the dead export and the second derivation invite drift if the card list ever filters entries. It also leaves an unused export that lint does not flag.
**Suggested fix**: Pass the data layer count into the screen data or the rail, or remove the unused export and update the spec table wording.

### 🟡 Mobile drawer announces a modal it does not manage, `src/components/shell/mobile-header.tsx:54`

**Problem**: The drawer uses `role="dialog"` with `aria-modal="true"`, yet focus never moves into the drawer, Tab can still reach page content behind the overlay, and focus does not return anywhere deliberate on close. The open button also points `aria-controls` at the drawer id at line 47, which exists only while the drawer is open.
**Why it matters**: Keyboard and screen reader users can wander into the page behind a panel that claims to be modal, which is a confusing trap with no visible cue.
**Suggested fix**: Either manage focus properly on open and close with a trap and a return target, or drop the modal claim and present the panel as a plain disclosure that leaves page focus rules unchanged.

### 🟡 Live announcement sits on the copy button itself, `src/components/shell/copy-email-button.tsx:96`

**Problem**: `aria-live="polite"` is placed on the button whose own label changes from Copy Email to Copied, and the tooltip repeats the same Copied text at line 108. Screen readers handle a changing accessible name on the focused control inconsistently, and some announce nothing at all.
**Why it matters**: Confirmation feedback is the whole point of this control, so the one moment that must speak clearly is the moment with the shakiest announcement path.
**Suggested fix**: Move the live region to a separate visually hidden status element with a stable identity, and let the button label change do its visual job without carrying the announcement.

### 🟡 Render time link guard is looser than the spec invariant, `src/components/shell/artifact-link.tsx:14`

**Problem**: Spec 0004 asks for the available condition checked upstream and again at render time. The render check requires a non empty string and an exact match against `#`, but a padded value such as a space, hash, space string passes, and no scheme check happens at render time.
**Why it matters**: Risk is low because the Zod schema at `src/data/schema.ts:9` already requires an https URL for available links, but the component is the last line of defense the specs describe, and its own tests never probe padded or placeholder inputs.
**Suggested fix**: Trim the value before the placeholder check and reject anything that does not start with https, or state plainly in code that the schema is the sole guard and drop the partial render check.

### 🟡 Duplicated and unused screen state components, `src/components/shell/screen-states.tsx:3`

**Problem**: `ScreenSkeleton` and `ScreenEmpty` are defined in the shell but nothing imports them, while the overview screen defines its own near copy `OverviewSkeleton` at `src/components/01-engineering-overview/01-engineering-overview-screen.tsx:13`. The umbrella spec says live routes render validated default data only with no empty state, so `ScreenEmpty` also has no live role.
**Why it matters**: Two skeleton implementations will drift apart, and dead shell exports make the next screen author guess which one is canonical.
**Suggested fix**: Reuse the shell skeleton in the overview screen, delete the unused empty component or keep it only with an explicit story or test reason, and keep `ScreenError` as the one shared error card.

### 🟡 Rail width override hangs off a fragile selector, `src/components/01-engineering-overview/01-engineering-overview-screen.tsx:45`

**Problem**: The old shell gave the rail 280px in its own grid. The new code keeps `w-60` inside `AppShell` at `src/components/shell/app-shell.tsx:12` and overrides it from the screen with a descendant selector targeting `div > aside` under a `[&>div>aside]` arbitrary variant.
**Why it matters**: If `AppShell` gains a wrapper element or the aside moves, the override silently stops applying and the rail shrinks with no test or type error to warn you.
**Suggested fix**: Give `AppShell` a rail width prop or a variant, so the screen states its layout need through the component contract instead of reaching into its markup.

## Nits

- ⚪ `src/components/01-engineering-overview/project-index-card.tsx:19`, the available demo link gets an extra badge wrapper while pending and private demos render the badge directly from `ArtifactLink`, so the three states carry different wrapper markup for no functional reason. One consistent shape will read cleaner in the screenshot pass.
- ⚪ `src/components/01-engineering-overview/engineer-profile-hero.tsx:55`, the GitHub and LinkedIn chips wrap whatever `ArtifactLink` returns, so a pending badge ends up nested inside a second chip border. The later visual pass should confirm this looks intentional.
- ⚪ `tsconfig.json:34`, the untracked `docs/types/` and `docs/ui/` trees are design source copies sitting in the working tree, and your tooling already excludes them, since TypeScript excludes both trees while ESLint ignores only `docs/ui/**` at `eslint.config.mjs:15`. Worth a deliberate decision about the step 3 pull request: keep these trees out unless you mean to commit design sources on purpose, and do not commit duplicate copies of components that now live under `src/`.

## Strengths

- The `ArtifactLink` component gets the honesty rules right: available links open in a new tab with safe relationship attributes, pending and private states render plain spans with no tab stop and no click behavior, and the built home HTML contains no placeholder href and no example addresses.
- The copy email leaf awaits the clipboard write before showing Copied, resets its confirmation timer on a repeat click, cleans up on unmount, and falls back to selectable address text when the clipboard API is missing or rejects. Its tests cover the success timing, the restart, and both blocked paths.
- Short stack labels are derived once in the data layer with explicit mappings, dedupe in data order, and a five label cap, backed by a thorough test file that also pins the real card output. The home test proves highlights stay off the home page and that Inspect Architecture links follow data order to each slug.
- There are no invented scores, ratings, skill bars, or metrics on the page, and every home contact value flows from the single profile entry, with the mail link and the copy button both reading `profile.email`.

## Test coverage

You have a configured test setup, and the new logic is partly well covered. I ran `bun run test` with all 29 test files and 174 tests passing, `bunx tsc --noEmit` clean, `bun run lint` clean, and `bun run build` succeeding with the home route prerendered as static output. I also inspected the built home HTML: it contains two `h1` elements, the expected `/systems/<slug>` links, and no `href="#"` placeholder. Strong areas are the three link states, the clipboard states with fake timer control, the short label derivation, compact experience headings, hidden highlights, education facts, and card stack caps. Gaps are the mobile drawer behavior, the overview loading and error branches, the hero contact destinations in place, and a count assertion that accepts duplicates. The deleted nav derivation tests were not replaced because the fixed navigation contract itself was amended away in this same change, which the specs now describe as per screen jump links.
