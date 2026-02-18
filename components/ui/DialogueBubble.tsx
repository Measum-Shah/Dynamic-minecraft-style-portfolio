"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useSceneStore } from "@/store/useSceneStore";
import { playVoiceBlip } from "@/lib/sound";

const PORTFOLIO_ROUTES = new Set([
  "/",
  "/work",
  "/experience",
  "/case-studies",
  "/contact",
]);

export function DialogueBubble() {
  const pathname = usePathname();
  const dialogue = useSceneStore((s) => s.dialogue);
  const currentCave = useSceneStore((s) => s.currentCave);
  const isMuted = useSceneStore((s) => s.isMuted);
  const audioUnlocked = useSceneStore((s) => s.audioUnlocked);
  const unlockAudio = useSceneStore((s) => s.unlockAudio);

  const [displayed, setDisplayed] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    setDisplayed("");
    setIsTyping(true);
    let idx = 0;

    const interval = setInterval(() => {
      idx += 1;
      setDisplayed(dialogue.slice(0, idx));

      if (idx % 3 === 0 && !isMuted && audioUnlocked) {
        playVoiceBlip();
      }

      if (idx >= dialogue.length) {
        setIsTyping(false);
        clearInterval(interval);
      }
    }, 28);

    return () => clearInterval(interval);
  }, [dialogue, isMuted, audioUnlocked]);

  const handleReplaySpeak = () => {
    unlockAudio();
    setDisplayed("");
    setIsTyping(true);
    let idx = 0;
    const interval = setInterval(() => {
      idx += 1;
      setDisplayed(dialogue.slice(0, idx));
      if (idx % 3 === 0 && !isMuted) {
        playVoiceBlip();
      }
      if (idx >= dialogue.length) {
        setIsTyping(false);
        clearInterval(interval);
      }
    }, 28);
  };

  const isPortfolioRoute = PORTFOLIO_ROUTES.has(pathname);
  if (!isPortfolioRoute) return null;

  const isHome = currentCave === "home";

  return (
    <>
      {/* Character Speech / Thought Bubble */}
      <div
        onClick={handleReplaySpeak}
        className={`fixed z-20 cursor-pointer transition-all duration-300 ${
          isHome
            ? "bottom-20 md:bottom-16 left-1/2 -translate-x-1/2 w-[92vw] max-w-xl"
            : "top-3 left-3 md:top-5 md:left-5 w-[92vw] sm:w-[70vw] max-w-sm md:max-w-[250px] xl:max-w-xs"
        }`}
      >
        <div className="relative bg-[#0d0d12]/95 border-2 border-amber-400/70 px-3 py-2 md:px-3.5 md:py-2.5 shadow-[0_0_25px_rgba(0,0,0,0.85)]">
          <div className="flex items-center justify-between mb-0.5 md:mb-1">
            <span
              className="text-[9px] md:text-[10px] uppercase tracking-widest text-amber-400 font-bold"
              style={{ fontFamily: "var(--font-pixel), monospace" }}
            >
              Measum {isTyping ? "● speaking..." : "• click to hear"}
            </span>
          </div>
          <p className="text-xs md:text-[13px] text-zinc-100 leading-snug font-mono">
            {displayed}
            {isTyping && <span className="inline-block w-2 h-4 ml-1 bg-amber-400 animate-pulse align-middle" />}
          </p>
        </div>
      </div>
    </>
  );
}
