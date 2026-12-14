# 0001. Portfolio Core (Slice 1)

**Date**: 2026-12-11
**Status**: In Progress

## Summary

Slice 1 turns the scaffold into your working portfolio. You get a home page with your profile and project index, separate pages for experience, each case study, and your resume, plus a custom not found page. All facts live in checked TypeScript data files, so the build fails loudly when a required fact or link shape is wrong, and missing web addresses show as clear pending badges instead of dead links.

## Structure

1. [0001 Content data layer](0001-content-data-layer.md): the typed home for every fact and link, checked at build time. It supports scope feature 3 and feeds every screen.
2. [0002 Overview and timeline](0002-overview-and-timeline.md): the home page and the experience page. It supports scope feature 4.
3. [0003 Case study pages](0003-case-study-pages.md): one deep page per system under the systems route. It supports scope feature 5.
4. [0004 Artifact links and diagrams](0004-artifact-links-and-diagrams.md): the shared link component with pending states, and the clickable flow diagram. It supports scope feature 6.
5. [0005 Contact actions](0005-contact-actions.md): the copy email button with feedback, the mail link, and the social links. It supports scope feature 7.
6. [0006 Resume page](0006-resume-page.md): the resume viewer with a pending state until the PDF file lands. It supports scope feature 8.

## Requirements

**User stories**:

1. As a senior engineering lead evaluating you, I want to scan your overview, open a case study, inspect its diagram and tradeoffs, and follow its repo or demo link, so that I can judge how your systems work.
2. As a senior engineering lead evaluating you, I want to copy your email in one click, so that I can reach out without hunting through the page.
3. As you, the owner, I want every fact and link in one checked data layer, so that a typo fails the build instead of reaching a reviewer.

**Acceptance criteria**:

1. **AC-1**: Every route (`/`, `/experience`, `/systems/[slug]` for each case study, `/resume`, and the not found page) renders at build time from the data layer, with no runtime database query, no third party fetch, and no environment variable needed to render.
2. **AC-2**: Every route shows the same shell: a sticky left rail on large screens and a sticky top bar with a side panel menu on smaller screens, both fed by profile data. Each screen design supplies its own jump links for the rail and the side panel, rather than one fixed navigation sequence shared by every route.
3. **AC-3**: Every page carries a title and a short description taken from its data entry, with root defaults in the layout file.
4. **AC-4**: At a 375px wide viewport, no page scrolls sideways. Diagrams and code blocks scroll inside their own containers.
5. **AC-5**: Rendered pages match the screen images in `docs/screens` at desktop width and at 375px, checked by comparing fresh screenshots against those PNG files with an image capable model. The matching HTML file is the structure reference for each screen.
6. **AC-6**: TypeScript strict checking reports zero errors, linting reports zero problems, and the production build succeeds with static output.

## Decision

**Chosen option**: Option 1 in `rationale.md`: build Slice 1 as one umbrella decision with one child spec per scope feature, on separate pages, with content in TypeScript modules (code files holding structured facts) checked by Zod (a library that verifies data shape at build time).

Separate pages and the umbrella shape keep each feature buildable and checkable on its own, while the shared shell, routes, and data layer stay in one place (basis: `docs/scope/scope.md`, tracer bullet slices where each feature works end to end).

## Feature design

**Routes and screens**:

| Route             | Screen image                               | Data source                                               | Title and description source        |
| ----------------- | ------------------------------------------ | --------------------------------------------------------- | ----------------------------------- |
| `/`               | `docs/screens/01-engineering-overview.png` | profile, experience, education, case study index fields   | root defaults, then profile fields  |
| `/experience`     | `docs/screens/03-experience-timeline.png`  | experience entries, education, timeline intro             | data entries for this page          |
| `/systems/[slug]` | `docs/screens/02-project-case-study.png`   | one case study entry picked by slug                       | case study title and summary fields |
| `/resume`         | `docs/screens/04-resume-viewer.png`        | resume asset entry, profile email and social links        | resume asset fields                 |
| any unknown route | `docs/screens/05-not-found-fallback.png`   | slug, title, and path derived from every case study entry | root defaults                       |

1. The shell design source is `docs/anchor.png` with `docs/anchor.html` for structure. The rail shows from the large breakpoint up. Below that breakpoint, the top bar shows your handle and a menu button that opens a side panel. Each screen design supplies its own jump links for the rail and for the side panel, fed by profile data, instead of one fixed navigation sequence shared by every route. The home project section carries the anchor id `systems`, so a jump link to `/#systems` lands on it from any page.
2. Case study routes come from the data layer list at build time, so a new entry becomes a new page with no route code change.
3. Screen state components (a loading skeleton and an error card) exist in the shell for component stories and tests. Live routes render validated default data only. There is no empty state, because invalid content fails the build instead (basis: `docs/types.ts`, static content has no empty state).

**Metadata rules**:

Root defaults stay in the root layout file and match the values already there: title `Ahmad Hossamo`, description `Engineering portfolio of Ahmad Hossamo`. Child pages use the title pattern `<page title> | Ahmad Hossamo`.

| Route             | Page title             | Description                                          |
| ----------------- | ---------------------- | ---------------------------------------------------- |
| `/`               | root default title     | root default description                             |
| `/experience`     | `Experience`           | profile timeline intro text                          |
| `/systems/[slug]` | case study title field | case study summary field                             |
| `/resume`         | `Resume`               | `Downloadable resume of Ahmad Hossamo.`              |
| not found view    | `Not found`            | `Page not found. Browse the available case studies.` |

**Shared contracts**:

1. Content shape, validation rules, and field ownership live in [0001 Content data layer](0001-content-data-layer.md). No other spec redefines a field.
2. Link display states (available, pending, private) live in [0004 Artifact links and diagrams](0004-artifact-links-and-diagrams.md). Every screen uses that one component for demo, repo, and social links. A resume link, where a screen design shows one, is an ordinary internal link to the resume page, not an artifact link.
3. Copy email behavior lives in [0005 Contact actions](0005-contact-actions.md). The button is a small interactive leaf component, so page content still renders as static HTML first (basis: `CLAUDE.md`, isolate client side interaction to small leaf components).
4. The resume file rule (viewer when the file exists, pending card when it does not) lives in [0006 Resume page](0006-resume-page.md).

**Value sourcing**:

| Action                            | Value produced or shown                   | Source                                                                                                                                                                     |
| --------------------------------- | ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Render any page                   | name, handle, links, email                | profile entry in the data layer                                                                                                                                            |
| Render home                       | project cards in display order            | case study array order, fields per entry                                                                                                                                   |
| Render a case study page          | the full case study                       | entry whose slug matches the route value                                                                                                                                   |
| Render the next case study footer | next title, hook, and link                | stored next slug on the current entry, with title and hook derived from the target case study entry, or the home systems anchor (`/#systems`) when the stored slug is null |
| Render the not found page         | list of available case studies with paths | slug and title of every case study entry, path pattern `/systems/<slug>`                                                                                                   |
| Set page metadata                 | title and description                     | the page data entry fields named in the routes table                                                                                                                       |
| Show or hide the resume download  | whether a download link exists at all     | a build time file existence check in the resume data module (child spec 0006)                                                                                              |

**Key invariants**:

1. No page needs a network call, a database, or an environment variable to render.
2. No placeholder web addresses anywhere. A missing address renders as a pending or private badge, never as a link.
3. No skill bars, star ratings, percentage scores, fake metrics, or testimonials on any page.
4. Interactive pieces (copy button, diagram steps, side panel, tabs) are small leaf components. Removing their JavaScript must still leave readable static content.
5. Every file under `docs/screens` stays the visual target for its route until a later spec replaces it.

**Security model**:

All pages are public and read only. There is no sign in, no account, and no write path. Your email address is public static text by your own choice in the scope, so a reviewer can copy it or open a mail link. External links open in a new tab with safe relationship attributes (child spec 0004). No compliance scope applies, because the site holds no user data, payments, or health data.

**Configuration required**: none. The build and every page work with zero environment variables.

**Critical test scenarios**:

1. Happy path: open home, follow a project card to its case study page, pick a diagram step, then copy the email from the rail. Content, diagram detail, and copied confirmation all appear, verifies **AC-1**, **AC-2**.
2. Failure case: remove a required field from one data entry and run the build. The build fails and names the entry and field, verifies **AC-1**, **AC-6**.
3. Small screen case: open every route at 375px wide. The page never scrolls sideways, and diagram and code areas scroll inside their own boxes, verifies **AC-4**.
4. Unknown route case: open a systems address with a slug that is not in the data. The custom not found page lists the real case studies, verifies **AC-1**.
5. Visual case: capture each route at desktop width and at 375px, then compare each capture against its PNG file in `docs/screens`. Layout, hierarchy, and spacing match, verifies **AC-5**.

## Build plan

The order follows the project build approach, Tracer Bullet (basis: `docs/scope/scope.md` header), meaning each step leaves a working slice you can open in a browser before the next step starts.

1. Build the data layer from child spec 0001: move the types file into `src/types/index.ts`, add Zod schemas and the seed entries with pending links, and make the build fail on invalid content, satisfies **AC-1**, **AC-6**.
2. Build the shell and shared screen state components from `docs/anchor.html` and 'docs/anchor.png', with the rail and the mobile side panel fed by profile data, satisfies **AC-2**.
3. Build the home overview thread from child specs 0002, 0004, and 0005: hero, project cards, compact experience list, education line, artifact links, and the copy email button, satisfies **AC-1**, **AC-2**.
4. Build the experience page from child spec 0002, reusing the same experience entries with full highlights, satisfies **AC-1**.
5. Build the case study pages from child spec 0003: static routes from slugs, tabbed inspection area, prose sections, snippet block, and next footer, satisfies **AC-1**, **AC-3**.
6. Wire the clickable flow diagram and mobile containment rules from child spec 0004, satisfies **AC-4**.
7. Build the resume page from child spec 0006, with the viewer and pending card paths, satisfies **AC-1**.
8. Add the custom not found page and the per page metadata pass, satisfies **AC-1**, **AC-3**.
9. Run the full verification pass: type checking, linting, production build, then screenshots of every route at desktop width and 375px compared against `docs/screens` PNG files with an image capable model, satisfies **AC-4**, **AC-5**, **AC-6**.

## Consequences

**Positive**:

1. Each scope feature has its own spec, build steps, and acceptance checks, so progress stays visible slice by slice.
2. One data layer feeds every screen, so a fact exists in exactly one place and mistakes fail the build.
3. The screen images become a standing visual target, which keeps later polish work honest.

**Negative / tradeoffs**:

1. Prose sits inside TypeScript objects, which is less pleasant to skim than plain documents. You accept that cost for one checked shape across all screens (runner up was MDX files, discussed in `rationale.md`).
2. The MDX packages installed in phase 1 stay unused in this slice. Removing them needs a separate decision and your approval first, since no package changes happen without asking (basis: `CLAUDE.md`). The highlighting package from phase 1 does get used, for case study snippets under child spec 0003.
3. The design files under `docs/` are not yet under version control. Until you commit them, a fresh clone cannot reproduce the visual target.

**Neutral**:

1. Facts you have not supplied yet (link addresses, dates, diagram details, the resume PDF) stay as explicit pending states or owed inputs in child spec follow ups. Nothing gets invented to fill a page.
2. Analytics, a contact form, and a blog stay out of scope, matching the deferred list in `docs/scope/scope.md`.

## Follow-up

- [ ] You supply the real facts listed in child spec 0001 follow up (link addresses or their pending and private states, experience dates and highlights, and per case study stack, flow steps, tradeoffs, prose, and snippet). The build stays red until the firm minimums in that spec are met.
- [ ] You place the resume PDF at `public/resume.pdf` with its page count and updated date in the resume data entry (child spec 0006). Until then the resume page shows its pending card.
- [ ] Commit the design source files (`docs/types.ts`, `docs/screens/`, `docs/anchor.png`, `docs/anchor.html`, `docs/v0-prompts.md`) so the visual target survives a fresh clone.
- [ ] Decide in a later spec whether to remove the unused MDX packages (`next-mdx-remote`, `gray-matter`). Do not remove them inside this slice. The `shiki` package is used for snippets under child spec 0003.

## Rationale

Reasoning and options: see [rationale.md](rationale.md).
