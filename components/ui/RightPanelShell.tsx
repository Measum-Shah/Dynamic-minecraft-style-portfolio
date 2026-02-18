"use client";

import React from "react";
import { motion } from "motion/react";

export function RightPanelShell({
  title,
  subtitle,
  frameless = false,
  children,
}: {
  title: string;
  subtitle: string;
  frameless?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row md:justify-end pt-[54vh] md:pt-12 pb-10 px-3 md:px-8 pointer-events-none">
      <motion.section
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className={
          frameless
            ? "pointer-events-auto w-full md:w-[46%] lg:w-[44%] flex flex-col justify-center bg-[#06060b]/85 md:bg-transparent p-3 md:p-0 border-t-2 border-amber-500/30 md:border-t-0 backdrop-blur-sm md:backdrop-blur-none"
            : "pointer-events-auto w-full md:w-[46%] lg:w-[44%] max-h-[82vh] overflow-y-auto bg-[#0b0b10]/92 border-2 border-amber-500/50 p-5 md:p-6 shadow-[0_0_40px_rgba(0,0,0,0.9)] backdrop-blur-md"
        }
      >
        {!frameless && (
          <div className="border-b-2 border-zinc-800 pb-3 mb-5">
            <h1
              className="text-xl md:text-2xl text-amber-400 font-bold uppercase tracking-wide"
              style={{ fontFamily: "var(--font-pixel), monospace" }}
            >
              {title}
            </h1>
            <p className="text-xs md:text-sm text-zinc-400 mt-1">{subtitle}</p>
          </div>
        )}
        {children}
      </motion.section>
    </div>
  );
}
