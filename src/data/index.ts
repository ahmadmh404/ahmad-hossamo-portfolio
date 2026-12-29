import { z } from "zod";
import { existsSync } from "node:fs";
import { join } from "node:path";

import type {
  EngineerProfileHero,
  ProjectIndexCard,
  ExperienceEntry,
  EducationEntry,
  CaseStudyDetail,
  CaseStudyRef,
  ResumePositioning,
  ResumePositioningOption,
  PortfolioView,
  SkillGroup,
} from "@/types";

import { rawProfile, rawEducation, rawTimelineIntro } from "./profile";

import { rawExperienceEntries } from "./experience";

import { rawCaseStudies } from "./case-studies";

import { rawResumeAssets } from "./resume";

import { rawSkillGroups } from "./skills";

import { rawProfileVariants } from "./profile-variants";

import {
  engineerProfileHeroSchema,
  educationEntrySchema,
  experienceEntrySchema,
  caseStudyDetailSchema,
  rawProfileSchema,
  rawEducationSchema,
  rawExperienceEntrySchema,
  rawCaseStudyEntrySchema,
  rawResumeAssetsSchema,
  resumeAssetsSchema,
  rawSkillGroupsSchema,
  rawProfileVariantsSchema,
} from "./schema";
import type { ResumeAssets } from "./schema";

/* ------------------------------------------------------------------ */
/* Build time file existence check                                    */
/* ------------------------------------------------------------------ */

// One build time existence check per positioning entry (spec 0003 AC-2).
// The checked path is derived from the entry's own pdfUrl so the served
// address and the checked file can never drift apart.
const resumePublicDir = join(process.cwd(), "public");

function assertResumeFileExists(
  positioning: ResumePositioning,
  pdfUrl: string,
): void {
  if (!pdfUrl.startsWith("/")) {
    throw new Error(
      `Resume asset "${positioning}" pdfUrl must be a local path under public/: ${pdfUrl}`,
    );
  }
  const filePath = join(resumePublicDir, pdfUrl.replace(/^\/+/, ""));
  if (!existsSync(filePath)) {
    throw new Error(
      `Resume asset "${positioning}" points at a missing PDF: public${pdfUrl}`,
    );
  }
}

/* ------------------------------------------------------------------ */
/* Validation helpers                                                  */
/* ------------------------------------------------------------------ */

function validate<T>(
  schema: z.ZodSchema<T>,
  data: unknown,
  context: string,
): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    const issues = result.error.issues
      .map((i) => `${i.path.join(".")}: ${i.message}`)
      .join("; ");
    throw new Error(`Validation failed for ${context}: ${issues}`);
  }
  return result.data;
}

/* ------------------------------------------------------------------ */
/* Validate raw entries                                                */
/* ------------------------------------------------------------------ */

const validatedProfile = validate(rawProfileSchema, rawProfile, "profile");
const validatedEducation = validate(
  rawEducationSchema,
  rawEducation,
  "education",
);

const validatedExperienceEntries = rawExperienceEntries.map((entry, index) =>
  validate(
    rawExperienceEntrySchema,
    entry,
    `experience entry at index ${index} (id: ${entry.id})`,
  ),
);

const validatedCaseStudies = rawCaseStudies.map((entry, index) =>
  validate(
    rawCaseStudyEntrySchema,
    entry,
    `case study at index ${index} (slug: ${entry.slug})`,
  ),
);

const validatedResumeAssets = validate(
  rawResumeAssetsSchema,
  rawResumeAssets,
  "resume assets",
);

const validatedSkillGroups = validate(
  rawSkillGroupsSchema,
  rawSkillGroups,
  "skill groups",
);

const validatedProfileVariants = validate(
  rawProfileVariantsSchema,
  rawProfileVariants,
  "profile variants",
);

// A resume entry may carry null facts only while its PDF is absent (child
// spec 0001 AC-7). With the file present, both lastUpdated and pageCount are
// required, so a null fact next to an existing PDF fails the build here.
function assertResumeFactsWhenFilePresent(
  positioning: ResumePositioning,
  entry: {
    lastUpdated: string | null;
    pageCount: number | null;
    pdfUrl: string;
  },
): void {
  const filePath = join(
    process.cwd(),
    "public",
    entry.pdfUrl.replace(/^\/+/, ""),
  );
  if (!existsSync(filePath)) {
    return;
  }
  const missing = [
    entry.lastUpdated === null ? "lastUpdated" : null,
    entry.pageCount === null ? "pageCount" : null,
  ].filter((field): field is string => field !== null);
  if (missing.length > 0) {
    throw new Error(
      `Resume asset "${positioning}" has PDF present but missing ${missing.join(" and ")}`,
    );
  }
}

/* ------------------------------------------------------------------ */
/* Cross-entry checks                                                  */
/* ------------------------------------------------------------------ */

// Unique experience IDs
const experienceIds = new Set<string>();
for (const entry of validatedExperienceEntries) {
  if (experienceIds.has(entry.id)) {
    throw new Error(`Duplicate experience id: ${entry.id}`);
  }
  experienceIds.add(entry.id);
}

// Unique case study slugs
const caseStudySlugs = new Set<string>();
for (const entry of validatedCaseStudies) {
  if (caseStudySlugs.has(entry.slug)) {
    throw new Error(`Duplicate case study slug: ${entry.slug}`);
  }
  caseStudySlugs.add(entry.slug);
}

// Experience verifiedArtifactSlugs must point to real case study slugs
for (const entry of validatedExperienceEntries) {
  for (const slug of entry.verifiedArtifactSlugs) {
    if (!caseStudySlugs.has(slug)) {
      throw new Error(
        `Experience entry "${entry.id}" references unknown case study slug: ${slug}`,
      );
    }
  }
}

// Case study nextSlug must point to real case study slug or be null
for (const entry of validatedCaseStudies) {
  if (entry.nextSlug !== null && !caseStudySlugs.has(entry.nextSlug)) {
    throw new Error(
      `Case study "${entry.slug}" nextSlug references unknown slug: ${entry.nextSlug}`,
    );
  }
}

/* ------------------------------------------------------------------ */
/* Derivation helpers                                                  */
/* ------------------------------------------------------------------ */

// Map slug -> case study for quick lookup
const caseStudyBySlugMap = new Map<string, (typeof validatedCaseStudies)[0]>();
for (const cs of validatedCaseStudies) {
  caseStudyBySlugMap.set(cs.slug, cs);
}

// Derive CaseStudyRef from slug
function deriveCaseStudyRef(slug: string): CaseStudyRef {
  const cs = caseStudyBySlugMap.get(slug);
  if (!cs) {
    throw new Error(
      `Internal error: case study slug not found in derived map: ${slug}`,
    );
  }
  return { slug: cs.slug, title: cs.title };
}

// Derive nextCaseStudy from nextSlug
function deriveNextCaseStudy(
  nextSlug: string | null,
): CaseStudyDetail["nextCaseStudy"] {
  if (nextSlug === null) return null;
  const cs = caseStudyBySlugMap.get(nextSlug);
  if (!cs) {
    throw new Error(
      `Internal error: nextSlug not found in derived map: ${nextSlug}`,
    );
  }
  return { slug: cs.slug, title: cs.title, hook: cs.subtitle };
}

/* ------------------------------------------------------------------ */
/* Build validated exports                                             */
/* ------------------------------------------------------------------ */

// Profile
export const profile: EngineerProfileHero = validate(
  engineerProfileHeroSchema,
  {
    ...validatedProfile,
    // resumePdfPath removed per spec amendment
  },
  "profile (final)",
);

// Timeline intro (validated, consumed by the experience page and its metadata)
export const timelineIntro: string = validate(
  z.string().trim().min(1, "timeline intro must not be empty"),
  rawTimelineIntro,
  "timeline intro",
);

// Education
export const education: EducationEntry = validate(
  educationEntrySchema,
  validatedEducation,
  "education (final)",
);

// Experience entries with derived CaseStudyRef objects
export const experienceEntries: ExperienceEntry[] =
  validatedExperienceEntries.map((entry) =>
    validate(
      experienceEntrySchema,
      {
        ...entry,
        verifiedArtifacts: entry.verifiedArtifactSlugs.map(deriveCaseStudyRef),
      },
      `experience entry ${entry.id} (final)`,
    ),
  );

// Case studies with derived nextCaseStudy
export const caseStudies: CaseStudyDetail[] = validatedCaseStudies.map(
  (entry) =>
    validate(
      caseStudyDetailSchema,
      {
        ...entry,
        nextCaseStudy: deriveNextCaseStudy(entry.nextSlug),
      },
      `case study ${entry.slug} (final)`,
    ),
);

// Resume assets: one validated entry per positioning (spec 0003).
// Profile, skills and resume all default to the full-stack positioning
// (spec 0005): there is no second default.
export const defaultProfilePositioning: ResumePositioning = "full-stack";

// Display order and short labels for the variant switch. The ids are the map
// keys of resumeAssets and the profile variant config, so the switch cannot
// offer a variant without a resume or config entry (spec 0005 AC-6).
export const profileVariantOptions: readonly ResumePositioningOption[] = [
  { id: "full-stack", label: validatedProfileVariants["full-stack"].label },
  { id: "ai", label: validatedProfileVariants.ai.label },
];

for (const positioning of Object.keys(
  validatedResumeAssets,
) as ResumePositioning[]) {
  const entry = validatedResumeAssets[positioning];
  assertResumeFactsWhenFilePresent(positioning, entry);
  assertResumeFileExists(positioning, entry.pdfUrl);
}

export const resumeAssets: ResumeAssets = validate(
  resumeAssetsSchema,
  validatedResumeAssets,
  "resume assets (final)",
);

/* ------------------------------------------------------------------ */
/* Lookup exports                                                      */
/* ------------------------------------------------------------------ */

export function caseStudyBySlug(slug: string): CaseStudyDetail | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}

/* ------------------------------------------------------------------ */
/* Short core stack labels (home cards only)                          */
/* ------------------------------------------------------------------ */

// Explicit short-label mappings for known long verifiedStack entries.
const shortStackLabelMap: Record<string, string> = {
  "Next.js 15 (App Router)": "Next.js",
  "Next.js 16": "Next.js",
  "tRPC v11": "tRPC",
  "React 19": "React",
  "Drizzle ORM + PostgreSQL": "PostgreSQL",
  "Mux (video processing & delivery)": "Mux",
  "Upstash Workflow (QStash)": "Upstash",
  "Cloudflare AI (Flux-1-Schnell)": "Cloudflare AI",
  "UploadThing (asset storage)": "UploadThing",
  "Clerk (authentication)": "Clerk",
  "Tailwind CSS + shadcn/ui": "Tailwind CSS",
  "Inngest Agent Kit": "Inngest",
  "PostgreSQL (Neon)": "PostgreSQL",
};

function shortenStackLabel(label: string): string {
  const mapped = shortStackLabelMap[label];
  if (mapped !== undefined) {
    return mapped;
  }
  // Generic fallback: strip parenthetical qualifiers and trailing version tokens.
  return label
    .replace(/\s*\([^)]*\)\s*$/, "")
    .replace(/\s+(?:v?\d+(?:\.\d+)*)\s*$/, "");
}

// Shorten each verifiedStack entry to a core label, dedupe preserving
// data order, and cap the list at five labels.
export function shortCoreStackLabels(stack: string[]): string[] {
  const seen = new Set<string>();
  const labels: string[] = [];
  for (const raw of stack) {
    const label = shortenStackLabel(raw);
    if (!seen.has(label)) {
      seen.add(label);
      labels.push(label);
    }
  }
  return labels.slice(0, 5);
}

/* ------------------------------------------------------------------ */
/* Skills (spec 0004)                                                  */
/* ------------------------------------------------------------------ */

// Unique skill group ids
const skillGroupIds = new Set<string>();
for (const group of validatedSkillGroups) {
  if (skillGroupIds.has(group.id)) {
    throw new Error(`Duplicate skill group id: ${group.id}`);
  }
  skillGroupIds.add(group.id);
}

export const skillGroups: SkillGroup[] = validatedSkillGroups;

export function skillsForPositioning(
  positioning: ResumePositioning,
): SkillGroup[] {
  return skillGroups.filter((group) => group.variants.includes(positioning));
}

/* ------------------------------------------------------------------ */
/* Project index cards (derived for home page)                         */
/* ------------------------------------------------------------------ */

export const projectIndexCards: ProjectIndexCard[] = caseStudies.map((cs) => ({
  slug: cs.slug,
  title: cs.title,
  oneLineArchitectureHook: cs.subtitle,
  verifiedStack: shortCoreStackLabels(cs.verifiedStack),
  liveDemo: cs.liveDemo,
  repo: cs.repo,
}));

/* ------------------------------------------------------------------ */
/* Portfolio variants (spec 0005)                                      */
/* ------------------------------------------------------------------ */

// Every order array in a variant config must be a full permutation of its
// real list: no unknown ids, no repeats, nothing dropped. A variant can then
// only reorder existing facts, never add a claim (spec 0005 AC-2, invariant 2).
function assertPermutation(
  variant: ResumePositioning,
  field: string,
  order: readonly string[],
  realIds: readonly string[],
): void {
  const real = new Set(realIds);
  const seen = new Set<string>();
  for (const id of order) {
    if (!real.has(id)) {
      throw new Error(
        `Profile variant "${variant}" ${field} references unknown id: ${id}`,
      );
    }
    if (seen.has(id)) {
      throw new Error(
        `Profile variant "${variant}" ${field} repeats id: ${id}`,
      );
    }
    seen.add(id);
  }
  for (const id of realIds) {
    if (!seen.has(id)) {
      throw new Error(
        `Profile variant "${variant}" ${field} is missing id: ${id}`,
      );
    }
  }
}

function assertOrder(
  variant: ResumePositioning,
  field: "projectSlugs" | "skillGroupIds" | "experienceIds",
  order: readonly string[],
): void {
  if (field === "projectSlugs") {
    assertPermutation(
      variant,
      field,
      order,
      caseStudies.map((cs) => cs.slug),
    );
  } else if (field === "skillGroupIds") {
    // The skill group list includes the AI-only group, which the full-stack
    // variant never shows; the permutation covers the full list so a variant
    // still names every group exactly once and visibility stays the filter's job.
    assertPermutation(
      variant,
      field,
      order,
      skillGroups.map((group) => group.id),
    );
  } else {
    assertPermutation(
      variant,
      field,
      order,
      experienceEntries.map((entry) => entry.id),
    );
  }
}

const viewProjectCardBySlug = new Map(
  projectIndexCards.map((card) => [card.slug, card] as const),
);
const viewExperienceById = new Map(
  experienceEntries.map((entry) => [entry.id, entry] as const),
);
const viewSkillGroupById = new Map(
  skillGroups.map((group) => [group.id, group] as const),
);

function pickOrdered<T>(
  ids: readonly string[],
  lookup: ReadonlyMap<string, T>,
  field: string,
): T[] {
  const picked = ids
    .map((id) => lookup.get(id))
    .filter((value): value is T => value !== undefined);
  if (picked.length !== ids.length) {
    // The permutation check above makes this unreachable at module load; guard
    // anyway so a caller with a hand edited config fails loudly, not silently.
    throw new Error(
      `Profile variant ${field}: an id has no matching validated entry`,
    );
  }
  return picked;
}

export function getPortfolioView(variantId: ResumePositioning): PortfolioView {
  const config = validatedProfileVariants[variantId];
  return {
    variant: variantId,
    profile: {
      ...profile,
      headline: config.headline,
      summaryProse: config.subline,
    },
    projects: pickOrdered(
      config.projectSlugs,
      viewProjectCardBySlug,
      `${variantId}.projectSlugs`,
    ),
    experience: pickOrdered(
      config.experienceIds,
      viewExperienceById,
      `${variantId}.experienceIds`,
    ),
    skillGroups: pickOrdered(
      config.skillGroupIds,
      viewSkillGroupById,
      `${variantId}.skillGroupIds`,
    ).filter((group) => group.variants.includes(variantId)),
    resume: resumeAssets[variantId],
  };
}

for (const variant of Object.keys(
  validatedProfileVariants,
) as ResumePositioning[]) {
  const config = validatedProfileVariants[variant];
  assertOrder(variant, "projectSlugs", config.projectSlugs);
  assertOrder(variant, "skillGroupIds", config.skillGroupIds);
  assertOrder(variant, "experienceIds", config.experienceIds);
}

export const profileVariants: Record<ResumePositioning, PortfolioView> = {
  "full-stack": getPortfolioView("full-stack"),
  ai: getPortfolioView("ai"),
};

/* ------------------------------------------------------------------ */
/* Validation side effect runs on module load                          */
/* ------------------------------------------------------------------ */

// If any validation or cross-entry check fails, this module throws,
// which causes `next build` to fail with the error message.
