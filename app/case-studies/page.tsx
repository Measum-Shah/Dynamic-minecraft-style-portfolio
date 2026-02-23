import type { Metadata } from "next";
import { Suspense } from "react";
import { RightPanelShell } from "@/components/ui/RightPanelShell";
import { CaseStudyMap } from "@/components/sections/CaseStudyMap";
import { getCaseStudies } from "@/lib/db/queries";

export const metadata: Metadata = {
  title: "Case Studies & Business Automation Results",
  description:
    "Engineering case studies in scaling SaaS platforms, real-time collaboration, Shopify funnel automation, and performance optimization by Measum Shah.",
  keywords: [
    "software agency case studies",
    "business automation results",
    "system architecture",
    "performance optimization",
  ],
  alternates: { canonical: "https://measumdevs.site/case-studies" },
};

async function CaseStudiesContent() {
  const items = await getCaseStudies();
  return <CaseStudyMap items={items} />;
}

export default function CaseStudiesPage() {
  return (
    <RightPanelShell
      title="Case Studies Map"
      subtitle="Click any location pin on the map to read the architecture breakdown."
      frameless
    >
      <Suspense
        fallback={
          <p className="text-xs text-zinc-400 animate-pulse">
            Unrolling cave map...
          </p>
        }
      >
        <CaseStudiesContent />
      </Suspense>
    </RightPanelShell>
  );
}
