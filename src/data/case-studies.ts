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
      url: "https://youtube-clone-chi-fawn.vercel.app/",
      state: "available",
    },
    repo: {
      url: "https://github.com/ahmadmh404/youtube-clone/tree/main",
      state: "available",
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
          "Publishing video means surrendering control to a platform or stitching upload, transcoding, storage, playback, auth, and AI tools that fail at the seams. MeawTube covers the playable, manageable core for a solo creator. Recommendation, streaming, payments, and moderation stay out.",
        ],
      },
      {
        id: "failure-modes",
        heading: "Failure Modes & Mitigations",
        kind: "bullets",
        bullets: [
          "Upload finishes but processing never completes: the creator sees a persistent processing state in the studio and can trigger a manual recheck against Mux.",
          "Generation or replacement stops halfway: the affected thumbnail or title stays missing or still points at the old file, the creator can run the job again, and the run identifier returned at start lets the client poll instead of guessing. Each named step reports separately, so the failing step is visible.",
          "Studio access without a session: studio controls never render for a signed out visitor, and the server rejects studio calls with an unauthorized error before any data is read.",
        ],
      },
      {
        id: "data-model",
        heading: "Data Model & Constraints",
        kind: "bullets",
        bullets: [
          "Creators and catalog: users linked to Clerk, plus the category list that videos belong to.",
          "Videos: title, mux upload, asset, playback and track identifiers, thumbnail and preview storage keys and URLs, duration, visibility, owner, category, timestamps.",
          "Engagement: comments with threaded replies, likes and dislikes on comments and videos, view records, and subscriptions between viewers and creators.",
          "Playlists: creator owned playlists and the membership records that link videos into them.",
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
      "Inngest",
      "Inngest Agent Kit",
      "Groq API",
      "PostgreSQL (Neon)",
      "Clerk",
      "React 19",
      "TypeScript",
      "Drizzle ORM",
      "Resend",
      "UploadThing",
      "Zod",
      "Tailwind CSS",
    ],
    liveDemo: {
      url: "https://ai-powered-job-board-ten.vercel.app/",
      state: "available",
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
          "Employers screen resumes and cover letters by eye, so review slows as applications grow and judgments drift between reviewers. This system parses and summarizes each resume once, ranks applications in the background, and sends throttled daily digests to both sides.",
        ],
      },
      {
        id: "failure-modes",
        heading: "Failure modes",
        kind: "bullets",
        bullets: [
          "Corrupt, oversized or unreadable resume file: the job fails once and stays failed, so the candidate uploads a fresh copy instead of watching a hopeless file retry forever. Temporary download problems still retry, because each step keeps its own progress and resumes instead of restarting.",
          "Ranking without a cover letter or without a summary: the function stops early and the rating stays empty rather than inventing a score. The employer digest reads an empty rating as zero for its minimum rating filter.",
          "Hallucinated job IDs from the matching model: returned identifiers are checked against the real listing identifiers before use, and an empty match sends no email instead of a digest linking to jobs that do not exist.",
        ],
      },
      {
        id: "data-model",
        heading: "Data Model & Constraints",
        kind: "bullets",
        bullets: [
          "Identity: users, organizations and memberships mirrored from Clerk, each with default notification settings.",
          "Listings: owned by an organization, moving through draft, published and delisted states.",
          "Applications: moving through applied, interested, interviewed, hired and denied states, one row per listing and candidate pair, with a rating that stays empty until ranking runs.",
          "Resumes: the uploaded file location plus one stored AI summary that every later application reuses.",
        ],
      },
    ],
    nextSlug: null,
  },
];
