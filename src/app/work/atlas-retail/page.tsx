import type { Metadata } from "next";

import {
  CaseStudyView,
  caseStudyMetadata,
} from "@/components/work/case-study-view";

export const metadata: Metadata = caseStudyMetadata("atlas-retail");

export default function AtlasRetailCaseStudyPage() {
  return <CaseStudyView slug="atlas-retail" />;
}
