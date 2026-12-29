/**
 * types.ts: typed data contracts for the portfolio UI layer.
 * Place at types/index.ts unchanged. UI-only: no runtime imports, no logic.
 * Every screen's view_dto in screens-manifest.json maps 1:1 to a type here.
 */

/* ------------------------------------------------------------------ */
/* Shared                                                              */
/* ------------------------------------------------------------------ */

/** Screen render state. Static/SSG content means `empty` never applies. */
export type ScreenState = "default" | "loading" | "error";

/** Every screen component accepts exactly this shape. */
export interface ScreenProps<TData> {
  data: TData;
  state?: ScreenState;
}

/**
 * Artifact-First rule: a link is either real, or an explicit disabled state.
 * Invariant: `url` is non-null if and only if `state === "available"`.
 * Never render "#" or a broken href; render a disabled badge instead:
 *   pending -> "Link Pending", private -> "Private Repo".
 */
export interface ArtifactLink {
  url: string | null;
  state: "available" | "pending" | "private";
}

/** Reference to a validated case study (used by chips, nav, 404 list). */
export interface CaseStudyRef {
  slug: string;
  title: string;
}

/** Optional controlled props so presentational components never touch the clipboard. */
export interface CopyEmailProps {
  /** True shows the "Copied" confirmation (Copy -> Check icon). Default false. */
  copied?: boolean;
  /** Default no-op. Real clipboard logic is wired at integration (Stage 5). */
  onCopyEmail?: () => void;
}

/* ------------------------------------------------------------------ */
/* 01-engineering-overview                                             */
/* ------------------------------------------------------------------ */

export interface EngineerProfileHero {
  fullName: string;
  /** Monospace handle shown above the name, e.g. "ahmad.hossamo". */
  handle: string;
  headline: string;
  location: string;
  summaryProse: string;
  email: string;
  github: ArtifactLink;
  linkedin: ArtifactLink;
}

export interface ProjectIndexCard {
  slug: string;
  title: string;
  oneLineArchitectureHook: string;
  verifiedStack: string[];
  liveDemo: ArtifactLink;
  repo: ArtifactLink;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  /** Free text, e.g. "2023 - Present". */
  period: string;
  /** Small mono tag shown on the timeline, e.g. "Independent". */
  kindLabel: string;
  /** One or two sentences, used in the compact overview list. */
  summary: string;
  architecturalHighlights: string[];
  /** Case studies this role shipped; each must be a real, validated slug. */
  verifiedArtifacts: CaseStudyRef[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  /** Optional extra line, e.g. "Software Systems, Networking & Computer Engineering". */
  detail?: string;
  graduationYear: string;
}

export interface EngineeringOverviewData {
  profile: EngineerProfileHero;
  projects: ProjectIndexCard[];
  experience: ExperienceEntry[];
  education: EducationEntry;
}

/* ------------------------------------------------------------------ */
/* 02-project-case-study                                               */
/* ------------------------------------------------------------------ */

export type FlowLayer = "client" | "api" | "queue" | "ai" | "db";

export interface SystemFlowNode {
  id: string;
  label: string;
  layer: FlowLayer;
  /** Data contract and failure handling shown when the node is selected. */
  detail: string;
}

export interface TradeOff {
  decision: string;
  reasoning: string;
  failureModePrevented: string;
}

export interface ImplementationSnippet {
  filename: string;
  language: string;
  code: string;
}

/** Replaces the old MDX payload so the UI layer needs no MDX library. */
export type ProseSection =
  | { id: string; heading: string; kind: "prose"; paragraphs: string[] }
  | { id: string; heading: string; kind: "bullets"; bullets: string[] };

export interface CaseStudyDetail {
  slug: string;
  /** Display number, e.g. "01". */
  caseStudyNumber: string;
  title: string;
  /** Short rail description. */
  summary: string;
  /** Long subtitle under the H1. */
  subtitle: string;
  verifiedStack: string[];
  liveDemo: ArtifactLink;
  repo: ArtifactLink;
  systemFlowNodes: SystemFlowNode[];
  keyTradeOffs: TradeOff[];
  snippet: ImplementationSnippet;
  /** Problem & Context, Architecture Decisions, Failure Modes & Mitigations. */
  sections: ProseSection[];
  nextCaseStudy: { slug: string; title: string; hook: string } | null;
}

export type InspectionTab = "diagram" | "tradeoffs" | "code";

/** Optional controlled node selection. Tabs use the Shadcn primitive's own state. */
export interface FlowViewerProps {
  selectedNodeId?: string;
  onSelectFlowNode?: (nodeId: string) => void;
}

export interface CaseStudyScreenData {
  caseStudy: CaseStudyDetail;
  /** Mobile top bar handle plus the rail copy button email only. */
  profile: Pick<EngineerProfileHero, "handle" | "email">;
}

/* ------------------------------------------------------------------ */
/* 03-experience-timeline                                              */
/* ------------------------------------------------------------------ */

export interface ExperienceTimelineData {
  profile: EngineerProfileHero;
  /** Page intro under the H1. */
  intro: string;
  experience: ExperienceEntry[];
  education: EducationEntry;
}

/* ------------------------------------------------------------------ */
/* 04-resume-viewer                                                    */
/* ------------------------------------------------------------------ */

export interface ResumeAsset {
  fileName: string;
  pdfUrl: string;
  lastUpdated: string | null;
  email: string;
  github: ArtifactLink;
  linkedin: ArtifactLink;
  pageCount: number | null;
}

// Positioning ids shared by the resume map (spec 0003) and the Slice 2
// profile variants (feature 18). Mirrors resumePositioningSchema.
export type ResumePositioning = "ai" | "full-stack";

export interface ResumePositioningOption {
  id: ResumePositioning;
  label: string;
}

/** The switch option list shape; variants and resume share the same ids. */
export type ProfileVariantOption = ResumePositioningOption;

/**
 * One positioning's view of the whole portfolio (spec 0005). Built once from
 * the validated variant config; screens render it without branching on the
 * variant id.
 */
export interface PortfolioView {
  variant: ResumePositioning;
  profile: EngineerProfileHero;
  projects: ProjectIndexCard[];
  experience: ExperienceEntry[];
  skillGroups: SkillGroup[];
  resume: ResumeAsset;
}

export interface ResumeViewerData {
  resume: ResumeAsset;
}

/* ------------------------------------------------------------------ */
/* 06-skills                                                           */
/* ------------------------------------------------------------------ */

export interface SkillGroup {
  id: string;
  label: string;
  /** Positioning ids this group is shown for (spec 0004). */
  variants: ResumePositioning[];
  items: string[];
}

export interface SkillsData {
  groups: SkillGroup[];
  positioning: ResumePositioning;
}

/* ------------------------------------------------------------------ */
/* 05-not-found-fallback                                               */
/* ------------------------------------------------------------------ */

export interface MissingRouteNotice {
  statusCode: 404;
  message: string;
  availableCaseStudies: (CaseStudyRef & { path: string })[];
}

export interface NotFoundData {
  notice: MissingRouteNotice;
}
