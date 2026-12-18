import type { Metadata } from "next";

import { ResumeViewerScreen } from "@/components/04-resume-viewer/resume-viewer-screen";
import { resumeAsset, resumeFileExists } from "@/data";

export const metadata: Metadata = {
  title: "Resume | Ahmad Hossamo",
  description: "Downloadable resume of Ahmad Hossamo.",
};

export default function ResumePage() {
  return (
    <ResumeViewerScreen resume={resumeAsset} fileExists={resumeFileExists} />
  );
}
