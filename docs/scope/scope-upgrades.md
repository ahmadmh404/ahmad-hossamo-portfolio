# Scope: Portfolio Upgrades (Slice 2), v2

Merges the 2026-12-26 scope with the 2026-12-27 changes. Continues `docs/scope/scope.md`. Same workflow (Tracer Bullet, Alpha): static export, no runtime backend, no invented content. Feature numbers 9 to 14 are unchanged; 15 to 17 are new, 18 (dynamic portfolio view) is added 2026-12-28.

**Tags:** [C] confirmed by Ahmad. [S] suggested action, approved by Ahmad: do it first before any other work on that feature.

**Precedence:** where this file and `docs/scope/scope.md` conflict, this file wins.

## Order

| Priority | #   | Feature                              | Needs              |
| -------- | --- | ------------------------------------ | ------------------ |
| P0       | 9   | Production fix and live verification | Vercel settings    |
| P1       | 15  | Positioning, headline and skills     | none               |
| P1       | 16  | Three projects, new Hamsah page      | none               |
| P1       | 17  | Resume replacement                   | none               |
| P1       | 10  | Claims and safety fixes              | none               |
| P2       | 11  | Design decisions in case studies     | design files       |
| P2       | 13  | Share metadata and discoverability   | working production |
| P2       | 18  | Dynamic portfolio view               | 15, 16, 17         |
| P3       | 12  | Writing page                         | post links         |
| P3       | 14  | Post and case study loop             | 11, 12, 13         |

## P0

### 9. Production fix and live verification

Known: production URL is https://ahmad-hossamo-portfolio.vercel.app and shows "page not found" while dev works [C]. `main` builds a static export that includes `index.html`, so the code is not the likely cause (checked with Google Fonts stubbed).

- [ ] [S] Read the error page: Vercel `NOT_FOUND` / `DEPLOYMENT_NOT_FOUND`, or the site's own 404
- [ ] [S] Check whether `/resume.pdf` opens while `/` fails (points to Framework Preset "Other" serving `public/`)
- [ ] [S] Vercel: Framework Preset = Next.js, Root Directory = repo root, Output Directory not overridden
- [ ] [S] GitHub default branch and Vercel production branch = `main`, then redeploy
- [ ] [S] Remove `@next/swc-win32-x64-msvc` from dependencies (lowest priority: do this last)
- [ ] [S] Verify every route, 404, resume download, copy email, external links, both demos, 375px width
- [ ] [S] Finish the open screenshot comparison and verification of feature 6

**Done when:** every route of the latest `main` opens on the production URL.

## P1

### 15. Positioning, headline and skills

Default positioning is Full-Stack now; the variant switch comes in feature 18. Spec [0004](../specs/0004-positioning-headline-skills.md).

- [x] Design it (spec): /architect positioning, headline and skills
- [x] Build it: /develop positioning, headline and skills
  - [x] Profile headline, summary, timeline intro, experience titles and education from the new CV (AC-1, AC-2)
  - [x] `src/data/skills.ts` groups with `variants`, `skillsForPositioning`, `/skills` route with collapsible `<details>` groups (AC-3, AC-4)
  - [x] Home rail and mobile drawer link `/skills` and `/experience` (AC-5)
  - [x] README, docs, metadata and tests updated; old AI-first wording removed (AC-6)
- [x] Verify it: /check verify positioning, headline and skills

**Done when:** site and CV state the same title, skills and dates.

### 16. Three projects, new Hamsah page

- [ ] [C] Featured: Hamsah (In Progress), MeawTube, AI-Powered Job Board
- [ ] [C] Hamsah shows only what is built: monorepo, layered API, Clerk auth, Parent Gate, children/home/settings slice, 90+ tests, CI
- [ ] [C] Guided intake, guidance cards, stories and AI features are specified, not built; never presented as launched
- [ ] [C] Repo https://github.com/ahmadmh404/hamsah-platform
- [ ] [S] Add a `status` field to the case study schema and show an "In Progress" badge
- [ ] [S] Demo shows "Link Pending"
- [ ] [S] Flow diagram, at least 2 trade-offs and one snippet, taken from the code
- [ ] [S] Same project order as the CV; update next-project links and the 404 list

**Done when:** three pages build, and every Hamsah claim points to code in its repo.

### 17. Resume replacement

Both PDFs are in `public/`: `Applied_AI_Engineer_Resume.pdf` and `Full_Stack_Engineer_Resume.pdf`. Spec [0003](../specs/0003-resume-replacement.md).

- [x] Design it (spec): /architect resume replacement
- [x] Build it: /develop resume replacement
  - [x] One resume entry per positioning in `src/data/resume.ts`, each with its PDF facts (AC-1, AC-3)
  - [x] Per-entry build-time PDF existence check, `resumeFileExists` removed (AC-2)
  - [x] `/resume` renders the AI entry by default with `ResumePositioningSwitch` between both resumes (AC-4)
  - [x] Resume tests and happy-path updated, switch and file check tests added (AC-5)
- [x] Verify it: /check verify resume replacement

### 10. Claims and safety fixes

- [ ] [C] MeawTube was built from a public tutorial (Code With Antonio) and extended: never say "independently designed"
- [ ] [C] No rate limiting claim for MeawTube while the limiter is unused
- [ ] [C] Job Board: replace the GitLab boilerplate README; add tests
- [ ] [C] Hamsah repo: README status and naming; stale `docs/handoff-next-session.md`; tracked `.pr-body.md` and `.inspiration` files
- [ ] [C] Hamsah license line: do not change without approval
- [ ] [C] Confirm old Neon, Clerk and Mux credentials were rotated
- [ ] [S] MeawTube page states the tutorial base and lists what was extended
- [ ] [S] Job Board ranking tool accepts only `rating`; bind `userId` and `jobListingId` in code

## P2

### 11. Design decisions in case studies

- [ ] [C] Some projects have designs and some do not
- [ ] [S] Optional `design` field; 2 or 3 decisions each: problem, screen, decision, trade-off
- [ ] [S] No design means no section and no placeholder; label unshipped screens as concepts

### 13. Share metadata and discoverability

- [ ] [S] Title, description and preview image per page; `sitemap` and `robots`
- [ ] [S] Custom domain and privacy-friendly analytics (ask before adding a package)

### 18. Dynamic portfolio view

One set of content, viewed through a chosen positioning. A URL flag picks the view; no flag shows the Full-Stack default [C] (changed 2026-12-28: Full-Stack is default now and after this feature). Every variant is static HTML from the same validated data. The headline and all other visible information (subline, skills, project order, experience emphasis) follow the selected variant; a variant may reorder, hide, or relabel only claims already backed in the CV, never dates, titles, or skills outside it [C].

Spec [0005](../specs/0005-dynamic-portfolio-view.md).

- [x] Design it (spec): /architect dynamic portfolio view
- [x] Build it: /develop dynamic portfolio view
  - [x] `src/data/profile-variants.ts` with Zod-validated `headline`, `subline` (20 words max), and permutation-checked project, skill group and experience orders; `getPortfolioView` selector; single `defaultProfilePositioning` (AC-1, AC-2, AC-3)
  - [x] Both views rendered in every page's static HTML via `ProfileViews`; pre-paint script sets `data-active-variant`; default full-stack shows with JS off (AC-1)
  - [x] `/skills` follows the variant with the AI group for `ai` only; `/resume` serves the matching PDF; header switch reuses `ResumePositioningSwitch` and updates URL with no reload (AC-4, AC-5, AC-6)
  - [x] Internal links marked `data-profile-link` carry the active flag; PDF, mailto and external links untouched (AC-7)
  - [x] Tests updated and added; browser check against the built export passed (AC-9)
- [ ] Verify it: /check verify dynamic portfolio view

- [x] [C] URL flag selects the view (query flag `?profile=`, default `full-stack`); variant resolved client-side from the query, default always rendered in HTML
- [x] [S] The `/resume` default positioning is `full-stack` too (the switch added in feature 17 moves with the same default)
- [x] [S] The `/skills` groups follow the variant: the "AI" group shows only for the `ai` variant
- [x] [S] Variant config as one typed data file (Zod validated at build time); each variant carries its own headline and subline text plus an order or subset of existing case study slugs, skill groups, and experience ids, never new claims
- [x] [S] One selector function reads the variant and returns the filtered or reordered view data; screens take the selected view, no per-variant components
- [x] [S] Reuse the positioning switch built in feature 17, wired to the URL flag and shown in the header
- [x] [S] The resume follows the selected variant: `/resume?profile=` serves that positioning's PDF from the resume map built in feature 17
- [x] [S] Internal links (case study pages, resume, next project) carry the active flag so the view does not reset mid-visit
- [x] [C] Headline, subline, skills and project order follow the selected variant
- [ ] [S] Per-variant title and description follow the chosen view in metadata (feature 13) without duplicating content

**Done when:** every variant renders on the production URL from the same data, unknown flags fall back to the default, and no variant shows a claim the CV does not back.

## P3

### 12. Writing page

- [ ] [S] Index of 3 to 6 posts published elsewhere (not a blog engine, no comments); hidden until 3 exist

### 14. Post and case study loop

- [ ] [S] Three posts per case study (failure, trade-off, design decision), linked both ways

## Deferred

AI chatbot, contact form, blog engine, comments, newsletter, animations, dark mode.

## Needed from Ahmad

1. Error page screenshot and the production URL sent as text
2. The new CV (PDF or .docx) (done 2026-12-28: both PDFs in `public/`)
3. Which projects have designs, and the files
4. Later: post links
5. Variant list and default for feature 18, confirmed after the new CV (done 2026-12-28: `full-stack` default, `ai` variant, `?profile=` flag)
