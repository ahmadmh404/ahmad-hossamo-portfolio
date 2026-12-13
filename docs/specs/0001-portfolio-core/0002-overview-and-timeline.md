# 0002. Overview and Timeline

**Date**: 2026-12-11

Part of [0001 Portfolio Core](index.md). This child owns scope feature 4 and builds the home page plus the experience page from the shared data layer.

## Summary

Home becomes your scanning surface: who you are, what you built, where you worked, and how to reach out. The experience page slows the same record down into a full timeline. Both pages read only validated data entries, so the story they tell can never outrun the facts file.

## Requirements

**User stories**:

1. As a senior engineering lead, I want a concise summary of your production work and education, so that I can place your experience in under a minute.
2. As a senior engineering lead, I want each role linked to the case studies it shipped, so that I can jump from a claim to its proof.

**Acceptance criteria**:

1. **AC-1**: Home at `/` renders the hero from profile data (handle in mono type, full name, headline, location, summary prose), with the GitHub and LinkedIn links from child spec 0004, an internal resume page link to `/resume`, and the copy email button from child spec 0005. The hero on home is the rail profile block from the shell, with no second hero block in the main column. For step 3 the rail summary text is the short screen sentence "Building asynchronous LLM pipelines, durable background queues, and type-safe backend systems." used as the summaryProse value, with headline wording unchanged from data.
2. **AC-2**: Home shows one project index card per case study, in data order, each with its architecture hook, at most five short core stack labels per card, shortened and deduped from verifiedStack in data order in the data layer derivation, demo and repo links, and a working link to its case study page labeled Inspect Architecture in the card title row, targeting `/systems/<slug>` from data. The project section carries the anchor id `systems`, so the home jump link to `#systems` lands there.
3. **AC-3**: Home shows a compact experience list (role heading joining role and organization with a middle dot separator where organization exists, period, summary) and one education line (degree, institution, graduation year), all from the data layer. Kind label and a separate organization line appear only on the experience page in step 4.
4. **AC-4**: The experience page at `/experience` renders the timeline intro, then every experience entry in data order with its full architectural highlights and verified artifact chips, then the education block. Each chip links to a real case study page.
5. **AC-5**: No page in this child shows skill bars, star ratings, percentage scores, invented metrics, or testimonials.
6. **AC-6**: Both pages match their screen images (`docs/screens/01-engineering-overview.png` and `docs/screens/03-experience-timeline.png`) under screenshot comparison, and neither page scrolls sideways at 375px wide.

## Decision

**Chosen option**: build both screens from the data shapes in `docs/types.ts` (`EngineeringOverviewData` for home, `ExperienceTimelineData` for the timeline page), as separate routes sharing the same experience entries (basis: `docs/types.ts`, both shapes already defined; `docs/v0-prompts.md`, routes `/` and `/experience`).

Inline rationale: home and timeline are two readings of one record. Home condenses, the timeline page expands. Sharing entries keeps both readings true by construction, and giving the timeline its own route keeps home scannable. Runner up was timeline content delivered as a section of home only. It lost because the screen set already designs a separate timeline page, and a long section would bloat the scanning surface.

## Feature design

**Data model sketch**: no new fields. This child consumes the profile, education, experience, and case study index fields from child spec 0001. Project index cards derive from case study entries: slug, title, hook, and stack tags copy across, demo and repo links carry over unchanged.

**State transitions**: none. Both pages are static renderings of validated data in array order.

**API surface**:

| Route         | Reads                                                           | Interactive leaves                                          |
| ------------- | --------------------------------------------------------------- | ----------------------------------------------------------- |
| `/`           | profile, education, experience entries, case study index fields | copy email button (child 0005), artifact links (child 0004) |
| `/experience` | timeline intro, experience entries, education                   | artifact chips are plain links to case study routes         |

**Value sourcing**:

| Action                             | Value produced or shown                                                              | Source                                                                                                                        |
| ---------------------------------- | ------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| Render the hero                    | handle, name, headline, location, summary                                            | profile entry fields                                                                                                          |
| Render the rail systems count      | Selected Systems count in the rail jump link                                         | derived in the data layer from the `caseStudies` list length, passed through the shell to the rail                            |
| Render the systems intro line      | fixed screen sentence under the Selected Systems heading                             | presentation copy fixed in the home section component from `docs/screens/01-engineering-overview.html`, not a data field      |
| Render project cards               | hook, stack tags, link states, order                                                 | case study entries in array order                                                                                             |
| Render the compact experience list | role heading with organization joined by a middle dot where present, period, summary | experience entries, highlights omitted here by design, kind label and separate organization line held for the experience page |
| Render timeline highlights         | full highlight list per role                                                         | experience entry highlights field                                                                                             |
| Render verified artifact chips     | case study titles and targets                                                        | stored slugs on each experience entry, with titles derived from the matching case study entries                               |
| Render education                   | degree, institution, detail, year                                                    | education entry                                                                                                               |

**Key invariants**:

1. Home never shows a highlight list. Highlights belong to the timeline page and case study pages.
2. Card order, timeline order, and data array order are the same order.
3. Every visible fact traces to a data field. Decorative copy beyond the screen images does not get invented during the build. The one exception is fixed screen copy named in the value sourcing table, such as the systems intro line.

**Security model**: public read only pages. No forms, no accounts, no tracking scripts in this child.

**Configuration required**: none.

**Critical test scenarios**:

1. Happy path: open home, read the hero, then follow a project card to its case study page, verifies **AC-1**, **AC-2**.
2. Happy path: open `/experience` and follow a verified artifact chip to the matching case study page, verifies **AC-4**.
3. Visual case: compare home and timeline captures against their PNG files at desktop width and 375px, verifies **AC-6**.
4. Review case: scan both pages for any score, rating, or invented number. None appears, verifies **AC-5**.

## Build plan

1. Build the hero and profile link row, satisfying **AC-1**.
2. Build the project index cards from case study index fields inside the section with anchor id `systems`, satisfying **AC-2**.
3. Build the compact experience list and the education line on home, satisfying **AC-3**.
4. Build the timeline page with full highlights, verified artifact chips, and the education block, satisfying **AC-4**.
5. Run the no invented scores review and the screenshot comparison for both routes, satisfying **AC-5**, **AC-6**.

## Consequences

**Positive**:

1. One experience record feeds two readings, so the compact and full views cannot disagree.
2. Chips turn timeline claims into one click proof paths.

**Negative / tradeoffs**:

1. Home and timeline share components only partly, because density differs. Some markup gets written twice in different densities.
2. Timeline intro prose is one more owed fact for the data layer.

**Neutral**:

1. The screen images decide density and order. This spec changes no visual decision from them.

## Follow-up

- [ ] You supply the timeline intro text and confirm the compact home summary wording per role (facts owed in child spec 0001).
