"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { submitContactMessage } from "@/app/actions";
import { useSceneStore } from "@/store/useSceneStore";
import { contactInfo } from "@/data/contact";

export function PigeonContact() {
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [wingUp, setWingUp] = useState(true);
  const triggerPigeonFlight = useSceneStore((s) => s.triggerPigeonFlight);

  // Continuous wing-flapping animation for the pigeon
  useEffect(() => {
    const interval = setInterval(() => {
      setWingUp((w) => !w);
    }, 240);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    const res = await submitContactMessage({ senderName, senderEmail, message });
    if (!res.ok) {
      setStatus("error");
      setErrorMsg(res.error || "Could not send message.");
      return;
    }

    setStatus("sent");
    setSenderName("");
    setSenderEmail("");
    setMessage("");
    triggerPigeonFlight();
  };

  return (
    <div className="relative flex flex-col items-center space-y-5">
      {/* Mysterious Glowing Cave Appears Behind Form When Sent */}
      <AnimatePresence>
        {status === "sent" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute top-2 left-1/2 -translate-x-1/2 w-56 h-56 pointer-events-none z-0 flex flex-col items-center justify-center"
          >
            {/* Voxel Mysterious Cave Portal */}
            <div className="w-44 h-48 bg-[#181822] border-4 border-[#3a3a4a] flex items-center justify-center shadow-[0_0_50px_rgba(168,85,247,0.45)]">
              <div className="w-28 h-36 bg-gradient-to-b from-purple-950 via-amber-500/40 to-black border-2 border-purple-400/60 animate-pulse" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Animated Flying Pigeon + Thread + Rolling Minecraft GUI Form */}
      <motion.div
        animate={
          status === "sent"
            ? {
                y: [0, -30, -20],
                scale: [1, 0.72, 0.25],
                opacity: [1, 1, 0],
              }
            : { y: [0, -8, 0] }
        }
        transition={
          status === "sent"
            ? { duration: 1.5, ease: "easeIn", delay: 0.35 }
            : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
        }
        className="relative z-10 flex flex-col items-center w-full max-w-md"
      >
        {/* Flapping Pixelated Flying Pigeon */}
        <svg
          viewBox="0 0 80 54"
          className="w-36 h-24 drop-shadow-[0_8px_18px_rgba(0,0,0,0.9)]"
          shapeRendering="crispEdges"
        >
          {/* Animated Flapping Wings */}
          {wingUp ? (
            <g>
              <polygon points="6,10 30,22 28,28 10,20" fill="#e5e7eb" />
              <polygon points="2,6 22,16 18,20 4,14" fill="#9ca3af" />
              <polygon points="74,10 50,22 52,28 70,20" fill="#e5e7eb" />
              <polygon points="78,6 58,16 62,20 76,14" fill="#9ca3af" />
            </g>
          ) : (
            <g>
              <polygon points="8,28 30,22 28,32 12,36" fill="#d1d5db" />
              <polygon points="4,32 22,26 18,32 6,38" fill="#9ca3af" />
              <polygon points="72,28 50,22 52,32 68,36" fill="#d1d5db" />
              <polygon points="76,32 58,26 62,32 74,38" fill="#9ca3af" />
            </g>
          )}
          {/* Tail */}
          <rect x="33" y="34" width="14" height="6" fill="#4b5563" />
          {/* Body */}
          <rect x="30" y="20" width="20" height="15" fill="#9ca3af" />
          <rect x="32" y="22" width="16" height="10" fill="#cbd5e1" />
          {/* Neck & Head */}
          <rect x="34" y="8" width="12" height="12" fill="#475569" />
          <rect x="35" y="14" width="10" height="3" fill="#10b981" opacity="0.65" />
          {/* Eyes & Beak */}
          <rect x="36" y="11" width="2" height="2" fill="#f97316" />
          <rect x="42" y="11" width="2" height="2" fill="#f97316" />
          <rect x="38" y="13" width="4" height="3" fill="#f59e0b" />
          {/* Claws holding thread */}
          <rect x="38" y="35" width="4" height="4" fill="#ea580c" />
        </svg>

        {/* Visible Thread Hanging Down */}
        <div className="w-0.5 h-7 bg-amber-200/90 shadow-[0_0_6px_rgba(253,230,138,0.6)]" />

        {/* Minecraft-Styled Form That Rolls Up Into a Scroll on Send */}
        {status === "sent" ? (
          <motion.div
            initial={{ height: 220, scaleY: 1 }}
            animate={{ height: 28, scaleY: 0.9 }}
            transition={{ duration: 0.4 }}
            className="w-48 bg-[#d9be8c] border-4 border-[#6b4827] flex items-center justify-center shadow-xl"
          >
            <span
              className="text-[10px] font-bold text-[#3a2210] uppercase"
              style={{ fontFamily: "var(--font-pixel), monospace" }}
            >
              Sealed Scroll
            </span>
          </motion.div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="relative w-full bg-[#24242b] border-4 border-t-[#5c5c6e] border-l-[#5c5c6e] border-r-[#111116] border-b-[#111116] p-5 shadow-[0_14px_35px_rgba(0,0,0,0.9)] space-y-3"
          >
            {/* Iron ring where thread attaches */}
            <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-4 h-4 bg-amber-400 border-2 border-[#18181b]" />

            <h2
              className="text-center text-sm md:text-base font-bold uppercase tracking-wider text-amber-300"
              style={{ fontFamily: "var(--font-pixel), monospace" }}
            >
              Send a Cave Scroll
            </h2>

            <div>
              <label
                className="block text-[10px] uppercase text-zinc-300 mb-1"
                style={{ fontFamily: "var(--font-pixel), monospace" }}
              >
                Name
              </label>
              <input
                type="text"
                required
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Steve / Alex"
                className="w-full bg-[#111115] border-2 border-t-[#09090b] border-l-[#09090b] border-r-[#3f3f4a] border-b-[#3f3f4a] px-3 py-2 text-sm text-amber-100 placeholder:text-zinc-600 outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label
                className="block text-[10px] uppercase text-zinc-300 mb-1"
                style={{ fontFamily: "var(--font-pixel), monospace" }}
              >
                Email
              </label>
              <input
                type="email"
                required
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="you@gmail.com"
                className="w-full bg-[#111115] border-2 border-t-[#09090b] border-l-[#09090b] border-r-[#3f3f4a] border-b-[#3f3f4a] px-3 py-2 text-sm text-amber-100 placeholder:text-zinc-600 outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label
                className="block text-[10px] uppercase text-zinc-300 mb-1"
                style={{ fontFamily: "var(--font-pixel), monospace" }}
              >
                Message
              </label>
              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message..."
                className="w-full bg-[#111115] border-2 border-t-[#09090b] border-l-[#09090b] border-r-[#3f3f4a] border-b-[#3f3f4a] px-3 py-2 text-sm text-amber-100 placeholder:text-zinc-600 outline-none focus:border-amber-400 resize-none"
              />
            </div>

            {status === "error" && (
              <p className="text-xs font-bold text-red-400">{errorMsg}</p>
            )}

            <div className="flex justify-center pt-1">
              <button
                type="submit"
                disabled={status === "sending"}
                className="px-7 py-2.5 bg-[#2e7d32] border-4 border-t-[#4caf50] border-l-[#4caf50] border-r-[#1b5e20] border-b-[#1b5e20] text-white text-xs font-bold uppercase hover:bg-[#388e3c] cursor-pointer disabled:opacity-60"
                style={{ fontFamily: "var(--font-pixel), monospace" }}
              >
                {status === "sending" ? "Rolling..." : "Send"}
              </button>
            </div>
          </form>
        )}
      </motion.div>

      {status === "sent" && (
        <div className="relative z-10 bg-emerald-950/90 border-2 border-emerald-400 px-4 py-2 text-xs text-emerald-200 font-bold text-center">
          Message sent successfully! The pigeon rolled your scroll and flew into the mysterious cave.
        </div>
      )}

      {/* Carved Stone Tablet Buttons (GitHub, LinkedIn, Real Email) */}
      <div className="relative z-10 flex flex-wrap justify-center gap-3 w-full max-w-md pt-1">
        <a
          href={contactInfo.github}
          target="_blank"
          rel="noreferrer"
          className="flex-1 min-w-[120px] text-center py-2.5 px-3 bg-[#474752] border-4 border-t-[#6e6e7d] border-l-[#6e6e7d] border-r-[#27272f] border-b-[#27272f] text-zinc-100 text-xs font-bold uppercase tracking-wider hover:border-amber-400 hover:text-amber-300 shadow-lg transition-colors"
          style={{ fontFamily: "var(--font-pixel), monospace" }}
        >
          GitHub
        </a>
        <a
          href={contactInfo.linkedin}
          target="_blank"
          rel="noreferrer"
          className="flex-1 min-w-[120px] text-center py-2.5 px-3 bg-[#474752] border-4 border-t-[#6e6e7d] border-l-[#6e6e7d] border-r-[#27272f] border-b-[#27272f] text-zinc-100 text-xs font-bold uppercase tracking-wider hover:border-amber-400 hover:text-amber-300 shadow-lg transition-colors"
          style={{ fontFamily: "var(--font-pixel), monospace" }}
        >
          LinkedIn
        </a>
        <a
          href={`mailto:${contactInfo.email}`}
          className="w-full text-center py-2.5 px-3 bg-[#474752] border-4 border-t-[#6e6e7d] border-l-[#6e6e7d] border-r-[#27272f] border-b-[#27272f] text-amber-200 text-xs font-bold tracking-wide hover:border-amber-400 hover:text-amber-300 shadow-lg transition-colors"
          style={{ fontFamily: "var(--font-pixel), monospace" }}
        >
          {contactInfo.email}
        </a>
      </div>
    </div>
  );
}
