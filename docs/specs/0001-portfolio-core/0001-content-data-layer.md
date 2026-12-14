# 0001. Content Data Layer

**Date**: 2026-12-11

Part of [0001 Portfolio Core](index.md). This child owns scope feature 3 and decides the shape of every fact the site shows.

## Summary

You get one typed home for all portfolio facts, in TypeScript data files under `src/data`. A Zod schema (a checker that verifies data shape) validates every entry at build time, so a missing summary, a bad link, or a dangling reference fails the build with the entry named. Screens only ever receive validated values.

## Requirements

**User stories**:

1. As you, the owner, I want to edit facts in plain data files, so that updating a date or a link never means hunting through page components.
2. As a reviewer, I want every shown claim to trace back to a validated entry, so that no page can drift into invented facts.

**Acceptance criteria**:

1. **AC-1**: Profile, experience, education, case study, and resume entries live in TypeScript data files under `src/data`, and every entry passes its Zod schema at build time. A missing required field, an empty required string, or a malformed value fails the build and names the entry and field.
2. **AC-2**: Case study slugs are unique, experience entry ids are unique, every experience link to a case study points at a real slug, and every next case study pointer is either another real slug or null. Raw entries store slugs only for these references. Titles and hooks are never stored twice.
3. **AC-3**: Each case study meets the firm minimums: at least 3 flow steps, at least 2 tradeoffs, prose sections covering problem, architecture decisions, and failure modes, and exactly 1 code snippet. Stack tag lists, highlight lists, and prose paragraph lists each hold at least 1 item where present.
4. **AC-4**: Every artifact link follows one rule: the address value is present only when the state is available, and the state is one of available, pending, or private. Available addresses must be valid secure web addresses (starting with `https://`).
5. **AC-5**: Screen components import only the validated exports from the data layer and the types from `src/types/index.ts`. No component reads raw unvalidated objects, and no type assertion silences a schema mismatch.
6. **AC-6**: Seed entries contain only facts traceable to `docs/project-doc.md`, `docs/scope/scope.md`, or facts you supply in the follow up list below. No link address, date, stack tag, or metric gets invented.
7. **AC-7**: The resume entry may carry a null page count and a null updated date while the PDF file is absent. When the PDF file is present at build time, both values are required and non empty, or the build fails in the resume check from child spec 0006.

## Decision

**Chosen option**: TypeScript modules with Zod schemas as the single content source, mirroring the screen shapes already defined in `docs/types.ts` (basis: `docs/types.ts`, typed prose sections replaced the MDX payload; `CLAUDE.md`, statically typed local data validated at build time).

Each data file holds raw entries, a schema file holds the Zod schemas, and the data layer exports validated values. Cross entry checks (unique slugs, real references) run in the data layer after parsing and throw a build error naming the offenders. Runner up was MDX files with facts at the top of each file. It lost because it adds a second shape beside the screen types, as recorded in `rationale.md`.

Inline rationale: the types file is already the contract every screen builds to, so validating data against matching schemas gives one language from fact to screen. The build becomes the reviewer that never sleeps.

## Feature design

**Data model sketch**:

1. Types live in `src/types/index.ts`, moved from `docs/types.ts` with exactly two amendments decided in this slice. First, the mock resume preview type and its field are removed, because production pages never ship mock resume content (child spec 0006). Second, the hero resume path field is removed, because resume navigation is an internal page link, not a file link (child spec 0006). All other shapes stay unchanged. The types stay the view contracts for screens.
2. `src/data/schema.ts` holds one Zod schema per entity. Stored shapes differ from screen shapes only where derivation applies: raw entries store reference slugs only, and the data layer exports screen values with titles and hooks derived from the target case study entries. Remaining schema output types must match the view contracts by assignment, never by assertion (basis: `CLAUDE.md`, zero assertions used to silence schema errors). Confirm exact Zod function names against the installed Zod package types at build time, because the installed major version differs from older examples (basis: `CLAUDE.md`, check installed package files when an API moves fast).
3. `src/data/profile.ts`: the single profile entry (full name, handle, headline, location, summary prose, email, GitHub link, LinkedIn link, timeline intro text). Education lives here as its own entry (degree, institution, optional detail, graduation year).
4. `src/data/experience.ts`: the ordered experience list. Each entry carries id, role, organization, period as free text such as `2023 to Present`, kind label, summary, architectural highlights, and verified artifact slug references (a list of case study slugs the role shipped, nothing else stored).
5. `src/data/case-studies.ts`: the ordered case study list. Each entry carries slug, case study number, title, summary, subtitle, one line architecture hook, stack tags, demo link, repo link, flow steps, tradeoffs, one snippet (file name, language, code), prose sections, and a next slug (a case study slug or null, nothing else stored). The data layer derives the screen next footer value from the target entry. Display order is array order: MeawTube, AI Powered Job Board, ClineWatch, Multi Tenant SaaS Boilerplate. Slugs: `meawtube`, `ai-job-board`, `clinewatch`, `multi-tenant-saas`.
6. `src/data/resume.ts`: the single resume asset entry (file name, PDF path, last updated text or null, page count or null, email, GitHub link, LinkedIn link). A non null page count is a positive whole number. Null values are allowed only while the PDF file is absent (AC-7).
7. Prose sections are ordered items of two kinds: prose sections with an id, a heading, and paragraphs, or bullet sections with an id, a heading, and bullets. Section ids are unique within a case study, and the three required topics (problem, architecture decisions, failure modes) appear as sections in that order.
8. Flow steps carry id, label, layer (one of client, api, queue, ai, db), and detail text. Step ids are unique within a case study. Tradeoffs carry decision, reasoning, and failure mode prevented, all required non empty strings.

**State transitions**: artifact link state is authored data (available, pending, private) and never changes at runtime. No other state machine exists in this layer.

**API surface** (module exports, no network surface):

| Export | Shape | Consumers |
|---|---|---|
| `profile` | validated profile entry | shell, home hero, resume page, case study footer |
| `education` | validated education entry | home, timeline page |
| `experienceEntries` | ordered validated list | home compact list, timeline page |
| `caseStudies` | ordered validated list | home project cards, static route generation, not found list |
| `caseStudyBySlug` | lookup function over the validated list | case study pages |
| `resumeAsset` | validated resume entry | resume page |

**Value sourcing**:

| Action | Value produced or shown | Source |
|---|---|---|
| Build HTML for any page | every fact on the page | the validated exports above |
| Generate case study routes | the slug list | `caseStudies` array, slugs in array order |
| Show a verified artifact chip on experience | case study title and link target | the stored slug on the experience entry, with the title derived from the matching case study entry |
| Show the next case study footer | next title, hook, and target | the stored next slug on the current entry, with title and hook derived from the target case study entry |
| Validate the whole content set | pass, or a build error naming entry and field | Zod schemas plus cross entry checks in the data layer |

**Key invariants**:

1. A link address exists only in the available state. Pending and private links carry no address.
2. Slugs and ids are unique inside their lists. References never dangle.
3. Required strings are never empty after trimming whitespace.
4. Array order is display order. Nothing sorts content at render time.
5. Derived values (project index cards, not found paths) compute from validated entries at render time and are never stored on disk.

**Security model**: all content is public static data with no secrets, credentials, or personal data beyond the email address you chose to publish. The data layer runs at build time only. No compliance scope applies.

**Configuration required**: none. Zero environment variables.

**Critical test scenarios**:

1. Happy path: the full seed set validates and the production build succeeds, verifies **AC-1**, **AC-3**.
2. Failure case: delete a required summary field from one case study and run the build. The build fails and names that entry and field, verifies **AC-1**.
3. Failure case: point an experience reference at a slug that does not exist. The build fails naming the reference, verifies **AC-2**.
4. Failure case: give a pending link an address value. The build fails on the link rule, verifies **AC-4**.
5. Review case: diff the seed entries against the project doc and scope. Every fact traces to those sources or to your supplied facts, verifies **AC-6**.
6. Resume case: with null page count and null updated date, validation passes in the pending shape. With the PDF file present and either value null, the resume check from child spec 0006 fails the build, verifies **AC-7**.

## Build plan

1. Move `docs/types.ts` to `src/types/index.ts` unchanged, satisfies **AC-5**.
2. Write the Zod schemas in `src/data/schema.ts`, including the link rule and the firm minimums, satisfies **AC-1**, **AC-3**, **AC-4**.
3. Write the seed entries in `src/data/profile.ts`, `src/data/experience.ts`, `src/data/case-studies.ts`, and `src/data/resume.ts`, using only project doc and scope facts, with your supplied facts added from the follow up list, satisfies **AC-6**.
4. Add cross entry checks, slug derivation for references and next pointers, and the lookup exports, then wire validation into module load so `next build` fails on invalid content, satisfies **AC-1**, **AC-2**, **AC-5**, **AC-7**.
5. Prove the failure path once: break one field on purpose, watch the build fail with the entry named, then restore it, satisfies **AC-1**, **AC-2**, **AC-4**.

## Consequences

**Positive**:

1. Content mistakes stop at build time with named errors, instead of reaching a reviewer as broken cards.
2. Screens stay dumb presenters over validated values, which keeps page components small.

**Negative / tradeoffs**:

1. Editing prose inside TypeScript objects is slower to skim than editing documents. You accept this for one shape from fact to screen.
2. The installed MDX packages stay unused in this slice (see the umbrella follow up). The highlighting package gets used for snippets in child spec 0003.

**Neutral**:

1. Adding a fifth case study later means adding one entry. Routes, cards, and the not found list follow automatically.

## Follow-up

- [ ] You supply, per case study: stack tags, architecture hook, demo and repo states with real addresses where available, at least 3 flow steps with layer and detail, at least 2 tradeoffs, problem and architecture and failure prose, and one real code snippet with file name and language.
- [ ] You supply experience facts: exact period text per role, kind labels, summaries, architectural highlights, and which case studies each role shipped.
- [ ] You supply profile facts beyond the project doc: location, handle text, headline wording, summary prose, timeline intro text, GitHub and LinkedIn addresses or their pending and private states, and the education detail line if any.
- [ ] You supply resume facts with the PDF file: page count and last updated text (child spec 0006). Both may stay null in data until the file lands, per AC-7.
