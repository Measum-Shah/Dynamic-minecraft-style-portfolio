"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useSceneStore } from "@/store/useSceneStore";

const SCROLLABLE_ROUTES = new Set(["/work", "/experience", "/case-studies"]);

export function MummyScrollHint() {
  const pathname = usePathname();
  const currentCave = useSceneStore((s) => s.currentCave);
  const scrollProgress = useSceneStore((s) => s.scrollProgress);
  const [needsScroll, setNeedsScroll] = useState(false);

  const isScrollPage =
    SCROLLABLE_ROUTES.has(pathname) &&
    (currentCave === "work" ||
      currentCave === "experience" ||
      currentCave === "case-studies");

  useEffect(() => {
    if (!isScrollPage) {
      setNeedsScroll(false);
      return;
    }

    const checkScrollable = () => {
      const scrollable =
        document.documentElement.scrollHeight > window.innerHeight + 24;
      setNeedsScroll(scrollable);
    };

    checkScrollable();
    const timer = setTimeout(checkScrollable, 350);
    window.addEventListener("resize", checkScrollable);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", checkScrollable);
    };
  }, [isScrollPage, currentCave]);

  if (!isScrollPage || !needsScroll || scrollProgress > 0.85) return null;

  return (
    <div className="hidden lg:flex fixed top-4 right-4 z-30 items-start gap-2 pointer-events-none">
      {/* Thought Cloud from Mummy's Mouth */}
      <div className="relative mt-1 md:mt-2 flex items-center gap-1 md:gap-1.5">
        <div
          className="bg-[#f5ebd6] text-[#1e140a] border-2 border-[#6b4827] px-2 py-1 md:px-3 md:py-1.5 text-[8px] md:text-[11px] font-bold shadow-[0_4px_16px_rgba(0,0,0,0.7)]"
          style={{ fontFamily: "var(--font-pixel), monospace" }}
        >
          Scroll to see more
        </div>
        <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-[#f5ebd6] border border-[#6b4827]" />
        <span className="w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-[#f5ebd6] border border-[#6b4827]" />
      </div>

      {/* Pixelated Mummy Character Holding a Candle */}
      <svg
        viewBox="0 0 36 42"
        className="w-9 h-11 md:w-12 md:h-14 drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)] shrink-0"
        shapeRendering="crispEdges"
      >
        <rect x="12" y="2" width="14" height="12" fill="#d6cbb5" />
        <rect x="12" y="4" width="14" height="2" fill="#b8ab92" />
        <rect x="12" y="9" width="14" height="2" fill="#b8ab92" />
        <rect x="13" y="6" width="10" height="3" fill="#18181b" />
        <rect x="14" y="7" width="2" height="2" fill="#fbbf24" />
        <rect x="19" y="7" width="2" height="2" fill="#fbbf24" />

        <rect x="11" y="14" width="16" height="14" fill="#cfc3ac" />
        <rect x="11" y="16" width="16" height="2" fill="#a89b82" />
        <rect x="11" y="21" width="16" height="2" fill="#a89b82" />
        <rect x="13" y="25" width="12" height="2" fill="#b8ab92" />

        <rect x="4" y="15" width="7" height="4" fill="#d6cbb5" />
        <rect x="4" y="17" width="7" height="1" fill="#a89b82" />

        <circle cx="5" cy="7" r="5" fill="#ff9e2c" opacity="0.28" />
        <rect x="3" y="10" width="4" height="6" fill="#fef3c7" />
        <rect x="4" y="8" width="1" height="2" fill="#18181b" />
        <rect x="3" y="5" width="4" height="3" fill="#fbbf24" className="animate-pulse" />
        <rect x="4" y="3" width="2" height="3" fill="#fef08a" className="animate-pulse" />

        <rect x="27" y="15" width="4" height="11" fill="#c2b69f" />
        <rect x="12" y="28" width="6" height="11" fill="#b8ab92" />
        <rect x="20" y="28" width="6" height="11" fill="#c2b69f" />
        <rect x="12" y="32" width="6" height="2" fill="#9c8e75" />
        <rect x="20" y="34" width="6" height="2" fill="#9c8e75" />
      </svg>
    </div>
  );
}
