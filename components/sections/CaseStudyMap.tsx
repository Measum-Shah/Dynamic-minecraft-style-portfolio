"use client";

import React, { useEffect, useRef, useState } from "react";
import { MapPin, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import type { CaseStudyDTO } from "@/lib/db/queries";
import { useSceneStore } from "@/store/useSceneStore";

export function CaseStudyMap({ items }: { items: CaseStudyDTO[] }) {
  const [selected, setSelected] = useState<CaseStudyDTO | null>(null);
  const setDialogue = useSceneStore((s) => s.setDialogue);
  const setScrollProgress = useSceneStore((s) => s.setScrollProgress);
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Extend map vertically as more case studies are added
  const mapHeightPx = Math.max(540, items.length * 165);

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
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
      setScrollProgress(0, false);
    };
  }, [setScrollProgress]);

  const openStudy = (cs: CaseStudyDTO) => {
    setSelected(cs);
    setDialogue(`Inspecting "${cs.locationName}" — ${cs.title}.`);
  };

  // Compute evenly distributed vertical Y% so adding more case studies extends downwards cleanly
  const positionedItems = items.map((cs, idx) => {
    const yPct =
      items.length <= 1 ? 45 : 14 + (idx / (items.length - 1)) * 74;
    const xPct = cs.mapX || (idx % 2 === 0 ? 30 : 70);
    return { ...cs, xPct, yPct };
  });

  return (
    <>
      {/* Vertically Extending Parchment Treasure Map — Scrolls Whole Page */}
      <div
        style={{ height: `${mapHeightPx}px` }}
        className="relative w-full bg-[#d9be8c] border-4 border-[#6b4827] shadow-[0_0_45px_rgba(0,0,0,0.9)] overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(#5c3a1e 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-amber-900/10 via-transparent to-amber-950/30 pointer-events-none" />

        {/* Dotted paths connecting locations down the extended map */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          {positionedItems.length > 1 && (
            <polyline
              fill="none"
              stroke="#5c3a1e"
              strokeWidth="0.7"
              strokeDasharray="1.8 1.6"
              points={positionedItems.map((i) => `${i.xPct},${i.yPct}`).join(" ")}
            />
          )}
        </svg>

        <div
          className="absolute top-3 right-4 text-[11px] font-bold text-[#4a2e16] uppercase tracking-widest pointer-events-none"
          style={{ fontFamily: "var(--font-pixel), monospace" }}
        >
          N ↑ • Scroll Map ({items.length})
        </div>

        {/* Clickable Case Study Locations (Pin + Title Below Only) */}
        {positionedItems.map((cs) => (
          <button
            key={cs.id}
            type="button"
            onClick={() => openStudy(cs)}
            style={{ left: `${cs.xPct}%`, top: `${cs.yPct}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer z-10"
          >
            <div className="w-9 h-9 bg-[#3a2616] border-2 border-amber-400 flex items-center justify-center shadow-lg group-hover:scale-115 group-hover:bg-amber-400 transition-all">
              <MapPin className="w-5 h-5 text-amber-300 group-hover:text-black" />
            </div>

            <div
              className="mt-1.5 px-2.5 py-1 bg-[#2b1d11]/95 border border-[#8b5a2b] text-amber-100 text-[10px] md:text-[11px] font-bold whitespace-nowrap shadow-md group-hover:bg-amber-400 group-hover:text-black"
              style={{ fontFamily: "var(--font-pixel), monospace" }}
            >
              {cs.locationName}
              <span className="block text-[9px] font-normal opacity-85 max-w-[150px] truncate">
                {cs.title}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.92, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl max-h-[85vh] overflow-y-auto bg-[#0c0c12] border-2 border-amber-400 p-6 shadow-[0_0_50px_rgba(251,191,36,0.25)] space-y-4"
            >
              <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-3">
                <div>
                  <span
                    className="text-[10px] uppercase text-amber-400"
                    style={{ fontFamily: "var(--font-pixel), monospace" }}
                  >
                    Map Location: {selected.locationName}
                  </span>
                  <h2 className="text-lg md:text-xl font-bold text-white mt-0.5">
                    {selected.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="p-1.5 text-zinc-400 hover:text-white border border-zinc-700 hover:border-amber-400 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-sm text-zinc-300 leading-relaxed">
                {selected.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="bg-zinc-950 border border-zinc-800 p-3.5">
                  <h3 className="text-red-400 font-bold uppercase mb-1">
                    Challenge
                  </h3>
                  <p className="text-zinc-300 leading-relaxed">
                    {selected.challenge}
                  </p>
                </div>
                <div className="bg-zinc-950 border border-zinc-800 p-3.5">
                  <h3 className="text-emerald-400 font-bold uppercase mb-1">
                    Solution
                  </h3>
                  <p className="text-zinc-300 leading-relaxed">
                    {selected.solution}
                  </p>
                </div>
              </div>

              {selected.results.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold text-amber-400 uppercase mb-1.5">
                    Impact &amp; Results
                  </h3>
                  <ul className="space-y-1 text-xs text-zinc-300 list-disc list-inside">
                    {selected.results.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-zinc-800">
                {selected.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-[11px] px-2.5 py-1 bg-zinc-900 border border-zinc-700 text-amber-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
