import { EngineeringOverviewScreen } from "@/components/01-engineering-overview/01-engineering-overview-screen";
import {
  education,
  experienceEntries,
  profile,
  projectIndexCards,
} from "@/data";
import type { EngineeringOverviewData } from "@/types";

export default function Home() {
  const data: EngineeringOverviewData = {
    profile,
    projects: projectIndexCards,
    experience: experienceEntries,
    education,
  };

  return <EngineeringOverviewScreen data={data} />;
}
