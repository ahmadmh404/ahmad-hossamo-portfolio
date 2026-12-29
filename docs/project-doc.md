# Project Documentation

Read only the section you need for the current task. Never paste this entire file into a prompt. The reasoning behind every decision matters more than the decision itself—use it to resolve edge cases not explicitly covered here.

## What it is

A visitor lands on an engineering-focused portfolio, scans a concise summary of full-stack software engineering experience with AI integration as an extra strength, and inspects deep-dive architectural case studies for every project in `src/data/case-studies.ts` (currently MeawTube and AI-Powered Job Board; Hamsah joins in Slice 2 feature 16). On each project, the visitor reads the system trade-offs, views clean architecture diagrams or flow breakdowns, and clicks directly into live demos or source repositories. When ready to reach out, they copy the email address in one click or open their mail client.

## The problem

Most developer portfolios fail senior technical reviewers because they look like marketing brochures—listing buzzword skill bars and generic screenshots without showing how data actually moves, how failures are handled, or why specific trade-offs were made. For an engineer whose core strength is taking features from requirements through architecture, API design, data modeling and UI — with asynchronous pipelines, webhook synchronization, and type-safe backend architecture plus AI integration where it helps — a superficial portfolio hides the real signal.

## Who it's for

A senior engineering lead or technical founder evaluating candidates for a full-stack or AI-enabled product engineering role. They know how production systems fail (race conditions, rate limits, blocked threads, broken webhooks) and can read code and architecture diagrams directly, so they skip fluff immediately.

> This description is the test every feature gets measured against.

If a proposed feature entertains a casual visitor (like an animated particle background or a novelty AI chatbot) without proving engineering rigor, it fails the test and gets cut.

## The rule everything rests on

**Every architectural or technical claim must link directly to an inspectable artifact—a working demo, a public repository, or a concrete system diagram/code breakdown.**

- **What flexible parts may do:** Present structured case studies, interactive architecture diagrams, or collapsible code snippets grounded strictly in real shipped projects.
- **What they may not do:** Invent placeholder metrics, display unbacked "skill percentage" meters, or claim capabilities not demonstrated in at least one listed project.
- **Why:** A single unverified buzzword or dead link signals carelessness to a technical lead and undermines the credibility of every real system on the page.
- **Where pressure to break it will come from:** Templates and frontend generators naturally add skill progress bars, fake testimonials, and generic hero copy. Cut all of them.

## Scope

- **Overview & Experience Timeline:** Concise summary of production work (Full-Stack Developer, Co-Founder & Technical Team Member at HIGHFIVE, ICDL Course Instructor) and education (Bachelor's Degree in ICT Engineering, University of Tartus).
- **Proof-Backed Project Case Studies:** Structured deep dives for every project in `src/data/case-studies.ts` (currently MeawTube and AI-Powered Job Board; ClineWatch and Multi-Tenant SaaS Boilerplate were dropped 2026-12-24), highlighting architecture, async pipelines, async work and any claimed caching/rate limiting (only where code backs the claim), and trade-offs.
- **Artifact Links & Inspectable Diagrams:** Direct links to live deployments and GitHub repositories, paired with clean system flow diagrams for each case study.
- **Frictionless Contact Actions:** One-click copy-to-clipboard for `ahmadhossamo789@gmail.com` with visual confirmation, plus direct `mailto:`, LinkedIn, and GitHub links.
- **Downloadable/Viewable Resume:** Direct access to the current PDF resume without requiring a form submission.

## Upgrades (Slice 2)

The next slice lives in `docs/scope/scope-upgrades.md` (features 9 to 18) and is the active scope. It adds nothing to the rule above; it extends the scope with:

- **Production fix and live verification:** the known production URL https://ahmad-hossamo-portfolio.vercel.app currently shows "page not found" while dev works; fix the Vercel setup so every route of `main` opens live, then verify every route, link, resume download, copy email, and the 375px layout.
- **Positioning, headline and skills:** Full-Stack Software Engineer with AI integration as an extra strength, not the identity; no 3-year AI claim; skills match the new CV; plain grouped list on `/skills` as collapsible groups (shared groups plus an AI group for the AI variant in feature 18), no bars or ratings.
- **Three projects, new Hamsah page:** featured projects become Hamsah (In Progress), MeawTube, and AI-Powered Job Board. Hamsah shows only what is built; specified but unbuilt features are never presented as launched.
- **Resume replacement:** one resume entry per positioning (AI and Full-Stack Software Engineer), each pointing at its PDF in `public/`, with a positioning switch on `/resume`; update the resume date, page count and tests.
- **Claims and safety fixes:** MeawTube was built from a public tutorial (Code With Antonio) and extended, never "independently designed"; no rate limiting claim while the limiter is unused; Job Board boilerplate README replaced and tests added; Hamsah repo cleanup; tool inputs that bind record ids in code; rate limiting claims kept only where code backs them.
- **Design decisions in case studies:** an optional `design` section per case study; projects without design files show no section, placeholder, or coming soon text; concepts are labelled as concepts.
- **Writing page:** a typed, validated index of 3 to 6 posts published elsewhere at `/writing`. Not a blog engine, no comments; the nav link appears only once at least 3 posts exist.
- **Share metadata and discoverability:** per-page title, description, and static preview image, plus build-time `sitemap` and `robots`. Analytics only after asking.
- **Post and case study loop:** three posts per case study (a failure handled, a trade-off, a design decision), linked both ways.
- **Dynamic portfolio view:** one set of validated content viewed through a URL-flag-selected positioning (default Full-Stack); the headline and all visible information follow the variant, and variants reorder, hide, or relabel only backed claims, never invent new ones.

## Out of scope, and why

- **Live AI Chatbot / RAG Portfolio Assistant:** Adds API cost, latency, and hallucination risk when an engineering lead simply wants to read architecture notes and inspect real repositories.
- **Backend Contact Form & Mailer Service:** Introduces server state, spam vectors, and external email API dependencies for something solved reliably by a one-click email copy button and `mailto:`.
- **Database or Headless CMS:** Project case studies change infrequently; storing them in a database adds network latency, hosting complexity, and failure modes with zero benefit over version-controlled local content.
- **Skill Progress Bars, Star Ratings, or Endorsement Sliders:** Arbitrary self-ratings convey no real engineering signal and violate the proof-backed rule.
- **Blog Engine / Comment System:** Distracts from the core goal of fast architectural evaluation and creates ongoing maintenance overhead. The `/writing` page is an index of external posts only, not a blog engine.
- **Slice 2 deferred items:** AI chatbot, blog engine, comments, newsletter, animations, and dark mode.

## How it works

No folder or file names are prescribed here; choose a clean structure that enforces these behavioural boundaries:

- **Content is statically typed and build-validated.** All project case studies, experience entries, and artifact links must be validated against a strict schema at build time. If a project entry is missing a required architecture summary or valid link structure, the build must fail rather than render a broken card.
- **Zero runtime backend dependencies.** Every page must render statically (SSG) at build time with zero runtime database queries or third-party API calls required to view content. If the site needs an environment variable just to render the home page or a case study, the design is wrong.
- **Interactive enhancements degrade gracefully.** Client-side interactivity (copying email, toggling diagram layers or code tabs) must enhance static HTML rather than block initial content rendering.

## The interface

- **Calm, high-signal, documentation-grade aesthetic.** The layout should feel closer to Stripe docs or Linear's engineering blog than a flashy creative agency site.
- **Typography and whitespace over decoration.** Use crisp monospace accents for tech stacks, metrics, and architectural labels; avoid decorative gradients, floating blobs, or scroll-jacking animations.
- **Pick sensible defaults and stay consistent.** Choose a restrained color palette (clean light/dark mode or single high-contrast theme) and consistent spacing scale without asking for approval on minor visual tokens.

## Where this is likely to go wrong

- **Dead or missing artifact links:** The production URL https://ahmad-hossamo-portfolio.vercel.app currently shows "page not found" while dev works (feature 9 in `docs/scope/scope-upgrades.md`), and the two demo links have not been verified. Do not invent fake URLs; make missing links visibly disabled ("Repo private / Link pending") at build time rather than linking to `#` or `404`. Fixing the production deployment and verifying the links live is part of feature 9.
- **Diagram overflow on mobile screens:** Architecture flow diagrams and code blocks commonly break mobile layouts by causing horizontal page scroll. Every diagram and code block must either wrap cleanly or scroll inside its own bounded container.
- **Over-engineered UI components:** Pulling in heavy animation libraries or complex state managers for static portfolio content slows down load times and complicates maintenance.

## Visual comparison

Screenshot comparisons for acceptance check AC 5 are run with an image capable model. Use NVIDIA Nemotron 3.5 Super VL (nvidia nemotron 3.5 super vl free). Compare each route capture at desktop width and at 375px against the matching PNG file in docs/screens. The matching HTML file is the structure reference for each screen.

## What has to be true before this ships

1. **Zero dead links:** Clicking every project demo link, repository link, social link, and resume download opens a valid destination (or displays an explicit, non-broken "Link pending" state where URLs are not yet supplied).
2. **One-click contact works:** Clicking the email copy button copies `ahmadhossamo789@gmail.com` to the clipboard and shows clear confirmation feedback; clicking the `mailto:` trigger opens the system mail client.
3. **Mobile layout integrity:** Opening every case study at a 375px mobile viewport shows zero horizontal page overflow—architecture diagrams and code snippets stay contained within their viewports.
4. **Clean static build:** Running the production build completes with zero TypeScript errors, zero lint warnings, and zero runtime environment variable dependencies.
