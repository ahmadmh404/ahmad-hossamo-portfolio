# API & Data Contract

This portfolio exposes **zero runtime HTTP/tRPC API endpoints**. Instead, the "API" is the strict build-time TypeScript/Zod contract between the local content store and the UI View DTOs defined in `screens-manifest.json`.

## 1. Core Domain Schemas (Build-Time Zod Contract)

Every content record must satisfy these exact types before Next.js compiles a page:

### `EngineerProfileSchema`

```ts
export interface EngineerProfile {
  fullName: string; // e.g., "Ahmad Hossamo"
  headline: string; // e.g., "AI-Enabled Software Engineer | Full-Stack Development | AI Integrations & Architecture"
  location: string; // e.g., "Tartus, Syria"
  summaryProse: string; // Max 450 chars, concrete production focus
  email: string; // Validated email format ("ahmadhossamo789@gmail.com")
  githubUrl: string | null; // Valid HTTPS URL or null (renders Link Pending)
  linkedinUrl: string | null; // Valid HTTPS URL or null (renders Link Pending)
  resumePdfPath: string; // Static public path, e.g., "/resume/Ahmad_Hossamo_Resume.pdf"
}
```

### `ProjectCaseStudySchema`

````ts
export type ArtifactStatus = 'live' | 'repo_only' | 'link_pending';

export interface SystemFlowNode {
  id: string;
  label: string;
  layer: 'client' | 'api' | 'queue' | 'ai' | 'db';
  detail: string;            // Explains data contract, rate limit, or failure handling at this step
}

export interface ArchitecturalTradeOff {
  decision: string;          // What was chosen (e.g., "Inngest async background queue over synchronous API route")
  reasoning: string;         // Why it was chosen
  failureModePrevented: string; // Concrete production failure avoided (e.g., "Vercel serverless timeout during LLM generation")
}

export interface ProjectCaseStudy {
  slug: string;              // URL-safe kebab-case (e.g., "meawtube", "ai-job-board")
  order: number;             // Explicit display priority
  title: string;
  subtitle: string;
  oneLineArchitectureHook: string;
  verifiedStack: string[];   // Non-empty array of technologies actually used in this system
  liveDemoUrl: string | null;
  repoUrl: string | null;
  artifactStatus: ArtifactStatus; // Derived deterministically at build time
  systemFlowNodes: SystemFlowNode[]; // Min 3 nodes showing end-to-end data flow
  keyTradeOffs: ArchitecturalTradeOff[]; // Min 2 documented trade-offs

  # API & Data Contract

This portfolio exposes **zero runtime HTTP/tRPC API endpoints**. Instead, the "API" is the strict build-time TypeScript/Zod contract between the local content store and the UI View DTOs defined in `screens-manifest.json`.

## 1. Core Domain Schemas (Build-Time Zod Contract)

Every content record must satisfy these exact types before Next.js compiles a page:

### `EngineerProfileSchema`
```ts
export interface EngineerProfile {
  fullName: string;          // e.g., "Ahmad Hossamo"
  headline: string;          // e.g., "AI-Enabled Software Engineer | Full-Stack Development | AI Integrations & Architecture"
  location: string;          // e.g., "Tartus, Syria"
  summaryProse: string;      // Max 450 chars, concrete production focus
  email: string;             // Validated email format ("ahmadhossamo789@gmail.com")
  githubUrl: string | null;  // Valid HTTPS URL or null (renders Link Pending)
  linkedinUrl: string | null;// Valid HTTPS URL or null (renders Link Pending)
  resumePdfPath: string;     // Static public path, e.g., "/resume/Ahmad_Hossamo_Resume.pdf"
}
````

### `ProjectCaseStudySchema`

```ts
export type ArtifactStatus = "live" | "repo_only" | "link_pending";

export interface SystemFlowNode {
  id: string;
  label: string;
  layer: "client" | "api" | "queue" | "ai" | "db";
  detail: string; // Explains data contract, rate limit, or failure handling at this step
}

export interface ArchitecturalTradeOff {
  decision: string; // What was chosen (e.g., "Inngest async background queue over synchronous API route")
  reasoning: string; // Why it was chosen
  failureModePrevented: string; // Concrete production failure avoided (e.g., "Vercel serverless timeout during LLM generation")
}

export interface ProjectCaseStudy {
  slug: string; // URL-safe kebab-case (e.g., "meawtube", "ai-job-board")
  order: number; // Explicit display priority
  title: string;
  subtitle: string;
  oneLineArchitectureHook: string;
  verifiedStack: string[]; // Non-empty array of technologies actually used in this system
  liveDemoUrl: string | null;
  repoUrl: string | null;
  artifactStatus: ArtifactStatus; // Derived deterministically at build time
  systemFlowNodes: SystemFlowNode[]; // Min 3 nodes showing end-to-end data flow
  keyTradeOffs: ArchitecturalTradeOff[]; // Min 2 documented trade-offs
  bodyMdx: string; // Compiled MDX narrative
}
```

### `ExperienceEntrySchema` & `EducationEntrySchema`

```ts
export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  period: string;
  architecturalHighlights: string[]; // Concrete engineering outcomes only
}

export interface EducationEntry {
  degree: string;
  institution: string;
  graduationYear: string;
}
```

## 2. Deterministic Derivation & Error Rules

- **Derived `artifactStatus`:**
  - If `liveDemoUrl !== null` -> `'live'`
  - Else if `repoUrl !== null` -> `'repo_only'`
  - Else -> `'link_pending'`
- **Build-Time Failure Conditions:**
  - Duplicate `slug` across case studies -> **Fail build**.
  - Empty `verifiedStack` or fewer than 2 `keyTradeOffs` -> **Fail build**.
  - Invalid URL string (e.g., `""`, `"#"`, `"http://localhost..."`) in `liveDemoUrl` or `repoUrl` -> **Fail build** (must be valid `https://` URL or explicit `null`).
  - Missing PDF file at `resumePdfPath` -> **Fail build**.

## 3. Banned Data Fields (Anti-Contract)

To protect the engineering-grade UX, these properties must **never** exist in schemas or View DTOs:

- `skillScore` / `proficiencyPercentage`
- `testimonialQuote` / `starRating`
- `viewCount` / `likeCount`
- `placeholderMetrics` (e.g., `"99.9% uptime"` unless backed by a verifiable artifact)

```js
/**
 * Free-form compiled MDX narrative explaining how the system works under the hood.
 * Keep it proportional to the project's complexity—a full distributed pipeline warrants
 * deeper webhook/queue breakdowns, while a smaller tool only needs a concise walkthrough
 * of its core mechanism and key code/schema excerpt.
 *
 * Focus on:
 * - How data flows and state changes across boundaries (client, workers, external APIs, DB)
 * - Concrete safeguards or edge cases handled (rate limits, retries, validation, caching)
 * - Real, inspectable code or schema snippets rather than marketing copy
 */
```

bodyMdx: string; // Compiled MDX narrative

````

### `ExperienceEntrySchema` & `EducationEntrySchema`
```ts
export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  period: string;
  architecturalHighlights: string[]; // Concrete engineering outcomes only
}

export interface EducationEntry {
  degree: string;
  institution: string;
  graduationYear: string;
}
````

## 2. Deterministic Derivation & Error Rules

- **Derived `artifactStatus`:**
  - If `liveDemoUrl !== null` -> `'live'`
  - Else if `repoUrl !== null` -> `'repo_only'`
  - Else -> `'link_pending'`
- **Build-Time Failure Conditions:**
  - Duplicate `slug` across case studies -> **Fail build**.
  - Empty `verifiedStack` or fewer than 2 `keyTradeOffs` -> **Fail build**.
  - Invalid URL string (e.g., `""`, `"#"`, `"http://localhost..."`) in `liveDemoUrl` or `repoUrl` -> **Fail build** (must be valid `https://` URL or explicit `null`).
  - Missing PDF file at `resumePdfPath` -> **Fail build**.

## 3. Banned Data Fields (Anti-Contract)

To protect the engineering-grade UX, these properties must **never** exist in schemas or View DTOs:

- `skillScore` / `proficiencyPercentage`
- `testimonialQuote` / `starRating`
- `viewCount` / `likeCount`
- `placeholderMetrics` (e.g., `"99.9% uptime"` unless backed by a verifiable artifact)
