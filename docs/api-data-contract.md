# API & Data Contract

This portfolio exposes **zero runtime HTTP/tRPC API endpoints**. Instead, the "API" is the strict build-time TypeScript/Zod contract between the local content store and the UI View DTOs defined in `src/types/index.ts`. All schemas live in `src/data/schema.ts` and are parsed at build time by Next.js.

## 1. Core Domain Schemas (Build-Time Zod Contract)

Every content record must satisfy these exact schemas before Next.js compiles a page. They are the source of truth; `docs/types.ts` mirrors them.

### `artifactLinkSchema`

```ts
export const artifactLinkSchema = z.object({
  url: z.string().url("must be a valid URL")
    .refine((url) => url.startsWith("https://"), {
      message: "url must start with https://",
    })
    .nullable(),
  state: z.enum(["available", "pending", "private"]),
}).refine((data) => (data.state === "available") === (data.url !== null), {
  message: "url must be present only when state is available",
  path: ["url"],
});
```

Invariant: `url` is non-null if and only if `state === "available"`. Never render `#` or a broken href; render a disabled badge instead (`Link Pending` / `Repo Private`).

### `caseStudyRefSchema`

```ts
export const caseStudyRefSchema = z.object({
  slug: z.string().min(1, "slug is required"),
  title: z.string().min(1, "title is required"),
});
```

### `engineerProfileHeroSchema`

```ts
export const engineerProfileHeroSchema = z.object({
  fullName: z.string().min(1),
  handle: z.string().min(1),
  headline: z.string().min(1),
  location: z.string().min(1),
  summaryProse: z.string().min(1),
  email: z.string().email("must be a valid email"),
  github: artifactLinkSchema,
  linkedin: artifactLinkSchema,
});
```

### `educationEntrySchema`

```ts
export const educationEntrySchema = z.object({
  degree: z.string().min(1),
  institution: z.string().min(1),
  detail: z.string().optional(),
  graduationYear: z.string().min(1),
});
```

### `experienceEntrySchema`

```ts
export const experienceEntrySchema = z.object({
  id: z.string().min(1),
  role: z.string().min(1),
  organization: z.string().min(1),
  period: z.string().min(1),
  kindLabel: z.string().min(1),
  summary: z.string().min(1),
  architecturalHighlights: z.array(z.string().min(1))
    .min(1, "at least one highlight required"),
  verifiedArtifacts: z.array(caseStudyRefSchema),
});
```

### Flow layer and node

```ts
export const flowLayerSchema = z.enum(["client", "api", "queue", "ai", "db"]);

export const systemFlowNodeSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  layer: flowLayerSchema,
  detail: z.string().min(1),
});
```

### `tradeOffSchema`

```ts
export const tradeOffSchema = z.object({
  decision: z.string().min(1),
  reasoning: z.string().min(1),
  failureModePrevented: z.string().min(1),
});
```

### `implementationSnippetSchema`

```ts
export const implementationSnippetSchema = z.object({
  filename: z.string().min(1),
  language: z.string().min(1),
  code: z.string().min(1),
});
```

### `proseSectionSchema`

Discriminated union on `kind` (`prose` or `bullets`). Each entry requires `id`, `heading`, and at least one paragraph or bullet.

### `caseStudyDetailSchema`

```ts
export const caseStudyDetailSchema = z.object({
  slug: z.string().min(1),
  caseStudyNumber: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
  subtitle: z.string().min(1),
  verifiedStack: z.array(z.string().min(1))
    .min(1, "at least one stack tag required"),
  liveDemo: artifactLinkSchema,
  repo: artifactLinkSchema,
  systemFlowNodes: z.array(systemFlowNodeSchema)
    .min(3, "at least 3 flow steps required"),
  keyTradeOffs: z.array(tradeOffSchema)
    .min(2, "at least 2 tradeoffs required"),
  snippet: implementationSnippetSchema,
  sections: z.array(proseSectionSchema)
    .min(3, "at least 3 prose sections required"),
  nextCaseStudy: z.object({
    slug: z.string().min(1),
    title: z.string().min(1),
    hook: z.string().min(1),
  }).nullable(),
})
```

Refinements on `caseStudyDetailSchema`:

1. Sections must include `problem` and `failure-modes` ids.
2. `problem` must appear before `failure-modes` in section order.
3. Section ids must be unique within a case study.
4. Flow step ids must be unique within a case study.

### `resumeAssetSchema`

```ts
export const resumeAssetSchema = z.object({
  fileName: z.string().min(1),
  pdfUrl: z.string().min(1)
    .refine((url) => url.startsWith("/") || /^https?:\/\//.test(url), {
      message: "pdfUrl must be a valid URL or a local path starting with /",
    }),
  lastUpdated: z.string().nullable(),
  email: z.string().email("must be a valid email"),
  github: artifactLinkSchema,
  linkedin: artifactLinkSchema,
  pageCount: z.number().int().positive("page count must be a positive integer")
    .nullable(),
}).refine((data) => (data.lastUpdated !== null) === (data.pageCount !== null), {
  message: "lastUpdated and pageCount must both be present or both be null",
  path: ["lastUpdated"],
});
```

## 2. Deterministic Derivation & Error Rules

**Build-time failure conditions:**

- Duplicate `slug` across case studies → **Fail build**.
- Empty `verifiedStack` → **Fail build**.
- Fewer than 2 `keyTradeOffs` → **Fail build**.
- Invalid URL string (e.g. `""`, `"#"`, `"http://localhost..."`) in `liveDemo` or `repo` → **Fail build** (must be a valid `https://` URL or explicit `null`).
- Missing required fields (slug, title, summary, subtitle, verifiedStack, caseStudyNumber) → **Fail build**.
- Sections missing `problem` or `failure-modes` → **Fail build**.
- Section order wrong (`problem` must come before `failure-modes`) → **Fail build**.
- Duplicate section ids → **Fail build**.
- Duplicate flow step ids → **Fail build**.
- `lastUpdated` and `pageCount` mismatch (one null, one present) → **Fail build**.

## 3. Banned Data Fields (Anti-Contract)

To protect the engineering-grade UX, these properties must **never** exist in schemas or View DTOs:

- `skillScore` / `proficiencyPercentage`
- `testimonialQuote` / `starRating`
- `viewCount` / `likeCount`
- `placeholderMetrics` (e.g. `"99.9% uptime"` unless backed by a verifiable artifact)
