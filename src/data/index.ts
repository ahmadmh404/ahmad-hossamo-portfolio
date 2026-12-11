import { z } from "zod";

import type {
  EngineerProfileHero,
  ProjectIndexCard,
  ExperienceEntry,
  EducationEntry,
  CaseStudyDetail,
  CaseStudyRef,
  ResumeAsset,
} from "@/types";

import { rawProfile, rawEducation } from "./profile";

import { rawExperienceEntries } from "./experience";

import { rawCaseStudies } from "./case-studies";

import { rawResumeAsset } from "./resume";

import {
  engineerProfileHeroSchema,
  educationEntrySchema,
  experienceEntrySchema,
  caseStudyDetailSchema,
  resumeAssetSchema,
  rawProfileSchema,
  rawEducationSchema,
  rawExperienceEntrySchema,
  rawCaseStudyEntrySchema,
  rawResumeAssetSchema,
} from "./schema";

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

const validatedResumeAsset = validate(
  rawResumeAssetSchema,
  rawResumeAsset,
  "resume asset",
);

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

// Resume asset
export const resumeAsset: ResumeAsset = validate(
  resumeAssetSchema,
  validatedResumeAsset,
  "resume asset (final)",
);

/* ------------------------------------------------------------------ */
/* Lookup exports                                                      */
/* ------------------------------------------------------------------ */

export function caseStudyBySlug(slug: string): CaseStudyDetail | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}

/* ------------------------------------------------------------------ */
/* Project index cards (derived for home page)                         */
/* ------------------------------------------------------------------ */

export const projectIndexCards: ProjectIndexCard[] = caseStudies.map((cs) => ({
  slug: cs.slug,
  title: cs.title,
  oneLineArchitectureHook: cs.subtitle,
  verifiedStack: cs.verifiedStack,
  liveDemo: cs.liveDemo,
  repo: cs.repo,
}));

/* ------------------------------------------------------------------ */
/* Validation side effect runs on module load                          */
/* ------------------------------------------------------------------ */

// If any validation or cross-entry check fails, this module throws,
// which causes `next build` to fail with the error message.
