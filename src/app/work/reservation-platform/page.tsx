import type { Metadata } from "next";

import {
  CaseStudyView,
  caseStudyMetadata,
} from "@/components/work/case-study-view";

export const metadata: Metadata = caseStudyMetadata("reservation-platform");

export default function ReservationPlatformCaseStudyPage() {
  return <CaseStudyView slug="reservation-platform" />;
}
