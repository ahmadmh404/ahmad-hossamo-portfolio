import type { RawResumeAsset } from "./schema";

/**
 * Resume asset - single entry.
 * When the PDF file is present at build time, both lastUpdated and pageCount
 * are required and non-null. When absent, both must be null (per AC-7).
 */

export const rawResumeAsset: RawResumeAsset = {
  fileName: "ahmad-hossamo-resume.pdf",
  pdfUrl: "/resume.pdf",
  lastUpdated: "2026-11-01",
  email: "ahmadhossamo789@gmail.com",
  github: {
    url: "https://github.com/ahmadhossamo",
    state: "available",
  },
  linkedin: {
    url: "https://www.linkedin.com/in/ahmad-mustafa-houssamo",
    state: "available",
  },
  pageCount: 2,
};
