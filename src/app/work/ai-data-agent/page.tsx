import type { Metadata } from "next";

import {
  CaseStudyView,
  caseStudyMetadata,
} from "@/components/work/case-study-view";

export const metadata: Metadata = caseStudyMetadata("ai-data-agent");

export default function AiDataAgentCaseStudyPage() {
  return <CaseStudyView slug="ai-data-agent" />;
}
