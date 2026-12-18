import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CaseStudyScreen } from "@/components/02-project-case-study/02-project-case-study-screen";
import { caseStudies, caseStudyBySlug, profile } from "@/data";
import type { CaseStudyScreenData } from "@/types";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return caseStudies.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = caseStudyBySlug(slug);

  if (!entry) {
    return {
      title: "Ahmad Hossamo",
      description: "Engineering portfolio of Ahmad Hossamo",
    };
  }

  return {
    title: `${entry.title} | Ahmad Hossamo`,
    description: entry.summary,
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const entry = caseStudyBySlug(slug);

  if (!entry) {
    notFound();
  }

  const data: CaseStudyScreenData = {
    caseStudy: entry,
    profile: {
      handle: profile.handle,
      email: profile.email,
    },
  };

  return <CaseStudyScreen data={data} />;
}