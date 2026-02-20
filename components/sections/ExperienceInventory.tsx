"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  skills,
  education,
  certifications,
} from "@/data/experience";
import type { ExperienceDTO } from "@/lib/db/queries";
import { useSceneStore } from "@/store/useSceneStore";

export function ExperienceInventory({
  items,
}: {
  items: ExperienceDTO[];
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const setDialogue = useSceneStore((s) => s.setDialogue);
  const setScrollProgress = useSceneStore((s) => s.setScrollProgress);
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const milestones = [
    ...items.map((t) => ({
      id: `${t.company}-${t.id}`,
      title: t.company,
      subtitle: `${t.role} • ${t.period}`,
      details: t.bullets,
      badge: "Quest",
    })),
    {
      id: "education",
      title: "COMSATS CS",
      subtitle: `${education.degree} • ${education.period}`,
      details: education.highlights,
      badge: "Education",
    },
    {
      id: "skills",
      title: "Skill Arsenal",
      subtitle: "MERN • Next.js • Generative AI",
      details: skills.map((s) => `${s.category}: ${s.skills.join(", ")}`),
      badge: "Skills",
    },
    {
      id: "certs",
      title: "Certifications",
      subtitle: "NAVTTC • Meta • Code Damn",
      details: certifications,
      badge: "Scrolls",
    },
  ];

  // Whole-page scroll syncs the main 3D character walking down on the left
  useEffect(() => {
    const onScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;

      setScrollProgress(progress, true);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
      scrollTimeoutRef.current = setTimeout(() => {
        setScrollProgress(progress, false);
      }, 180);

      const nextIdx = Math.min(
        milestones.length - 1,
        Math.max(0, Math.round(progress * (milestones.length - 1)))
      );
      setActiveIdx((prev) => {
        if (prev !== nextIdx) {
          setDialogue(
            `${milestones[nextIdx].title} — ${milestones[nextIdx].subtitle}`
          );
        }
        return nextIdx;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
      setScrollProgress(0, false);
    };
  }, [milestones.length, setDialogue, setScrollProgress]);

  return (
    /* Placed directly on the cavern land — NO separate boxed card */
    <div className="relative py-4 pl-2 pr-2 space-y-12">
      {/* Subtle land trail header */}
      <div className="flex items-center justify-between border-b border-amber-500/30 pb-2">
        <span
          className="text-xs font-bold uppercase text-amber-400 tracking-wider"
          style={{ fontFamily: "var(--font-pixel), monospace" }}
        >
          Journey on the Land • Scroll to Walk
        </span>
        <span className="text-[11px] text-amber-200/80">
          Milestone {activeIdx + 1} / {milestones.length}
        </span>
      </div>

      {/* Alternating Cards Connected by Curved Dotted Strings */}
      <div className="relative space-y-2">
        {milestones.map((m, idx) => {
          const isLeft = idx % 2 === 0;
          const isActive = idx === activeIdx;

          return (
            <div key={m.id}>
              <div
                className={`relative flex items-start ${
                  isLeft ? "justify-start" : "justify-end"
                }`}
              >
                <div
                  onClick={() => {
                    setActiveIdx(idx);
                    setDialogue(`${m.title} — ${m.subtitle}`);
                  }}
                  className={`w-full sm:w-[82%] p-4 border-l-4 transition-all cursor-pointer ${
                    isActive
                      ? "border-amber-400 bg-black/55 shadow-[0_0_24px_rgba(251,191,36,0.2)]"
                      : "border-zinc-700 bg-black/30 opacity-80 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-3.5 h-3.5 rounded-full border shrink-0 ${
                        isActive
                          ? "bg-amber-400 border-white shadow-[0_0_10px_#fbbf24]"
                          : "bg-amber-500/50 border-amber-200"
                      }`}
                    />
                    <div>
                      <span
                        className="text-[10px] uppercase text-amber-400"
                        style={{ fontFamily: "var(--font-pixel), monospace" }}
                      >
                        {m.badge}
                      </span>
                      <h3 className="text-sm md:text-base font-bold text-amber-100">
                        {m.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-xs text-amber-300/90 mt-1">{m.subtitle}</p>
                  <ul className="mt-2 space-y-1 text-xs text-zinc-200 list-disc list-inside">
                    {m.details.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Curved dotted string connecting between cards */}
              {idx < milestones.length - 1 && (
                <div className="block w-full h-14 md:h-16 pointer-events-none">
                  <svg
                    viewBox="0 0 100 32"
                    className="w-full h-full"
                    preserveAspectRatio="none"
                  >
                    <path
                      d={
                        isLeft
                          ? "M 28 0 C 28 18, 72 14, 72 32"
                          : "M 72 0 C 72 18, 28 14, 28 32"
                      }
                      fill="none"
                      stroke="#fbbf24"
                      strokeOpacity="0.7"
                      strokeWidth="1.3"
                      strokeDasharray="2.5 2.5"
                    />
                  </svg>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
