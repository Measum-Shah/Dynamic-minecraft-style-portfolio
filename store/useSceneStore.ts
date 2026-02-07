"use client";

import { create } from "zustand";

export type CaveId = "home" | "work" | "experience" | "case-studies" | "contact";

export type TransitionPhase =
  | "idle"
  | "walking_to_cave"
  | "entering_cave"
  | "exiting_home_cave"
  | "ready";

export const CAVE_ROUTES: Record<Exclude<CaveId, "home">, string> = {
  work: "/work",
  experience: "/experience",
  "case-studies": "/case-studies",
  contact: "/contact",
};

export const ROUTE_DIALOGUES: Record<CaveId, string> = {
  home: "I'm Measum. I build things that live deep in the code. Grab your torch, let me show you around.",
  work: "Every chest here holds a project I forged. Click one to crack it open and inspect the loot!",
  experience: "Here's my inventory — years of skills, tools, and quests completed in the field.",
  "case-studies": "Follow the treasure map. Each pin marks a real engineering problem I solved.",
  contact: "Write your message on the scroll — my pigeon knows the fastest cave out of here.",
};

interface SceneState {
  currentCave: CaveId;
  targetCave: CaveId | null;
  transitionPhase: TransitionPhase;
  hoveredCave: CaveId | null;
  dialogue: string;
  isMuted: boolean;
  audioUnlocked: boolean;
  pigeonFlightCount: number;
  scrollProgress: number;
  isScrolling: boolean;

  setHoveredCave: (cave: CaveId | null) => void;
  setDialogue: (text: string) => void;
  toggleMute: () => void;
  unlockAudio: () => void;
  startCaveTransition: (target: CaveId) => void;
  setTransitionPhase: (phase: TransitionPhase) => void;
  syncRoute: (cave: CaveId) => void;
  triggerPigeonFlight: () => void;
  setScrollProgress: (progress: number, isScrolling: boolean) => void;
}

export const useSceneStore = create<SceneState>((set) => ({
  currentCave: "home",
  targetCave: null,
  transitionPhase: "ready",
  hoveredCave: null,
  dialogue: ROUTE_DIALOGUES.home,
  isMuted: false,
  audioUnlocked: false,
  pigeonFlightCount: 0,
  scrollProgress: 0,
  isScrolling: false,

  setHoveredCave: (cave) => set({ hoveredCave: cave }),
  setDialogue: (text) => set({ dialogue: text }),
  toggleMute: () => set((s) => ({ isMuted: !s.isMuted })),
  unlockAudio: () => set({ audioUnlocked: true }),

  startCaveTransition: (target) =>
    set({
      targetCave: target,
      transitionPhase: "walking_to_cave",
      audioUnlocked: true,
      dialogue:
        target === "home"
          ? "Heading back through the dark tunnel to the main cavern..."
          : `Lighting the torch... let's head into the ${target.replace("-", " ")} cave!`,
    }),

  setTransitionPhase: (phase) => set({ transitionPhase: phase }),

  syncRoute: (cave) =>
    set((state) => {
      if (state.currentCave === cave && state.transitionPhase === "ready") {
        return state;
      }
      return {
        currentCave: cave,
        targetCave: null,
        transitionPhase: cave === "home" ? "ready" : "exiting_home_cave",
        dialogue: ROUTE_DIALOGUES[cave],
      };
    }),

  triggerPigeonFlight: () =>
    set((s) => ({
      pigeonFlightCount: s.pigeonFlightCount + 1,
      dialogue: "Message sent successfully! Watch the pigeon carry your scroll into the cave!",
    })),

  setScrollProgress: (scrollProgress, isScrolling) =>
    set({ scrollProgress, isScrolling }),
}));
