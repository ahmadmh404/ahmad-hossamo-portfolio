import type { RawCaseStudyEntry } from "./schema";

/**
 * Case study entries - ordered list (display order = array order).
 * Each entry stores nextSlug as a string or null.
 * The data layer will derive nextCaseStudy with title and hook from the target entry.
 */

export const rawCaseStudies: RawCaseStudyEntry[] = [
  {
    slug: "meawtube",
    caseStudyNumber: "01",
    title: "MeawTube",
    summary:
      "A full-stack video platform with upload, transcoding, AI-generated metadata, and creator studio — built on Mux, Upstash Workflow, and type-safe tRPC.",
    subtitle:
      "Video platform with async AI pipelines, webhook-driven processing, and zero-orphan asset guarantees",
    verifiedStack: [
      "Next.js 15 (App Router)",
      "tRPC v11",
      "Drizzle ORM + PostgreSQL",
      "Mux (video processing & delivery)",
      "Upstash Workflow (QStash)",
      "Cloudflare AI (Flux-1-Schnell)",
      "UploadThing (asset storage)",
      "Clerk (authentication)",
      "Tailwind CSS + shadcn/ui",
    ],
    liveDemo: {
      url: null,
      state: "pending",
    },
    repo: {
      url: null,
      state: "pending",
    },
    systemFlowNodes: [
      {
        id: "client-upload",
        label: "Client initiates upload via Mux direct upload URL",
        layer: "client",
        detail:
          "Creator requests signed upload URL from tRPC; browser POSTs video directly to Mux, bypassing app server bandwidth.",
      },
      {
        id: "mux-webhook",
        label: "Mux webhook confirms asset readiness",
        layer: "api",
        detail:
          "Mux emits webhook on asset.ready; handler verifies playback ID exists, updates video record with muxStatus=ready, muxPlaybackId, duration.",
      },
      {
        id: "workflow-ai-thumbnail",
        label: "Upstash Workflow runs AI thumbnail generation",
        layer: "queue",
        detail:
          "Protected tRPC mutation triggers workflow; Cloudflare AI (Flux-1-Schnell) generates image; UploadThing stores blob; DB updated; old thumbnail cleaned up via chained workflow.",
      },
      {
        id: "workflow-ai-title",
        label: "Upstash Workflow runs AI title generation from transcript",
        layer: "ai",
        detail:
          "Workflow fetches Mux transcript, prompts Gemini to generate title, updates video record; idempotent and retryable on failure.",
      },
      {
        id: "cleanup-workflow",
        label: "Chained cleanup workflow removes orphaned assets",
        layer: "queue",
        detail:
          "On thumbnail replace or video delete, workflow deletes UploadThing files and Mux asset; runs after new asset confirmed saved — prevents partial-state loss.",
      },
      {
        id: "db-persistence",
        label: "PostgreSQL via Drizzle enforces ownership & constraints",
        layer: "db",
        detail:
          "Video row requires userId (FK cascade), muxUploadId unique; visibility enum; muxStatus tracks processing; composite indexes for cursor pagination.",
      },
    ],
    keyTradeOffs: [
      {
        decision:
          "Mux handles all transcoding and playback; no self-hosted video processing",
        reasoning:
          "Self-hosted FFmpeg adds infrastructure cost, silent failure modes (stalled encodes, disk pressure), and operational burden. Mux provides SLA, CDN delivery, generated subtitles, and webhook-driven state transitions.",
        failureModePrevented:
          "Stuck uploads with no visibility; transcoding failures that leave video records in limbo; CDN egress costs at scale.",
      },
      {
        decision:
          "Video record created only after Mux returns upload ID; visibility defaults to private",
        reasoning:
          "Ensures every video row has a corresponding Mux asset. A video cannot exist in DB without a platform-side asset. Private default prevents accidental public exposure of incomplete uploads.",
        failureModePrevented:
          "Orphan video records with no playback source; viewers landing on dead players; creator confusion over 'published' but unplayable videos.",
      },
      {
        decision:
          "AI generation runs as Upstash Workflow (QStash) jobs, not inline requests",
        reasoning:
          "AI calls (Flux, Gemini) are slow (5-30s) and flaky. Workflow provides retries, idempotency keys, observability, and decouples client latency from generation. Chained cleanup workflows guarantee asset replacement atomicity.",
        failureModePrevented:
          "Client timeouts on AI calls; half-replaced thumbnails if upload succeeds but DB update fails; silent job failures leaving stale assets.",
      },
      {
        decision: "Cleanup runs after new asset confirmed, not before",
        reasoning:
          "Replacement workflow uploads new thumbnail, updates DB, then triggers cleanup of old key. If cleanup ran first, a failed replacement would lose both old and new assets.",
        failureModePrevented:
          "Data loss during thumbnail regeneration; creator loses original thumbnail with no recovery path.",
      },
      {
        decision:
          "tRPC with Zod validation end-to-end; Drizzle schema generates insert/update/select schemas",
        reasoning:
          "Single source of truth for types across client, server, and database. Compile-time catch of schema drift. No manual DTO mapping.",
        failureModePrevented:
          "Runtime type mismatches between API and DB; over/under-fetching; silent data corruption from schema drift.",
      },
    ],
    snippet: {
      filename: "src/modules/videos/server/procedures.ts",
      language: "typescript",
      code: '  generateThumbnail: protectedProcedure\n    .input(z.object({ videoId: z.string(), prompt: z.string().min(20) }))\n    .mutation(async ({ ctx, input }) => {\n      const { id: userId } = ctx.user;\n\n      const { workflowRunId } = await workflow.trigger({\n        url: `${process.env.UPSTASH_WORKFLOW_URL}/api/videos/workflows/thumbnail`,\n        body: { userId, videoId: input.videoId, prompt: input.prompt },\n        headers: { "ngrok-skip-browser-warning": "true" },\n      });\n\n      return workflowRunId;\n    }),\n\n  // Workflow step: generate → upload → update DB → trigger cleanup of old\n  // src/app/api/videos/workflows/thumbnail/route.ts\n  const thumbnail = await context.run("generate-thumbnail", async () => {\n    const response = await fetch(url, {\n      method: "POST",\n      headers: { Authorization: `Bearer ${apiToken}`, "Content-Type": "application/json" },\n      body: JSON.stringify({ prompt: input.prompt, steps: 4 }),\n    });\n    const { image } = await validateResponseBody(response);\n    return image;\n  });\n\n  await context.run("update-video-thumbnail", async () => {\n    const utApi = new UTApi();\n    const thumbnailBlob = base64ToBlobServer(thumbnail);\n    if (thumbnailBlob.size < MINIMUM_THUMBNAIL_SVG_SIZE_BYTES) {\n      throw new Error("Generated image is too small or empty.");\n    }\n    const { data, error } = await utApi.uploadFiles(new File([thumbnailBlob], "thumbnail", { type: "image/jpeg" }));\n    if (error || !data) throw new Error("Failed Uploading File...");\n\n    await db.update(videos).set({ thumbnailKey: data.key, thumbnailUrl: data.ufsUrl })\n      .where(and(eq(videos.id, input.videoId), eq(videos.userId, input.userId)));\n\n    if (video.thumbnailKey) {\n      workflow.trigger({ url: `${process.env.UPSTASH_WORKFLOW_URL}/api/videos/workflows/cleanup`,\n        body: { mode: "thumbnail_cleanup", data: { thumbnailKey: video.thumbnailKey } } });\n    }\n  });',
    },
    sections: [
      {
        id: "problem",
        heading: "Problem",
        kind: "prose",
        paragraphs: [
          "A creator who wants to publish video online faces a binary choice: surrender audience and policy control to a centralized platform, or assemble upload, transcoding, storage, playback, authentication, and AI metadata generation from disparate services that fail at the seams. The seams break where two services hand off — an upload finishes but processing never completes, a generated thumbnail saves but the old one is never removed, a background job fails silently and leaves a half-replaced asset. The result is a video page with a player that has nothing to play, or a studio that shows a video as ready when it cannot play.",
          "MeawTube targets the creator who records and edits their own videos and needs them playable with subtitles, a thumbnail, and a management screen — without running infrastructure. The viewer browses trending feeds, subscribed creators, categories, and search; watches with playback controls, subtitles from the platform, and a watch history; likes, comments, and subscribes. Every feature is measured against: does it make a video playable and manageable? Algorithmic recommendation scores, live streaming, payments, and comment moderation tooling are explicitly out of scope because they introduce failure modes the product does not need.",
        ],
      },
      {
        id: "architecture-decisions",
        heading: "Architecture Decisions",
        kind: "prose",
        paragraphs: [
          "Video processing state comes exclusively from Mux. The app records what Mux reports after upload and processing; it never infers readiness from a file landing in storage. If the database says ready but Mux has no playback ID, the design is wrong. A video page never renders a player without a playback source — if Mux has not confirmed the asset, the page shows processing or an error, never an empty player.",
          "Background jobs are idempotent and report failure. AI generation (thumbnail via Cloudflare Flux-1-Schnell, title/description via Google Gemini) and thumbnail replacement run as Upstash Workflow jobs that can be retried; a failed job surfaces rather than leaving a half-replaced thumbnail or missing metadata. If a job can fail without anything noticing, the design is wrong.",
          "Replaced assets clean up after themselves. When a new image is stored, the previous image is removed only after the replacement is saved to the video record. If cleanup runs first, a failed replacement loses both images. The cleanup workflow supports modes: thumbnail_cleanup, thumbnail_preview_cleanup, and full_cleanup (deletes Mux asset + both UploadThing keys).",
          "The studio requires a signed-in session. Anything in the studio area is hidden until the creator is authenticated; studio controls never render for someone without a session. Every video belongs to a creator — a video record always has an owner (FK cascade on userId); an orphan video with no creator cannot exist.",
          "Type safety spans client, server, and database. Drizzle schema generates insert/update/select Zod schemas; tRPC procedures use these for input validation and output inference. A single schema change propagates compile-time errors across the entire stack — no manual DTO mapping, no runtime type mismatches.",
        ],
      },
      {
        id: "failure-modes",
        heading: "Failure Modes & Mitigations",
        kind: "bullets",
        bullets: [
          "Upload completes but Mux never emits asset.ready → video sits in muxStatus=waiting indefinitely. Mitigation: studio shows processing state prominently; revalidate mutation lets creator manually poll Mux; cron job (planned) detects and cleans stalled uploads via Mux API.",
          "AI generation workflow fails mid-execution (network error, rate limit, invalid response) → thumbnail/title not generated, no user feedback. Mitigation: Upstash Workflow provides automatic retries with exponential backoff; workflowRunId returned to client for polling; idempotency keys prevent duplicate generation on retry.",
          "Thumbnail replacement uploads new file but DB update fails → new asset orphaned in UploadThing, old thumbnail still referenced. Mitigation: workflow step order — upload → DB update → trigger cleanup of old. If DB update throws, workflow fails before cleanup trigger; new asset remains but is recoverable (manual or re-run).",
          "Video delete removes DB row but Mux asset or UploadThing files persist → orphaned storage costs, stale assets. Mitigation: delete mutation returns assetId, thumbnailKey, previewKey; triggers full_cleanup workflow which deletes Mux asset via API and both UploadThing keys. Workflow runs asynchronously but is guaranteed to execute (QStash durability).",
          "Webhook handler receives duplicate or out-of-order events → double processing, state corruption. Mitigation: webhook handler is idempotent — checks existing muxStatus and playbackId before updating; uses Mux asset ID as natural deduplication key.",
          "Creator accesses studio without session → unauthorized data exposure. Mitigation: all studio procedures use protectedProcedure (Clerk session verified); client-side route guards redirect to sign-in; server-side checks throw TRPCError(UNAUTHORIZED) if session missing.",
        ],
      },
      {
        id: "async-pipeline",
        heading: "Async AI Pipeline",
        kind: "prose",
        paragraphs: [
          "Three AI generation flows share the same workflow pattern: client calls protected tRPC mutation → returns workflowRunId immediately → Upstash Workflow executes asynchronously → client polls or uses webhook for completion. Thumbnail generation calls Cloudflare AI (Flux-1-Schnell) with the creator's prompt, validates the returned base64 image meets minimum byte threshold (rejects empty/generated-SVG fallbacks), uploads to UploadThing, updates video record, then triggers cleanup of the previous thumbnail key. Title generation fetches the Mux-generated transcript, prompts Gemini to produce a concise title, updates the video row. Description generation follows the same pattern with a longer prompt. Each workflow step is wrapped in context.run() for observability and retry isolation.",
        ],
      },
      {
        id: "data-model",
        heading: "Data Model & Constraints",
        kind: "bullets",
        bullets: [
          "users: clerkId unique (FK to Clerk), name, bannerUrl/Key, imageUrl, timestamps",
          "categories: name unique, description, timestamps",
          "videos: title unique, muxStatus (waiting/ready/processing/error), muxUploadId/AssetId/PlaybackId/TrackId unique, thumbnailUrl/Key, previewUrl/Key, duration, visibility enum (public/private), userId FK cascade, categoryId FK cascade, timestamps",
          "comments: parentId self-ref FK cascade (threaded replies), videoId FK cascade, userId FK cascade, value, timestamps",
          "comment_reactions: composite PK (userId, commentId), type enum (like/dislike), timestamps",
          "video_views: composite PK (userId, videoId), timestamps",
          "video_reactions: composite PK (userId, videoId), type enum (like/dislike), timestamps",
          "subscriptions: composite PK (viewerId, creatorId), both FK cascade to users, timestamps",
          "playlists: name, description, userId FK cascade, timestamps",
          "playlist_videos: composite PK (playlistId, videoId), both FK cascade, timestamps",
        ],
      },
      {
        id: "query-patterns",
        heading: "Query Patterns & Pagination",
        kind: "prose",
        paragraphs: [
          "All list queries use cursor-based pagination with composite cursors (id + updatedAt or id + viewCount) for stable ordering under concurrent writes. Trending feed orders by viewCount subquery descending; subscribed feed joins viewer_subscriptions CTE to filter to creators the viewer follows; category and user filters are optional where clauses. Studio getMany uses updatedAt+id cursor for creator's own videos ordered by recent edits. Each query returns items + nextCursor; hasMore determined by fetching limit+1 and slicing.",
        ],
      },
    ],
    nextSlug: "ai-powered-job-board",
  },
  {
    slug: "ai-powered-job-board",
    caseStudyNumber: "02",
    title: "AI-Powered Job Board",
    summary:
      "A multi-tenant hiring platform where resume parsing, AI summarization, and applicant ranking run as durable background pipelines instead of blocking request handlers.",
    subtitle:
      "Durable Inngest pipelines turn uploaded resumes into AI summaries and per-application 1-5 rankings, with tool-only model writes and ID-filtered model output; Clerk identity is mirrored into Postgres through Svix-verified webhooks.",
    verifiedStack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Clerk",
      "PostgreSQL (Neon)",
      "Drizzle ORM",
      "Inngest",
      "Inngest Agent Kit",
      "Groq API",
      "Resend",
      "UploadThing",
      "Zod",
      "Tailwind CSS",
    ],
    liveDemo: {
      url: null,
      state: "pending",
    },
    repo: {
      url: "https://github.com/ahmadmh404/ai-powered-job-board",
      state: "available",
    },
    systemFlowNodes: [
      {
        id: "clerk-webhook-sync",
        label: "Clerk identity sync",
        layer: "queue",
        detail:
          "Svix-verified Inngest functions mirror Clerk users, organizations, and memberships into PostgreSQL, creating default notification settings in the same durable step sequence.",
      },
      {
        id: "upload-resume",
        label: "Candidate uploads a resume",
        layer: "client",
        detail:
          "The signed-in job seeker uploads a PDF or text resume through UploadThing from the client UI.",
      },
      {
        id: "process-resume-upload",
        label: "Upload completes, event emitted",
        layer: "api",
        detail:
          "UploadThing's onComplete handler persists the resume file URL and emits the App/resume.uploaded Inngest event (services/uploadthing/router.ts).",
      },
      {
        id: "extract-resume-text",
        label: "Resume text extracted in a durable step",
        layer: "queue",
        detail:
          "An Inngest step downloads the stored file and extracts bounded text with unpdf: the URL host is allow-listed to UploadThing domains, with 10 MB, 15-second, and 15,000-character limits applied before any model sees the document.",
      },
      {
        id: "summarize-resume",
        label: "AI summarizes the resume",
        layer: "ai",
        detail:
          "step.ai.infer calls Groq's openai/gpt-oss-20b (LOW_REASONING) under prompt rules for MDX-safe output; the summary is sanitized with sanitizeAiMdx and stored on the resume row for reuse by every later application.",
      },
      {
        id: "submit-application",
        label: "Candidate applies to a published listing",
        layer: "client",
        detail:
          "A Zod-validated server action verifies the listing is published, the candidate has a resume, and no application exists yet, then inserts the application and emits App/job-listing-application.created.",
      },
      {
        id: "rank-applicant",
        label: "Applicant ranked against the listing",
        layer: "ai",
        detail:
          "A background agent compares the cover letter, the stored resume summary, and the listing on openai/gpt-oss-120b (HIGH_REASONING), and persists a 1-5 rating only through a Zod-validated save-applicant-ranking tool call.",
      },
      {
        id: "daily-digest-email",
        label: "Daily digest emails",
        layer: "queue",
        detail:
          "Cron functions (07:00 America/Chicago, throttled per recipient) fan out per-user events; Resend sends a job digest filtered by each seeker's AI prompt and an employer digest filtered by minimum rating.",
      },
    ],
    keyTradeOffs: [
      {
        decision:
          "Tier Groq models by task (gpt-oss-20b to summarize, gpt-oss-120b to rank and match) behind one OpenAI-compatible endpoint, instead of one model/SDK for every AI call.",
        reasoning:
          "Summarization is extraction and formatting; ranking is judgment against requirements. Routing both through the largest model wastes latency and quota on the easy task, and routing both through the small one underpowers the judgment task. Centralizing GROQ_BASE_URL and AI_MODELS in a single constants file (features/job-listing-applications/data/constants.ts) is also what turned the earlier Gemini-to-Groq migration into a config change rather than a rewrite of every agent.",
        failureModePrevented:
          "Overpaying in latency and tokens for formatting work, and vendor lock-in: swapping providers touches constants and the model factory call, not the agent prompts, tools, or step structure.",
      },
      {
        decision:
          "Let agents write only through tools: the ranking agent persists its score exclusively via the save-applicant-ranking Agent Kit tool with Zod-validated parameters (integer rating, 1-5), and is instructed to call the tool and stop.",
        reasoning:
          "Free-text model output would need brittle parsing and could smuggle hallucinated IDs or out-of-range scores into the database. A tool call makes the write an explicit, schema-checked API surface, and the handler — not the model — owns the actual Drizzle update.",
        failureModePrevented:
          "Corrupt or fabricated application rows from unparsed model text: invalid ratings fail tool-parameter validation before any write, and the agent stops after one decision instead of open-ended generation.",
      },
      {
        decision:
          "Compute the resume AI summary once at upload time and reuse it for every application, instead of re-parsing and re-summarizing the PDF per application.",
        reasoning:
          "The summary is a property of the resume, not of any single listing. Computing it once on App/resume.uploaded means the ranking step only needs the cover letter, the stored summary, and the listing — three already-structured inputs fetched as parallel memoized steps.",
        failureModePrevented:
          "Repeated PDF downloads, token spend, and inconsistent summaries of the same resume across applications, plus ranking latency disappearing behind a missing or slow re-parse at apply time.",
      },
      {
        decision:
          "Verify every Clerk webhook with Svix as the first Inngest step and raise NonRetriableError on failure, instead of trusting the payload or letting invalid events retry.",
        reasoning:
          "Identity rows feed authorization-adjacent queries (organization ownership of listings and applications), so an unverified payload must never reach the insert/update steps. Each mutation is its own memoized step, so a crash after inserting a user resumes at notification-settings creation instead of redoing the insert.",
        failureModePrevented:
          "Forged identity payloads writing rows, retry storms on permanently invalid signatures, and partially synced accounts (user present, settings missing) after a mid-handler crash.",
      },
    ],
    snippet: {
      filename: "services/inngest/functions/resumes.ts",
      language: "typescript",
      code: '// Excerpted from services/inngest/functions/resumes.ts — see repo for the full file.\nconst resume = await step.run("download-resume-data", async () => {\n  try {\n    return await fetchUploadThingFile(userResume.resumeFileUrl);\n  } catch (error) {\n    throw new NonRetriableError(\n      error instanceof Error ? error.message : "File couldn\'t be processed.",\n    );\n  }\n});\n\nconst result = await step.ai.infer("create-ai-summary", {\n  model: step.ai.models.openai({\n    baseUrl: GROQ_BASE_URL,\n    model: AI_MODELS.LOW_REASONING, // openai/gpt-oss-20b via Groq\n    apiKey: env.GROQ_API_KEY,\n  }),\n  body: {\n    messages: [\n      {\n        role: "system",\n        content: [\n          "You are an expert technical recruiter. Summarize the provided",\n          "resume clearly in GitHub-Flavored Markdown...",\n          "Formatting rules for MDX compatibility:",\n          "- Inside Markdown tables, always use self-closing <br /> tags...",\n          "- Avoid raw curly braces ({ or }) and unescaped angle brackets.",\n        ].join("\\n"),\n      },\n      {\n        role: "user",\n        content: `Please summarize this resume:\\n\\n${resume.text}`,\n      },\n    ],\n  },\n});\n\nawait step.run("save-ai-summary", async () => {\n  await updateUserResume(userId, { aiSummary: sanitizeAiMdx(aiSummary) });\n});',
    },
    sections: [
      {
        id: "problem",
        heading: "The problem",
        kind: "prose",
        paragraphs: [
          "Employers hiring through a job board receive applications as unstructured artifacts: a PDF resume and, optionally, a cover letter. Screening each one means opening the document, extracting skills and experience by eye, and comparing them against the listing's requirements — work that scales linearly with applicant volume and produces inconsistent judgments from reviewer to reviewer.",
          "This system separates that work into a pipeline instead of a page load. A candidate's resume is parsed and summarized once, at upload time; when they apply, a background agent ranks the application against that specific listing; and both sides receive a throttled daily digest rather than real-time interruption. The engineering problem is doing this without letting slow model calls, malformed files, or unverified webhooks corrupt application state.",
        ],
      },
      {
        id: "architecture-decisions",
        heading: "Architecture decisions",
        kind: "bullets",
        bullets: [
          "Identity is mirrored, not queried live: Clerk remains the auth provider, and Svix-verified Inngest functions replicate users, organizations, and memberships into PostgreSQL (creating default notification settings in the same step sequence), so every product query stays inside one database.",
          "Listings and applications are explicit state machines enforced by Postgres enums: listings move through draft, published, and delisted; applications move through applied, interested, interviewed, hired, and denied. The applications table uses a composite (jobListingId, userId) primary key, so a candidate cannot apply twice to the same listing at the database level, not just in UI code.",
          "Document handling is bounded before inference: fetchUploadThingFile allow-lists UploadThing hosts, requires HTTPS and a /f/ path shape, streams the download with a 10 MB ceiling and 15-second timeout, extracts text with unpdf, and truncates to 15,000 characters. The model never receives an arbitrary URL or an unbounded document.",
          "Models are tiered by task through one OpenAI-compatible endpoint: Groq hosts openai/gpt-oss-20b for resume summarization (LOW_REASONING) and openai/gpt-oss-120b for applicant ranking and job matching (HIGH_REASONING), with the base URL and model IDs centralized in features/job-listing-applications/data/constants.ts.",
          "Model output never writes directly: the ranking agent can persist a rating only by calling the save-applicant-ranking Agent Kit tool, whose parameters are Zod-validated (integer rating, 1-5). The job-matching agent returns comma-separated listing IDs that are filtered against the set of real IDs before use, with a NO_JOBS sentinel for no match.",
          'Reads are cached with granular Next.js cache tags — global, per-organization, per-listing, and per-record id (lib/data-cache.ts) — applied through "use cache" scopes in server actions, so editing one listing does not invalidate the whole board.',
        ],
      },
      {
        id: "failure-modes",
        heading: "Failure modes",
        kind: "bullets",
        bullets: [
          "Corrupt, oversized, or unreadable resume file: the download step throws Inngest NonRetriableError instead of a generic error, so a permanently bad file fails once instead of consuming retries. Transient failures still retry at the step level because each step is memoized independently.",
          "Model output breaks the renderer: resume summaries render as MDX, so the prompt forbids raw HTML and unescaped braces, and sanitizeAiMdx (lib/utils.ts) normalizes br tags and escapes stray braces and angle brackets before the summary is saved.",
          "Ranking runs with no cover letter or no resume summary: the ranking function returns early and leaves rating null rather than inventing a score. Downstream, the employer digest treats a null rating as 0 when applying the organization's minimum-rating filter.",
          "Forged or invalid Clerk webhook: every sync function verifies the Svix signature as its first step and raises NonRetriableError on failure, so unauthenticated payloads are dropped without retries or partially written identity rows.",
          "Hallucinated job IDs from the matching model: returned IDs are split, trimmed, and filtered against the actual listing ID set, and a NO_JOBS response produces no email instead of a digest linking to jobs that do not exist.",
          "Duplicate application racing the pre-check: the server action checks for an existing application first, but the composite primary key is the real guard — the second insert fails at the database even if both requests pass the check simultaneously.",
        ],
      },
      {
        id: "limitations-and-next-steps",
        heading: "Limitations and next steps",
        kind: "bullets",
        bullets: [
          "Ranking quality is unevaluated: the 1-5 rating is a single model judgment with no labeled evaluation set behind it, so it is presented to employers as a triage signal alongside the resume and cover letter, not as a verdict.",
          "Resume text is truncated to 15,000 characters before summarization, so very long resumes lose their tail; the ranking step also skips silently when there is no cover letter.",
          "The daily digest still sends from Resend's onboarding placeholder sender, and no public live-demo URL is published yet (liveDemo: pending above) — the repository is the inspectable artifact for now.",
          "A leftover @google/genai dependency remains in package.json from the earlier Gemini-based implementation; all code paths run through Groq via the OpenAI-compatible API today, and removing the dead dependency is still on the cleanup list.",
        ],
      },
    ],
    nextSlug: null,
  },
];
