import type { RawResumeAssets } from "./schema";

/**
 * Resume assets - one entry per positioning (spec 0003).
 * Each entry follows the same present-state rule per AC-7 of child spec 0001:
 * both lastUpdated and pageCount are required non-null while the PDF file
 * exists under public/.
 *
 * Facts come from each PDF itself (embedded creation date, page count 2):
 *   Applied_AI_Engineer_Resume.pdf   2026-12-24  "AI-Enabled Software Engineer"
 *   Full_Stack_Engineer_Resume.pdf   2026-12-27  "Full-Stack Software Engineer"
 */
export const rawResumeAssets: RawResumeAssets = {
  ai: {
    fileName: "Applied_AI_Engineer_Resume.pdf",
    pdfUrl: "/Applied_AI_Engineer_Resume.pdf",
    lastUpdated: "2026-12-24",
    email: "ahmadhossamo789@gmail.com",
    github: {
      url: "https://github.com/ahmadmh404",
      state: "available",
    },
    linkedin: {
      url: "https://www.linkedin.com/in/ahmad-mustafa-houssamo",
      state: "available",
    },
    pageCount: 2,
  },
  "full-stack": {
    fileName: "Full_Stack_Engineer_Resume.pdf",
    pdfUrl: "/Full_Stack_Engineer_Resume.pdf",
    lastUpdated: "2026-12-27",
    email: "ahmadhossamo789@gmail.com",
    github: {
      url: "https://github.com/ahmadmh404",
      state: "available",
    },
    linkedin: {
      url: "https://www.linkedin.com/in/ahmad-mustafa-houssamo",
      state: "available",
    },
    pageCount: 2,
  },
};
