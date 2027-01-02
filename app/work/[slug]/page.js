import { notFound } from "next/navigation";

import { getCaseStudy } from "@/src/lib/case-studies/getCaseStudy";
import CaseStudyPage from "@/src/components/sections/case-study/CaseStudyPage";

export default async function CaseStudyRoute({ params }) {
  const { slug } = await params;

  const caseStudy = await getCaseStudy(slug);

  if (!caseStudy) {
    notFound();
  }

  return <CaseStudyPage caseStudy={caseStudy} />;
}
