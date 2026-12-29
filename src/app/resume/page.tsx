import type { Metadata } from "next";

import { ResumeViewerScreen } from "@/components/04-resume-viewer/resume-viewer-screen";
import {
  defaultProfilePositioning,
  profile,
  profileVariantOptions,
  resumeAssets,
} from "@/data";

const defaultResume = resumeAssets[defaultProfilePositioning];

export const metadata: Metadata = {
  title: "Resume | Ahmad Hossamo",
  description: `${profile.fullName}: ${profile.headline}. Download or view the PDF resume (${defaultResume.fileName}, updated ${defaultResume.lastUpdated}).`,
};

export default function ResumePage() {
  return (
    <ResumeViewerScreen
      resumes={resumeAssets}
      positioningOptions={profileVariantOptions}
      defaultPositioning={defaultProfilePositioning}
    />
  );
}
