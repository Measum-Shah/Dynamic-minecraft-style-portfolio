import type { Metadata } from "next";
import { Suspense } from "react";
import { RightPanelShell } from "@/components/ui/RightPanelShell";
import { ExperienceInventory } from "@/components/sections/ExperienceInventory";
import { getExperiences } from "@/lib/db/queries";

export const metadata: Metadata = {
  title: "Experience, Skills & Software Agency Background",
  description:
    "Full-Stack Developer & Generative AI Engineer experience: Co-Founder at Digizone Solutions, Ecomet Technologies, Ursoft, Webtech.dev, COMSATS CS, RAG & LangChain.js.",
  keywords: [
    "full-stack software developer",
    "automation expert",
    "Digizone Solutions",
    "Generative AI Engineer",
    "MERN stack developer",
  ],
  alternates: { canonical: "https://measumdevs.site/experience" },
};

async function ExperienceContent() {
  const items = await getExperiences();
  return <ExperienceInventory items={items} />;
}

export default function ExperiencePage() {
  return (
    <RightPanelShell
      title="Experience & Skills"
      subtitle="Full-Stack MERN, Next.js, Nuxt.js & Generative AI quest log."
      frameless
    >
      <Suspense
        fallback={
          <p className="text-xs text-zinc-400 animate-pulse">
            Unrolling journey map...
          </p>
        }
      >
        <ExperienceContent />
      </Suspense>
    </RightPanelShell>
  );
}
