import CaseStudyHero from "./components/CaseStudyHero";

export default function CaseStudyPage({ caseStudy }) {
  return (
    <div className="case-study-page">
      <CaseStudyHero caseStudy={caseStudy} />
    </div>
  );
}
