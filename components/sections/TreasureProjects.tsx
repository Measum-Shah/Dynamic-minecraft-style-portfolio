"use client";

import React, { useEffect, useRef, useState } from "react";
import { ExternalLink, Code2, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import type { ProjectDTO } from "@/lib/db/queries";
import { useSceneStore } from "@/store/useSceneStore";
import { playChestOpen } from "@/lib/sound";

const RARITY_COLORS: Record<string, { main: string; light: string; glow: string }> = {
  diamond: {
    main: "#22d3ee",
    light: "#a5f3fc",
    glow: "drop-shadow(0 0 18px rgba(34,211,238,0.45))",
  },
  emerald: {
    main: "#10b981",
    light: "#a7f3d0",
    glow: "drop-shadow(0 0 18px rgba(16,185,129,0.45))",
  },
  netherite: {
    main: "#a855f7",
    light: "#e9d5ff",
    glow: "drop-shadow(0 0 18px rgba(168,85,247,0.45))",
  },
  gold: {
    main: "#fbbf24",
    light: "#fef08a",
    glow: "drop-shadow(0 0 18px rgba(251,191,36,0.45))",
  },
};

function LandCandle({ tall = false }: { tall?: boolean }) {
  return (
    <svg
      viewBox="0 0 16 26"
      className={tall ? "w-5 h-8" : "w-4 h-7"}
      shapeRendering="crispEdges"
    >
      <circle cx="8" cy="7" r="7" fill="#ff9e2c" opacity="0.25" />
      <rect x="6" y={tall ? 11 : 14} width="4" height={tall ? 13 : 10} fill="#f5e6c8" />
      <rect x="9" y={tall ? 13 : 15} width="1" height="6" fill="#d6c29f" />
      <rect x="7" y={tall ? 9 : 12} width="1" height="2" fill="#18181b" />
      <rect x="6" y={tall ? 5 : 8} width="4" height="4" fill="#fbbf24" className="animate-pulse" />
      <rect x="7" y={tall ? 3 : 6} width="2" height="3" fill="#fef08a" className="animate-pulse" />
    </svg>
  );
}

function TreasureChestOnRock({
  rarity,
  isSelected,
}: {
  rarity: string;
  isSelected: boolean;
}) {
  const colors = RARITY_COLORS[rarity] || RARITY_COLORS.gold;

  return (
    <svg
      viewBox="0 0 64 56"
      className="w-28 h-24 md:w-32 md:h-28 transition-transform duration-200 group-hover:scale-110"
      style={{ filter: colors.glow }}
      shapeRendering="crispEdges"
    >
      {/* Stone pedestal box on the cavern land */}
      <rect x="6" y="42" width="52" height="10" fill="#3e3e4a" />
      <rect x="8" y="42" width="48" height="3" fill="#5a5a6b" />
      <rect x="10" y="42" width="8" height="2" fill="#3a6327" />
      <rect x="44" y="42" width="10" height="2" fill="#3a6327" />

      {/* Open Chest Lid */}
      <rect x="12" y="4" width="40" height="12" fill="#5c3618" />
      <rect x="14" y="6" width="36" height="4" fill="#8b5528" />
      <rect x="12" y="4" width="40" height="2" fill="#d97706" />
      <rect x="12" y="4" width="3" height="12" fill="#b45309" />
      <rect x="49" y="4" width="3" height="12" fill="#b45309" />

      {/* Overflowing Gold Coins & Rarity Gems */}
      <rect x="15" y="15" width="34" height="9" fill="#f59e0b" />
      <rect x="17" y="12" width="7" height="5" fill="#fde047" />
      <rect x="26" y="10" width="10" height="7" fill={colors.main} />
      <rect x="28" y="11" width="4" height="3" fill={colors.light} />
      <rect x="38" y="12" width="8" height="5" fill="#fde047" />
      <rect x="21" y="17" width="5" height="4" fill={colors.main} />
      <rect x="33" y="16" width="6" height="4" fill="#fef08a" />
      <rect x="8" y="8" width="3" height="3" fill={colors.light} opacity={isSelected ? 1 : 0.7} />
      <rect x="53" y="9" width="3" height="3" fill="#fde047" opacity={isSelected ? 1 : 0.7} />

      {/* Chest Base */}
      <rect x="12" y="23" width="40" height="20" fill="#5a3417" />
      <rect x="15" y="25" width="34" height="16" fill="#71431f" />
      <rect x="15" y="31" width="34" height="2" fill="#462710" />
      <rect x="15" y="37" width="34" height="2" fill="#462710" />

      {/* Gold Frame & Straps */}
      <rect x="12" y="22" width="40" height="3" fill="#fbbf24" />
      <rect x="12" y="23" width="3" height="20" fill="#d97706" />
      <rect x="49" y="23" width="3" height="20" fill="#d97706" />
      <rect x="12" y="40" width="40" height="3" fill="#b45309" />
      <rect x="20" y="23" width="2" height="17" fill="#f59e0b" />
      <rect x="42" y="23" width="2" height="17" fill="#f59e0b" />

      {/* Front Lock */}
      <rect x="28" y="20" width="8" height="9" fill="#fde047" />
      <rect x="30" y="23" width="4" height="4" fill={colors.main} />
    </svg>
  );
}

export function TreasureProjects({ items }: { items: ProjectDTO[] }) {
  const [selected, setSelected] = useState<ProjectDTO | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const setDialogue = useSceneStore((s) => s.setDialogue);
  const isMuted = useSceneStore((s) => s.isMuted);
  const audioUnlocked = useSceneStore((s) => s.audioUnlocked);
  const setScrollProgress = useSceneStore((s) => s.setScrollProgress);
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Whole-page scroll syncs the main 3D character walking down beside the treasures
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

      if (items.length > 0) {
        const nextIdx = Math.min(
          items.length - 1,
          Math.max(0, Math.round(progress * (items.length - 1)))
        );
        setActiveIdx(nextIdx);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
      setScrollProgress(0, false);
    };
  }, [items.length, setScrollProgress]);

  const openChest = (project: ProjectDTO, idx: number) => {
    setActiveIdx(idx);
    setActiveImageIdx(0);
    setSelected(project);
    setDialogue(
      `Opened "${project.title}"! Built with ${project.techStack.slice(0, 3).join(", ")}.`
    );
    if (!isMuted && audioUnlocked) {
      playChestOpen();
    }
  };

  return (
    <>
      {/* Placed Directly on the Cavern Land — Winding Trail of Treasures & Candles */}
      <div className="relative py-2 pl-2 pr-2 space-y-10">
        <div className="relative flex flex-col items-center text-center border-b border-amber-500/30 pb-3 md:pr-40">
          <h2
            className="text-xl md:text-2xl font-bold uppercase text-amber-400 tracking-wider"
            style={{ fontFamily: "var(--font-pixel), monospace" }}
          >
            The Projects
          </h2>
          <p
            className="text-[11px] uppercase tracking-widest text-amber-200/80 mt-0.5"
            style={{ fontFamily: "var(--font-pixel), monospace" }}
          >
            Treasure Trail • {items.length} Chests
          </p>
        </div>

        <div className="relative space-y-2">
          {items.map((proj, idx) => {
            const isLeft = idx % 2 === 0;
            const isSelected = selected?.id === proj.id || idx === activeIdx;

            return (
              <div key={proj.id}>
                <div
                  className={`relative flex items-end gap-4 ${
                    isLeft ? "justify-start" : "justify-end"
                  }`}
                >
                  {!isLeft && <LandCandle tall={idx % 3 === 0} />}

                  <button
                    type="button"
                    onClick={() => openChest(proj, idx)}
                    className="group flex flex-col items-center cursor-pointer"
                  >
                    {/* Wooden Nameplate */}
                    <div
                      className={`px-3 py-1.5 mb-1.5 border-2 text-[11px] md:text-xs font-bold tracking-wide text-center shadow-lg transition-colors ${
                        isSelected
                          ? "bg-amber-400 text-black border-amber-200"
                          : "bg-[#3a2616]/95 border-[#9a6635] text-amber-100 group-hover:bg-amber-400 group-hover:text-black"
                      }`}
                      style={{ fontFamily: "var(--font-pixel), monospace" }}
                    >
                      {proj.title}
                    </div>

                    <TreasureChestOnRock
                      rarity={proj.chestRarity}
                      isSelected={isSelected}
                    />
                  </button>

                  {isLeft && <LandCandle tall={idx % 2 === 0} />}
                </div>

                {/* Wide Two-Lane Pixel Road connecting BETWEEN treasures */}
                {idx < items.length - 1 && (
                  <div className="block w-full h-16 md:h-24 pointer-events-none">
                    <svg
                      viewBox="0 0 100 44"
                      className="w-full h-full"
                      preserveAspectRatio="none"
                    >
                      {/* Dirt/cobble road surface */}
                      <path
                        d={
                          isLeft
                            ? "M 25 0 C 25 24, 75 20, 75 44"
                            : "M 75 0 C 75 24, 25 20, 25 44"
                        }
                        fill="none"
                        stroke="#2b1d11"
                        strokeOpacity="0.82"
                        strokeWidth="15"
                      />
                      {/* Left & Right road curb dashed rails */}
                      <path
                        d={
                          isLeft
                            ? "M 18 0 C 18 24, 68 20, 68 44"
                            : "M 68 0 C 68 24, 18 20, 18 44"
                        }
                        fill="none"
                        stroke="#fbbf24"
                        strokeOpacity="0.85"
                        strokeWidth="1.3"
                        strokeDasharray="3 2.5"
                      />
                      <path
                        d={
                          isLeft
                            ? "M 32 0 C 32 24, 82 20, 82 44"
                            : "M 82 0 C 82 24, 32 20, 32 44"
                        }
                        fill="none"
                        stroke="#fbbf24"
                        strokeOpacity="0.85"
                        strokeWidth="1.3"
                        strokeDasharray="3 2.5"
                      />
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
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
              className="w-full max-w-lg bg-[#0c0c12] border-2 border-amber-400 p-6 shadow-[0_0_50px_rgba(251,191,36,0.25)]"
            >
              <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-3">
                <div className="flex items-center gap-3">
                  <TreasureChestOnRock rarity={selected.chestRarity} isSelected />
                  <div>
                    <span
                      className="text-[10px] uppercase text-amber-400 tracking-wider"
                      style={{ fontFamily: "var(--font-pixel), monospace" }}
                    >
                      {selected.chestRarity} Treasure Unlocked
                    </span>
                    <h2 className="text-lg md:text-xl font-bold text-white">
                      {selected.title}
                    </h2>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="p-1.5 text-zinc-400 hover:text-white border border-zinc-700 hover:border-amber-400 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-sm text-zinc-300 leading-relaxed mt-4">
                {selected.description}
              </p>

              {/* Attached Project Pictures Gallery */}
              {selected.images && selected.images.length > 0 && (
                <div className="mt-4 space-y-2">
                  <div className="w-full h-52 bg-zinc-950 border-2 border-zinc-800 overflow-hidden flex items-center justify-center">
                    <img
                      src={selected.images[activeImageIdx] || selected.images[0]}
                      alt={`${selected.title} preview`}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  {selected.images.length > 1 && (
                    <div className="flex gap-2 overflow-x-auto pb-1">
                      {selected.images.map((img, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setActiveImageIdx(i)}
                          className={`w-14 h-10 border-2 overflow-hidden shrink-0 cursor-pointer ${
                            i === activeImageIdx
                              ? "border-amber-400"
                              : "border-zinc-700 opacity-70 hover:opacity-100"
                          }`}
                        >
                          <img
                            src={img}
                            alt={`Thumb ${i + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div className="mt-4">
                <h4
                  className="text-xs uppercase text-amber-400 mb-2"
                  style={{ fontFamily: "var(--font-pixel), monospace" }}
                >
                  Crafted With
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selected.techStack.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-1 bg-zinc-900 border border-zinc-700 text-amber-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 mt-6 pt-4 border-t border-zinc-800">
                {selected.liveUrl && (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold bg-amber-400 text-black hover:bg-amber-300"
                    style={{ fontFamily: "var(--font-pixel), monospace" }}
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Live Demo
                  </a>
                )}
                {selected.githubUrl && (
                  <a
                    href={selected.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold bg-zinc-900 text-zinc-100 border border-zinc-600 hover:border-amber-400"
                    style={{ fontFamily: "var(--font-pixel), monospace" }}
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    Source Code
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
