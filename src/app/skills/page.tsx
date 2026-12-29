import type { Metadata } from "next";

import { SkillsScreen } from "@/components/06-skills/skills-screen";
import {
  defaultProfilePositioning,
  profile,
  skillsForPositioning,
} from "@/data";
import type { SkillsData } from "@/types";

export const metadata: Metadata = {
  title: "Skills | Ahmad Hossamo",
  description:
    "Technical skills of Ahmad Hossamo: Languages, Frameworks, Data, and DevOps & Tools.",
};

export default function SkillsPage() {
  const data: SkillsData = {
    groups: skillsForPositioning(defaultProfilePositioning),
    positioning: defaultProfilePositioning,
  };

  return <SkillsScreen data={data} profile={profile} />;
}
