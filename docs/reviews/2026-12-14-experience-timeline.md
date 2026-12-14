# Review, main, 2026-12-14

**Reviewed by**: Kilo model (author on Kilo model) — _degraded review, same model family_
**Scope**: 13 files, uncommitted
**Verdict**: Approve with nits

## Summary

Step 4 implements the experience timeline page (`/experience`) per spec 0002. The page renders the timeline intro, three experience entries in data order with full architectural highlights and verified artifact chips, and the education block. The data layer validates experience entries with Zod, cross-references verified artifact slugs to real case studies, and exports typed `experienceEntries` with derived `CaseStudyRef` objects. Tests cover the happy path, rail jump links, verified artifact chips, period formatting, and loading/error states. Build passes (typecheck, lint, static generation). Overall quality is high — clean separation, good reuse of shell components, solid validation.

## Minor

### 🟡 Unstable key for architectural highlights, `src/components/03-experience-timeline/timeline-entry.tsx:37`

**Problem**: Uses array index as React key for `architecturalHighlights.map((highlight, index) => <li key={index}>`).
**Why it matters**: If highlights are reordered, added, or removed, React may incorrectly reuse DOM nodes, causing stale content or animation glitches. Keys should be stable and unique.
**Suggested fix**: Use a stable identifier. Since highlights are plain strings without IDs, generate a stable key from the content (e.g., `key={highlight}` or hash) or add an `id` field to the data schema.

## Nits

- ⚪ `src/components/03-experience-timeline/timeline-entry.tsx:53`: Uses HTML entity `&rarr;` instead of the actual arrow character `→` or a proper icon component. Inconsistent with the rest of the codebase which uses plain characters.
- ⚪ `src/components/03-experience-timeline/experience-timeline-screen.tsx:60`: The `sr-only` heading "Professional History" lacks `scroll-mt-20` like other anchor targets, though it's screen-reader only so impact is minimal.

## Strengths

- Data layer validation with cross-entry checks (verifiedArtifactSlugs → real case study slugs) catches broken references at build time.
- Clean component composition: reuses `EngineerProfileHero`, `EducationEntry`, `TechBadge`, `AppShell`, `MobileHeader` without duplication.
- Comprehensive test coverage for the experience timeline screen including rail jump links, verified artifact chips, period formatting, and state handling.

## Test coverage

New logic in `ExperienceTimelineScreen` and `TimelineEntry` is well covered by 9 tests in `experience-timeline-screen.test.tsx`. Data layer validation tests exist in `src/data/__tests__/`. All tests pass. The test signal is `configured` (vitest), so coverage is judged normally — no gaps found for the new behavior.
