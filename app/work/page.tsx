import type { Metadata } from "next";
import { Suspense } from "react";
import { RightPanelShell } from "@/components/ui/RightPanelShell";
import { TreasureProjects } from "@/components/sections/TreasureProjects";
import { getProjects } from "@/lib/db/queries";

export const metadata: Metadata = {
  title: "Work & Software Projects",
  description:
    "Explore full-stack MERN, Next.js, SaaS, Electron.js, and AI automation software projects built by Measum Shah & Digizone Solutions.",
  keywords: [
    "software developer projects",
    "software agency portfolio",
    "business automation projects",
    "MERN stack",
    "Next.js",
  ],
  alternates: { canonical: "https://measumdevs.site/work" },
};

async function WorkContent() {
  const items = await getProjects();
  return <TreasureProjects items={items} />;
}

export default function WorkPage() {
  return (
    <RightPanelShell
      title="Work & Treasures"
      subtitle="Click any treasure chest to inspect the project details."
      frameless
    >
      <Suspense
        fallback={
          <p className="text-xs text-zinc-400 animate-pulse">
            Unlocking treasure chests...
          </p>
        }
      >
        <WorkContent />
      </Suspense>
    </RightPanelShell>
  );
}
