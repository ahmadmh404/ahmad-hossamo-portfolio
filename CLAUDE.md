# CLAUDE.md

Why any of these rules exist is in `docs/project-doc.md`. Read it on demand when you need architectural context; this file contains only the rules you must follow on every prompt.

## Stack

Next.js (App Router, Static Site Generation), TypeScript, TailwindCSS, and shadcn/ui, deployed on Vercel, with all portfolio and case study data stored as local type-safe TypeScript modules (validated by Zod; prose sections are typed data, not MDX) and zero database. Next.js and Tailwind APIs move fast—if unsure about a version-specific API, check the installed package files instead of guessing from memory.

## How we work

- **Document layers:** `docs/project-doc.md` holds the product reasoning (read only what you need); the scope files (`docs/scope/scope.md` for Slice 1, closed out with feature 6 done; `docs/scope/scope-upgrades.md` for Slice 2, the active scope: features 9 to 18; where the two conflict, scope-upgrades.md wins) are the source of truth for feature status and acceptance checks; phase specs define the slice of behaviour and acceptance check; this file holds rules that are always true.
- **Starting a phase:** Read this file, the scope file, and the active phase spec, build strictly what the scope and spec ask for, run verification checks, and stop.
- **Fresh context:** If starting in a clean session, check the scope status, existing specs, and recent git history first, then briefly state your understanding of current state before writing code.
- **Verification split:** You run TypeScript typechecking, linting, and production build checks in the terminal before finishing. I run the visual and functional acceptance checks by hand in the browser.
- **When things go wrong:** If a spec is ambiguous, ask before building. If an implementation misses the mark, reset cleanly rather than layering patches on top.

## How to talk to me

- Keep responses brief and direct; cut filler and do not restate the entire plan back to me.
- When blocked or facing a design fork, ask one specific question at a time and state which option you recommend and why.
- When you need something only I can supply (such as live project URLs, GitHub links, or resume PDF assets), state exactly what you need and where it goes, then stop.
- Report build or type failures plainly instead of silently working around them.

## How the code is laid out

- Keep all portfolio content (experience, projects, architecture notes) in a typed local data layer validated at build time, completely decoupled from UI presentation components.
- Every route must compile as static output (SSG) with zero runtime database calls or external API fetches required to render content.
- Isolate client-side interactivity (such as clipboard copy or diagram tabs) to small leaf components so the page content renders as static HTML.

## Conventions

- Use strict TypeScript with zero `any` types or type assertions used to silence schema errors.
- Keep comments focused on non-obvious architectural constraints rather than narrating what code does.
- Follow a clean, documentation-grade UI aesthetic (high contrast, crisp typography, minimal motion). If any frontend design skill pushes decorative animations, gradients, or marketing flair, the calm documentation aesthetic in `docs/project-doc.md` overrules it.

## Things not to do

Breaking one of these is worse than not finishing.

- **Never invent placeholder metrics, fake testimonials, or dummy URLs.** Unverified claims destroy engineering credibility; mark missing links explicitly as pending instead of using `#` or fake domains.
- **Never add skill progress bars, star ratings, or percentages.** Arbitrary self-scores violate the proof-backed architecture rule.
- **Never add a live AI chatbot, backend contact form, or database.** All three add runtime complexity and failure modes explicitly ruled out for v1.
- **Never install a new package without asking first.** Name the package, state why it is needed in one sentence, and wait for approval.
- **Never build ahead of the current phase.** Extra features create unreviewed surface area.
- **Never weaken a type check, linter rule, or build check to make it pass.** Fix the underlying issue or report the failure.
