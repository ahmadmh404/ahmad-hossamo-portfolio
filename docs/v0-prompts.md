# Stage 4: v0 prompts (UI-only build)

Run **4A first** and confirm the shell renders (rail, mobile Sheet, copy button, disabled badges) before starting any screen. Then run 4B-01 to 4B-05 in order **in the same v0 chat/project** so each screen reuses the shell.

Attach the files named under each prompt. They are in `screens/` (already renamed to the manifest ids).

If v0 over-builds (fetch, state management, extra features), do not patch around it. Send: _"Remove all data fetching, state and logic. Keep only presentational components typed from types/index.ts, fed by mocks."_

Known follow-ups for Stage 5, intentionally not built here: real clipboard handling for `onCopyEmail`/`copied`, flow-node selection state, embedding the real PDF, and loading all four case studies from build-validated content.

---

## Prompt 4A: Foundation (once)

**Attach:** `design-system.md`, `types.ts`, `anchor.png`, `anchor.html`

```
You are building the UI layer only of a Next.js (App Router) + TypeScript + Tailwind + Shadcn/UI app.

Context: a static, proof-backed engineering portfolio for Ahmad Hossamo (AI-enabled full-stack engineer). Documentation-grade, calm, high-signal; every claim links to an artifact or shows an explicit disabled state (Link Pending / Private Repo). Interface language: English (en). Direction: ltr. Primary viewport: responsive web, desktop-first, with a fully contained 375px mobile layout.

Do these things and nothing else:
1. Apply the tokens from design-system.md: put the :root and .dark variable blocks in app/globals.css (use the exact hex values from section 2, converted to the Shadcn variable format your template uses), configure Inter (--font-sans) and JetBrains Mono (--font-mono) with next/font/google, and set the document direction to ltr. Set --radius to 0.375rem (6px).
2. Place types.ts at types/index.ts unchanged.
3. Build the shared app shell from the anchor image and HTML as components/shell/*. Match the anchor visually as closely as possible. The shell is:
   - app-shell.tsx: page container (max-w-5xl) with a sticky left rail slot (visible from lg, ~240px) and a content column (max-w-3xl). Props: `rail: ReactNode`, `children`.
   - mobile-header.tsx: sticky top bar below lg with the mono handle on the left and a menu button on the right that opens a Shadcn Sheet (slides from the right) containing the same links as the rail. It receives `handle` and `links` as props.
   - copy-email-button.tsx: Shadcn Button + Tooltip using CopyEmailProps from types/index.ts. Icon is Copy, or Check when `copied` is true, with a "Copied" label. NO clipboard code: it only calls `onCopyEmail` (default no-op).
   - artifact-link.tsx: renders an ArtifactLink. state "available" -> a real <a> with the given label; "pending" -> a disabled, non-interactive Badge "Link Pending"; "private" -> a disabled Badge "Private Repo". Never render href="#".
   - tech-badge.tsx: mono 13px secondary Badge for stack tags.
   - screen-states.tsx: exports ScreenSkeleton (generic page skeleton), ScreenEmpty and ScreenError (a Card with a short message). Each screen can pass a layout-specific skeleton later.
4. Create the folder convention every screen will follow:
   - components/<screen-id>/<entity>.tsx  (one component per view_dto entity, props typed from types/index.ts)
   - components/<screen-id>/<screen-id>-screen.tsx  (composes the entities; accepts `data` and `state`)
   - mocks/<screen-id>.ts  (typed mock data)
   - app/<route>/page.tsx  (imports the mock and renders the screen)

Color mapping. The attached HTML uses Stitch's custom Tailwind names. Translate them to semantic classes and never copy the custom names or any hex:
   light-surface -> bg-background | light-on-surface -> text-foreground | light-surface-card -> bg-card | light-primary -> bg-primary | light-on-primary -> text-primary-foreground | light-secondary -> bg-secondary | light-on-secondary -> text-secondary-foreground | light-muted -> bg-muted | light-on-muted -> text-muted-foreground | light-accent -> bg-accent | light-border -> border-border.
Spacing and type tokens in the HTML (gutter-*, page-margin, mono-md, body-lg ...) must be translated to the nearest standard Tailwind utilities that reproduce the PNG. Body prose is capped at max-w-[68ch]; code and diagram blocks sit in an overflow-x-auto container so the page never scrolls horizontally at 375px.

Icons. The HTML uses Material Symbols. Use lucide-react equivalents instead (Copy, Check, ArrowLeft, ArrowRight, ExternalLink, FileText, Download, Menu, X, MapPin, Home).

Hard constraints: no backend, no database, no external API calls, no fetch, no server actions, no auth, no business logic, no clipboard or timer code. Use only semantic Tailwind color classes, never raw hex. Only these Shadcn components: Tabs, Badge, Card, Button, Tooltip, Sheet, Separator (Command is optional and should not be added). Do not add dark-mode toggles.

Output only the files listed above, and a one-paragraph summary of what you created.
```

---

## Prompt 4B-01: 01-engineering-overview

**Attach:** `screens/01-engineering-overview.png`, `screens/01-engineering-overview.html`

```
Build screen 01-engineering-overview ("Engineering Overview & Systems Index", route /) as UI only, using the shell and conventions from the foundation.

Visual target: the attached PNG is the exact design to reproduce. Use the attached HTML for structure and spacing. Match layout, hierarchy, spacing, typography and states. Do not redesign or add elements that are not in the PNG.

Data contract (view_dto, already defined in types/index.ts; the screen's top-level data type is EngineeringOverviewData):
[
  {
    "name": "EngineerProfileHero",
    "fields": {
      "fullName": "string",
      "handle": "string",
      "headline": "string",
      "location": "string",
      "summaryProse": "string",
      "email": "string",
      "github": "ArtifactLink",
      "linkedin": "ArtifactLink",
      "resumePdfPath": "string"
    },
    "actions": [
      "onCopyEmail()",
      "copied (controlled)"
    ]
  },
  {
    "name": "ProjectIndexCard",
    "fields": {
      "slug": "string",
      "title": "string",
      "oneLineArchitectureHook": "string",
      "verifiedStack": "string[]",
      "liveDemo": "ArtifactLink",
      "repo": "ArtifactLink"
    },
    "actions": []
  },
  {
    "name": "ExperienceEntry",
    "fields": {
      "id": "string",
      "role": "string",
      "organization": "string",
      "period": "string",
      "kindLabel": "string",
      "summary": "string",
      "architecturalHighlights": "string[]",
      "verifiedArtifacts": "CaseStudyRef[]"
    },
    "actions": []
  },
  {
    "name": "EducationEntry",
    "fields": {
      "degree": "string",
      "institution": "string",
      "detail": "string | undefined",
      "graduationYear": "string"
    },
    "actions": []
  }
]

Build:
1. One component per entity in view_dto, in components/01-engineering-overview/, each with a typed props interface imported from types/index.ts. Actions listed for an entity become optional callback props (default no-op).
2. components/01-engineering-overview/01-engineering-overview-screen.tsx composing them. It accepts `{ data, state }` (ScreenProps<EngineeringOverviewData>) where state is one of: default, loading, error. Render a proper Skeleton for `loading`, the shared error component for `error`. This screen has no `empty` state (static, build-validated content).
3. mocks/01-engineering-overview.ts exporting realistic mock data typed against types/index.ts: one fixture for `default`, and a fixture for each other state in the list (loading, error; these reuse the same `data` and differ only in `state`). Write the copy in English (en), using the real copy visible in the PNG (do not invent metrics), with one long and one short title somewhere to expose truncation problems. No lorem ipsum.
4. app/page.tsx imports the default mock and renders the screen. Navigation targets from navigates_to (/systems/[slug], /resume) are plain links, nothing more.

Screen notes:
- Reuse components/shell/* from the foundation. The left rail shows the profile (handle, name, headline, location, summary, View Resume PDF button linking to /resume, CopyEmailButton, GitHub and LinkedIn chips rendered with ArtifactLink) and an "On this page" list that anchors to #systems, #experience, #education.
- The four project cards link to /systems/<slug>. Show the "Inspect Architecture" link text on each. Use ArtifactLink for each card's live demo and repo state; the card header shows a black "Live" Badge only when liveDemo.state is "available".
- Mock projects, in this order: MeawTube (live demo available, repo pending), AI-Powered Job Board (demo pending, repo private), ClineWatch (demo pending, repo pending), Multi-Tenant SaaS Boilerplate (demo pending, repo private). Use the stacks and one-line hooks exactly as in the PNG. GitHub and LinkedIn in the mock are `{ url: null, state: "pending" }`.

Forbidden fields (anti_fields): skillPercentageBars, starRatings, fakeTestimonials, visitorCounter, contactFormFields, aiChatPromptInput. They must not appear in types, props, mocks or UI.

Hard constraints: UI only. No backend, no database, no external API calls, no fetch, no server actions, no auth, no business logic, no state beyond a Shadcn primitive's own open/closed state. Semantic Tailwind color classes only. lucide-react icons only. Components must be reusable with real data later without modification.

Output only the files above.
```

---

## Prompt 4B-02: 02-project-case-study

**Attach:** `screens/02-project-case-study.png`, `screens/02-project-case-study.html`

```
Build screen 02-project-case-study ("Architectural Case Study Deep Dive", route /systems/[slug]) as UI only, using the shell and conventions from the foundation.

Visual target: the attached PNG is the exact design to reproduce. Use the attached HTML for structure and spacing. Match layout, hierarchy, spacing, typography and states. Do not redesign or add elements that are not in the PNG.

Data contract (view_dto, already defined in types/index.ts; the screen's top-level data type is CaseStudyScreenData):
[
  {
    "name": "CaseStudyDetail",
    "fields": {
      "slug": "string",
      "caseStudyNumber": "string",
      "title": "string",
      "summary": "string",
      "subtitle": "string",
      "verifiedStack": "string[]",
      "liveDemo": "ArtifactLink",
      "repo": "ArtifactLink",
      "systemFlowNodes": "SystemFlowNode[]",
      "keyTradeOffs": "TradeOff[]",
      "snippet": "ImplementationSnippet",
      "sections": "ProseSection[]",
      "nextCaseStudy": "{ slug; title; hook } | null"
    },
    "actions": [
      "onSelectFlowNode(nodeId)",
      "selectedNodeId (controlled)",
      "onCopyEmail()"
    ]
  }
]

Build:
1. One component per entity in view_dto, in components/02-project-case-study/, each with a typed props interface imported from types/index.ts. Actions listed for an entity become optional callback props (default no-op).
2. components/02-project-case-study/02-project-case-study-screen.tsx composing them. It accepts `{ data, state }` (ScreenProps<CaseStudyScreenData>) where state is one of: default, loading, error. Render a proper Skeleton for `loading`, the shared error component for `error`. This screen has no `empty` state (static, build-validated content).
3. mocks/02-project-case-study.ts exporting realistic mock data typed against types/index.ts: one fixture for `default`, and a fixture for each other state in the list (loading, error; these reuse the same `data` and differ only in `state`). Write the copy in English (en), using the real copy visible in the PNG (do not invent metrics), with one long and one short title somewhere to expose truncation problems. No lorem ipsum.
4. app/systems/[slug]/page.tsx per the screen notes. Navigation targets from navigates_to (/, /systems/[slug]) are plain links, nothing more.

Screen notes:
- Rail and content as in the PNG. The System Inspection card uses Shadcn Tabs with exactly three tabs: "System Flow Diagram", "Trade-Offs & Failure Modes", "Implementation Snippet". Tabs keep their own state.
- The diagram is a bounded, horizontally scrollable row of node buttons (overflow-x-auto inside the card, with a subtle border), built from systemFlowNodes. The selected node's `detail` appears in the muted box below, with a mono "LAYER: <layer>" label. Selection is controlled by `FlowViewerProps` (selectedNodeId defaults to the first node; onSelectFlowNode is a no-op).
- The snippet tab renders `snippet.code` in a mono block inside overflow-x-auto. Render it as plain text; no syntax highlighting library.
- Prose sections render from `sections` (a discriminated union: paragraphs or bullets). Do NOT use MDX.
- mocks/02-project-case-study.ts: export the MeawTube case study as the default fixture with the exact copy from the PNG and HTML (the 5 flow nodes defined in the HTML in order client, api, queue, ai, db, since the PNG crops the last ones; the 2 trade-offs; the Inngest snippet). Also export `caseStudies: Record<string, CaseStudyDetail>` containing MeawTube only, plus the CaseStudyRef list of all four slugs: meawtube, ai-job-board, clinewatch, multi-tenant-saas. The page for the dynamic route reads the slug param and renders the MeawTube fixture for "meawtube"; any other slug calls notFound() from next/navigation. Add generateStaticParams returning the four slugs.

Forbidden fields (anti_fields): unverifiedVanityMetrics, commentSection, clapOrLikeCounter, liveAiPlayground, relatedBlogPosts, mdxContent. They must not appear in types, props, mocks or UI.

Hard constraints: UI only. No backend, no database, no external API calls, no fetch, no server actions, no auth, no business logic, no state beyond a Shadcn primitive's own open/closed state. Semantic Tailwind color classes only. lucide-react icons only. Components must be reusable with real data later without modification.

Output only the files above.
```

---

## Prompt 4B-03: 03-experience-timeline

**Attach:** `screens/03-experience-timeline.png`, `screens/03-experience-timeline.html`

```
Build screen 03-experience-timeline ("Technical Experience & History Timeline", route /experience) as UI only, using the shell and conventions from the foundation.

Visual target: the attached PNG is the exact design to reproduce. Use the attached HTML for structure and spacing. Match layout, hierarchy, spacing, typography and states. Do not redesign or add elements that are not in the PNG.

Data contract (view_dto, already defined in types/index.ts; the screen's top-level data type is ExperienceTimelineData):
[
  {
    "name": "ExperienceEntry",
    "fields": {
      "id": "string",
      "role": "string",
      "organization": "string",
      "period": "string",
      "kindLabel": "string",
      "summary": "string",
      "architecturalHighlights": "string[]",
      "verifiedArtifacts": "CaseStudyRef[]"
    },
    "actions": []
  },
  {
    "name": "EducationEntry",
    "fields": {
      "degree": "string",
      "institution": "string",
      "detail": "string | undefined",
      "graduationYear": "string"
    },
    "actions": []
  },
  {
    "name": "EngineerProfileHero",
    "fields": {
      "fullName": "string",
      "handle": "string",
      "headline": "string",
      "location": "string",
      "email": "string",
      "github": "ArtifactLink",
      "linkedin": "ArtifactLink"
    },
    "actions": [
      "onCopyEmail()",
      "copied (controlled)"
    ]
  }
]

Build:
1. One component per entity in view_dto, in components/03-experience-timeline/, each with a typed props interface imported from types/index.ts. Actions listed for an entity become optional callback props (default no-op).
2. components/03-experience-timeline/03-experience-timeline-screen.tsx composing them. It accepts `{ data, state }` (ScreenProps<ExperienceTimelineData>) where state is one of: default, loading, error. Render a proper Skeleton for `loading`, the shared error component for `error`. This screen has no `empty` state (static, build-validated content).
3. mocks/03-experience-timeline.ts exporting realistic mock data typed against types/index.ts: one fixture for `default`, and a fixture for each other state in the list (loading, error; these reuse the same `data` and differ only in `state`). Write the copy in English (en), using the real copy visible in the PNG (do not invent metrics), with one long and one short title somewhere to expose truncation problems. No lorem ipsum.
4. app/experience/page.tsx imports the default mock and renders the screen. Navigation targets from navigates_to (/, /systems/[slug], /resume) are plain links, nothing more.

Screen notes:
- Rail as in the PNG with a "Timeline" link list (Freelance Full-Stack & AI, HIGHFIVE Co-Founder, ICDL Course Instructor, Education) anchoring to the corresponding ids.
- Each role is a bordered block: period (mono), role, kind tag Badge, summary, bullets from architecturalHighlights, then a "Verified Artifacts" row of chips. Each chip is a link to /systems/<slug>. A role with no verifiedArtifacts omits the row (the ICDL role has none).
- Mock the three roles and the education entry exactly as in the PNG. Freelance links MeawTube, AI-Powered Job Board and ClineWatch; HIGHFIVE links Multi-Tenant SaaS Boilerplate.
- The bottom card links to /resume with the text "View & Download Resume PDF".

Forbidden fields (anti_fields): skillPercentageBars, starRatings, fakeTestimonials, unverifiedVanityMetrics, linkedinRecommendations. They must not appear in types, props, mocks or UI.

Hard constraints: UI only. No backend, no database, no external API calls, no fetch, no server actions, no auth, no business logic, no state beyond a Shadcn primitive's own open/closed state. Semantic Tailwind color classes only. lucide-react icons only. Components must be reusable with real data later without modification.

Output only the files above.
```

---

## Prompt 4B-04: 04-resume-viewer

**Attach:** `screens/04-resume-viewer.png`, `screens/04-resume-viewer.html`

```
Build screen 04-resume-viewer ("Direct Resume Preview & Download", route /resume) as UI only, using the shell and conventions from the foundation.

Visual target: the attached PNG is the exact design to reproduce. Use the attached HTML for structure and spacing. Match layout, hierarchy, spacing, typography and states. Do not redesign or add elements that are not in the PNG.

Data contract (view_dto, already defined in types/index.ts; the screen's top-level data type is ResumeViewerData):
[
  {
    "name": "ResumeAsset",
    "fields": {
      "fileName": "string",
      "pdfUrl": "string",
      "lastUpdated": "string",
      "email": "string",
      "github": "ArtifactLink",
      "linkedin": "ArtifactLink",
      "pageCount": "number",
      "previewContent": "ResumePreviewContent (mock-only)"
    },
    "actions": [
      "onCopyEmail()",
      "copied (controlled)"
    ]
  }
]

Build:
1. One component per entity in view_dto, in components/04-resume-viewer/, each with a typed props interface imported from types/index.ts. Actions listed for an entity become optional callback props (default no-op).
2. components/04-resume-viewer/04-resume-viewer-screen.tsx composing them. It accepts `{ data, state }` (ScreenProps<ResumeViewerData>) where state is one of: default, loading, error. Render a proper Skeleton for `loading`, the shared error component for `error`. This screen has no `empty` state (static, build-validated content).
3. mocks/04-resume-viewer.ts exporting realistic mock data typed against types/index.ts: one fixture for `default`, and a fixture for each other state in the list (loading, error; these reuse the same `data` and differ only in `state`). Write the copy in English (en), using the real copy visible in the PNG (do not invent metrics), with one long and one short title somewhere to expose truncation problems. No lorem ipsum.
4. app/resume/page.tsx imports the default mock and renders the screen. Navigation targets from navigates_to (/) are plain links, nothing more.

Screen notes:
- The preview frame is a paper-style Card reproducing the PNG, drawn from `previewContent`. A header strip shows the file path (mono, from pdfUrl) and "Page 1 of {pageCount}". Add a one-line code comment above the frame: "Replace with <object data={pdfUrl}> at integration".
- "Download PDF" is an <a download href={pdfUrl}>. "Open in New Tab" and "Open Static PDF" are <a target="_blank" rel="noopener noreferrer" href={pdfUrl}>. pdfUrl in the mock is "/resume/Ahmad_Hossamo_Resume.pdf".
- Use CopyEmailButton in the rail.

Forbidden fields (anti_fields): emailGateForm, recruiterSurvey, trackingPixelModal. They must not appear in types, props, mocks or UI.

Hard constraints: UI only. No backend, no database, no external API calls, no fetch, no server actions, no auth, no business logic, no state beyond a Shadcn primitive's own open/closed state. Semantic Tailwind color classes only. lucide-react icons only. Components must be reusable with real data later without modification.

Output only the files above.
```

---

## Prompt 4B-05: 05-not-found-fallback

**Attach:** `screens/05-not-found-fallback.png`, `screens/05-not-found-fallback.html`

```
Build screen 05-not-found-fallback ("Explicit Missing Artifact / 404 Guardrail", route /not-found) as UI only, using the shell and conventions from the foundation.

Visual target: the attached PNG is the exact design to reproduce. Use the attached HTML for structure and spacing. Match layout, hierarchy, spacing, typography and states. Do not redesign or add elements that are not in the PNG.

Data contract (view_dto, already defined in types/index.ts; the screen's top-level data type is NotFoundData):
[
  {
    "name": "MissingRouteNotice",
    "fields": {
      "statusCode": "404",
      "message": "string",
      "availableCaseStudies": "Array<{ slug; title; path }>"
    },
    "actions": []
  }
]

Build:
1. One component per entity in view_dto, in components/05-not-found-fallback/, each with a typed props interface imported from types/index.ts. Actions listed for an entity become optional callback props (default no-op).
2. components/05-not-found-fallback/05-not-found-fallback-screen.tsx composing them. It accepts `{ data, state }` (ScreenProps<NotFoundData>) where state is one of: default. Render a proper Skeleton for `loading`, the shared error component for `error`. This screen has no `empty` state (static, build-validated content).
3. mocks/05-not-found-fallback.ts exporting realistic mock data typed against types/index.ts: one fixture for `default`. Write the copy in English (en), using the real copy visible in the PNG (do not invent metrics), with one long and one short title somewhere to expose truncation problems. No lorem ipsum.
4. app/not-found.tsx per the screen notes. Navigation targets from navigates_to (/, /systems/[slug]) are plain links, nothing more.

Screen notes:
- Implement this as app/not-found.tsx (the Next.js not-found convention) importing the mock, not as app/not-found/page.tsx. It has no left rail and no Sheet: only the minimal top bar from the PNG.
- Render the four available systems from `availableCaseStudies` as links with their mono paths, e.g. /systems/meawtube. The button "Return to Systems Index" links to /.
- Only the `default` state exists.

Forbidden fields (anti_fields): cuteMascotIllustration, searchBarWithExternalApi. They must not appear in types, props, mocks or UI.

Hard constraints: UI only. No backend, no database, no external API calls, no fetch, no server actions, no auth, no business logic, no state beyond a Shadcn primitive's own open/closed state. Semantic Tailwind color classes only. lucide-react icons only. Components must be reusable with real data later without modification.

Output only the files above.
```
