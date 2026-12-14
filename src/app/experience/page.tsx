import type { Metadata } from "next";

import { ExperienceTimelineScreen } from "@/components/03-experience-timeline/experience-timeline-screen";
import { education, experienceEntries, profile, timelineIntro } from "@/data";
import type { ExperienceTimelineData } from "@/types";

export const metadata: Metadata = {
  title: "Experience | Ahmad Hossamo",
  description: timelineIntro,
};

export default function ExperiencePage() {
  const data: ExperienceTimelineData = {
    profile,
    intro: timelineIntro,
    experience: experienceEntries,
    education,
  };

  return <ExperienceTimelineScreen data={data} />;
}
