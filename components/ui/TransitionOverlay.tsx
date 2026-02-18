"use client";

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { CaveId, useSceneStore } from "@/store/useSceneStore";

const CAVE_LOADER_LABELS: Record<CaveId, string> = {
  work: "Entering the Working Cave...",
  experience: "Entering the Experience Cave...",
  "case-studies": "Entering the Case Studies Cave...",
  contact: "Entering the Contact Cave...",
  home: "Entering the Home Cave...",
};

export function TransitionOverlay() {
  const transitionPhase = useSceneStore((s) => s.transitionPhase);
  const targetCave = useSceneStore((s) => s.targetCave);
  const isEntering = transitionPhase === "entering_cave";

  const label = targetCave
    ? CAVE_LOADER_LABELS[targetCave]
    : "Entering the Cave...";

  return (
    <AnimatePresence>
      {isEntering && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.38, ease: "easeInOut" }}
          className="fixed inset-0 z-50 bg-black/95 pointer-events-none flex flex-col items-center justify-center gap-4 px-4"
        >
          {/* Pixelated Torch Loader */}
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-amber-400 animate-bounce [animation-delay:0ms]" />
            <span className="w-3 h-3 bg-orange-400 animate-bounce [animation-delay:120ms]" />
            <span className="w-3 h-3 bg-yellow-300 animate-bounce [animation-delay:240ms]" />
          </div>

          <span
            className="text-amber-400 text-xs md:text-sm tracking-widest uppercase text-center"
            style={{ fontFamily: "var(--font-pixel), monospace" }}
          >
            {label}
          </span>

          {/* Pixel progress bar */}
          <div className="w-48 h-2.5 bg-zinc-900 border-2 border-amber-500/60 overflow-hidden">
            <motion.div
              initial={{ width: "10%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="h-full bg-amber-400"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
