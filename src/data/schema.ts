import { z } from "zod";

import type { ResumePositioning } from "@/types";

/* ------------------------------------------------------------------ */
/* Shared                                                              */
/* ------------------------------------------------------------------ */

export const artifactLinkSchema = z
  .object({
    url: z
      .string()
      .url("must be a valid URL")
      .refine((url) => url.startsWith("https://"), {
        message: "url must start with https://",
      })
      .nullable(),
    state: z.enum(["available", "pending", "private"]),
  })
  .refine((data) => (data.state === "available") === (data.url !== null), {
    message: "url must be present only when state is available",
    path: ["url"],
  });

export type ArtifactLink = z.infer<typeof artifactLinkSchema>;

export const caseStudyRefSchema = z.object({
  slug: z.string().min(1, "slug is required"),
  title: z.string().min(1, "title is required"),
});

export type CaseStudyRef = z.infer<typeof caseStudyRefSchema>;

const nonEmptyString = z.string().min(1, "must not be empty");

/* ------------------------------------------------------------------ */
/* Profile & Education                                                 */
/* ------------------------------------------------------------------ */

export const engineerProfileHeroSchema = z.object({
  fullName: nonEmptyString,
  handle: nonEmptyString,
  headline: nonEmptyString,
  location: nonEmptyString,
  summaryProse: nonEmptyString,
  email: z.string().email("must be a valid email"),
  github: artifactLinkSchema,
  linkedin: artifactLinkSchema,
});

export type EngineerProfileHero = z.infer<typeof engineerProfileHeroSchema>;

export const educationEntrySchema = z.object({
  degree: nonEmptyString,
  institution: nonEmptyString,
  detail: z.string().optional(),
  graduationYear: nonEmptyString,
});

export type EducationEntry = z.infer<typeof educationEntrySchema>;

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

export const experienceEntrySchema = z.object({
  id: nonEmptyString,
  role: nonEmptyString,
  organization: nonEmptyString,
  period: nonEmptyString,
  kindLabel: nonEmptyString,
  summary: nonEmptyString,
  architecturalHighlights: z
    .array(nonEmptyString)
    .min(1, "at least one highlight required"),
  verifiedArtifacts: z.array(caseStudyRefSchema),
});

export type ExperienceEntry = z.infer<typeof experienceEntrySchema>;

/* ------------------------------------------------------------------ */
/* Case Studies                                                        */
/* ------------------------------------------------------------------ */

export const flowLayerSchema = z.enum(["client", "api", "queue", "ai", "db"]);

export const systemFlowNodeSchema = z.object({
  id: nonEmptyString,
  label: nonEmptyString,
  layer: flowLayerSchema,
  detail: nonEmptyString,
});

export type SystemFlowNode = z.infer<typeof systemFlowNodeSchema>;

export const tradeOffSchema = z.object({
  decision: nonEmptyString,
  reasoning: nonEmptyString,
  failureModePrevented: nonEmptyString,
});

export type TradeOff = z.infer<typeof tradeOffSchema>;

export const implementationSnippetSchema = z.object({
  filename: nonEmptyString,
  language: nonEmptyString,
  code: nonEmptyString,
});

export type ImplementationSnippet = z.infer<typeof implementationSnippetSchema>;

export const proseSectionSchema = z.discriminatedUnion("kind", [
  z.object({
    id: nonEmptyString,
    heading: nonEmptyString,
    kind: z.literal("prose"),
    paragraphs: z
      .array(nonEmptyString)
      .min(1, "at least one paragraph required"),
  }),
  z.object({
    id: nonEmptyString,
    heading: nonEmptyString,
    kind: z.literal("bullets"),
    bullets: z.array(nonEmptyString).min(1, "at least one bullet required"),
  }),
]);

export type ProseSection = z.infer<typeof proseSectionSchema>;

export const caseStudyDetailSchema = z
  .object({
    slug: nonEmptyString,
    caseStudyNumber: nonEmptyString,
    title: nonEmptyString,
    summary: nonEmptyString,
    subtitle: nonEmptyString,
    verifiedStack: z
      .array(nonEmptyString)
      .min(1, "at least one stack tag required"),
    liveDemo: artifactLinkSchema,
    repo: artifactLinkSchema,
    systemFlowNodes: z
      .array(systemFlowNodeSchema)
      .min(3, "at least 3 flow steps required"),
    keyTradeOffs: z
      .array(tradeOffSchema)
      .min(2, "at least 2 tradeoffs required"),
    snippet: implementationSnippetSchema,
    sections: z
      .array(proseSectionSchema)
      .min(3, "at least 3 prose sections required"),
    nextCaseStudy: z
      .object({
        slug: nonEmptyString,
        title: nonEmptyString,
        hook: nonEmptyString,
      })
      .nullable(),
  })
  .refine(
    (data) => {
      const requiredIds = ["problem", "failure-modes"];
      const foundIds = data.sections.map((s) => s.id);
      return requiredIds.every((id) => foundIds.includes(id));
    },
    {
      message: "sections must include problem and failure-modes in that order",
      path: ["sections"],
    },
  )
  .refine(
    (data) => {
      const requiredIds = ["problem", "failure-modes"];
      const foundIds = data.sections.map((s) => s.id);
      const indices = requiredIds.map((id) => foundIds.indexOf(id));
      const first = indices[0];
      const second = indices[1];
      if (first === undefined || second === undefined) return false;
      return first < second;
    },
    {
      message: "sections must appear in order: problem, failure-modes",
      path: ["sections"],
    },
  )
  .refine(
    (data) => {
      const ids = data.sections.map((s) => s.id);
      return new Set(ids).size === ids.length;
    },
    {
      message: "section ids must be unique within a case study",
      path: ["sections"],
    },
  )
  .refine(
    (data) => {
      const ids = data.systemFlowNodes.map((n) => n.id);
      return new Set(ids).size === ids.length;
    },
    {
      message: "flow step ids must be unique within a case study",
      path: ["systemFlowNodes"],
    },
  );

export type CaseStudyDetail = z.infer<typeof caseStudyDetailSchema>;

/* ------------------------------------------------------------------ */
/* Resume                                                              */
/* ------------------------------------------------------------------ */

// Positioning ids shared with the Slice 2 profile variants (feature 18).
// The shape is declared in src/types/index.ts so the schema and the view
// contracts cannot drift apart.
export const resumePositioningSchema: z.ZodType<ResumePositioning> = z.enum([
  "ai",
  "full-stack",
]);

export const resumeAssetSchema = z
  .object({
    fileName: nonEmptyString,
    pdfUrl: z
      .string()
      .min(1, "pdfUrl is required")
      .refine((url) => url.startsWith("/") || /^https?:\/\//.test(url), {
        message: "pdfUrl must be a valid URL or a local path starting with /",
      }),
    lastUpdated: z.string().nullable(),
    email: z.string().email("must be a valid email"),
    github: artifactLinkSchema,
    linkedin: artifactLinkSchema,
    pageCount: z
      .number()
      .int()
      .positive("page count must be a positive integer")
      .nullable(),
  })
  .refine((data) => (data.lastUpdated !== null) === (data.pageCount !== null), {
    message: "lastUpdated and pageCount must both be present or both be null",
    path: ["lastUpdated"],
  });

export type ResumeAsset = z.infer<typeof resumeAssetSchema>;

// Exactly one resume entry per positioning: a missing key fails the parse.
export const resumeAssetsSchema = z.object({
  ai: resumeAssetSchema,
  "full-stack": resumeAssetSchema,
});

export type ResumeAssets = z.infer<typeof resumeAssetsSchema>;

/* ------------------------------------------------------------------ */
/* Raw entry schemas (stored shapes with slug references)              */
/* ------------------------------------------------------------------ */

export const rawProfileSchema = z.object({
  fullName: nonEmptyString,
  handle: nonEmptyString,
  headline: nonEmptyString,
  location: nonEmptyString,
  summaryProse: nonEmptyString,
  email: z.string().email("must be a valid email"),
  github: artifactLinkSchema,
  linkedin: artifactLinkSchema,
});

export type RawProfile = z.infer<typeof rawProfileSchema>;

export const rawEducationSchema = z.object({
  degree: nonEmptyString,
  institution: nonEmptyString,
  detail: z.string().optional(),
  graduationYear: nonEmptyString,
});

export type RawEducation = z.infer<typeof rawEducationSchema>;

export const rawExperienceEntrySchema = z.object({
  id: nonEmptyString,
  role: nonEmptyString,
  organization: nonEmptyString,
  period: nonEmptyString,
  kindLabel: nonEmptyString,
  summary: nonEmptyString,
  architecturalHighlights: z
    .array(nonEmptyString)
    .min(1, "at least one highlight required"),
  verifiedArtifactSlugs: z.array(nonEmptyString),
});

export type RawExperienceEntry = z.infer<typeof rawExperienceEntrySchema>;

export const rawCaseStudyEntrySchema = z.object({
  slug: nonEmptyString,
  caseStudyNumber: nonEmptyString,
  title: nonEmptyString,
  summary: nonEmptyString,
  subtitle: nonEmptyString,
  verifiedStack: z
    .array(nonEmptyString)
    .min(1, "at least one stack tag required"),
  liveDemo: artifactLinkSchema,
  repo: artifactLinkSchema,
  systemFlowNodes: z
    .array(systemFlowNodeSchema)
    .min(3, "at least 3 flow steps required"),
  keyTradeOffs: z.array(tradeOffSchema).min(2, "at least 2 tradeoffs required"),
  snippet: implementationSnippetSchema,
  sections: z
    .array(proseSectionSchema)
    .min(3, "at least 3 prose sections required"),
  nextSlug: nonEmptyString.nullable(),
});

export type RawCaseStudyEntry = z.infer<typeof rawCaseStudyEntrySchema>;

export const rawResumeAssetSchema = z
  .object({
    fileName: nonEmptyString,
    pdfUrl: z
      .string()
      .min(1, "pdfUrl is required")
      .refine((url) => url.startsWith("/") || /^https?:\/\//.test(url), {
        message: "pdfUrl must be a valid URL or a local path starting with /",
      }),
    lastUpdated: z.string().nullable(),
    email: z.string().email("must be a valid email"),
    github: artifactLinkSchema,
    linkedin: artifactLinkSchema,
    pageCount: z
      .number()
      .int()
      .positive("page count must be a positive integer")
      .nullable(),
  })
  .refine((data) => (data.lastUpdated !== null) === (data.pageCount !== null), {
    message: "lastUpdated and pageCount must both be present or both be null",
    path: ["lastUpdated"],
  });

export type RawResumeAsset = z.infer<typeof rawResumeAssetSchema>;

// Exactly one resume entry per positioning: a missing key fails the parse.
export const rawResumeAssetsSchema = z.object({
  ai: rawResumeAssetSchema,
  "full-stack": rawResumeAssetSchema,
});

export type RawResumeAssets = z.infer<typeof rawResumeAssetsSchema>;

/* ------------------------------------------------------------------ */
/* Skills (spec 0004)                                                  */
/* ------------------------------------------------------------------ */

const skillVariantsSchema: z.ZodType<ResumePositioning[]> = z
  .array(resumePositioningSchema)
  .min(1, "at least one positioning variant required");

export const skillGroupSchema = z.object({
  id: nonEmptyString,
  label: nonEmptyString,
  variants: skillVariantsSchema,
  items: z.array(nonEmptyString).min(1, "at least one skill required"),
});

export type SkillGroup = z.infer<typeof skillGroupSchema>;

export const rawSkillGroupsSchema = z.array(skillGroupSchema).min(1);

export type RawSkillGroups = z.infer<typeof rawSkillGroupsSchema>;

/* ------------------------------------------------------------------ */
/* Portfolio variants (spec 0005)                                      */
/* ------------------------------------------------------------------ */

const permutationSchema = z
  .array(nonEmptyString)
  .min(1, "at least one id required");

const sublineWordsSchema: z.ZodType<string> = z
  .string()
  .min(1, "must not be empty")
  .refine((value) => value.trim().split(/\s+/).length <= 20, {
    message: "subline must be 20 words or fewer",
  });

export const profileVariantSchema = z.object({
  label: nonEmptyString,
  headline: nonEmptyString,
  subline: sublineWordsSchema,
  projectSlugs: permutationSchema,
  skillGroupIds: permutationSchema,
  experienceIds: permutationSchema,
});

export type RawProfileVariant = z.infer<typeof profileVariantSchema>;

// One entry per positioning id: a missing key fails the parse, mirroring the
// resume map so both configs use the same vocabulary.
export const rawProfileVariantsSchema = z.object({
  ai: profileVariantSchema,
  "full-stack": profileVariantSchema,
});

export type RawProfileVariants = z.infer<typeof rawProfileVariantsSchema>;
