"use client";

import React, { useEffect, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { usePathname } from "next/navigation";
import { CaveId, useSceneStore } from "@/store/useSceneStore";
import { Character } from "./Character";
import { CaveHub } from "./CaveHub";
import { AutomationStall } from "./AutomationStall";

const PORTFOLIO_ROUTES = new Set([
  "/",
  "/work",
  "/experience",
  "/case-studies",
  "/contact",
]);

function pathnameToCave(pathname: string): CaveId {
  if (pathname === "/work") return "work";
  if (pathname === "/experience") return "experience";
  if (pathname === "/case-studies") return "case-studies";
  if (pathname === "/contact") return "contact";
  return "home";
}

function CameraRig({ isMobile }: { isMobile: boolean }) {
  const { camera, size } = useThree();
  const currentCave = useSceneStore((s) => s.currentCave);
  const transitionPhase = useSceneStore((s) => s.transitionPhase);

  useFrame(() => {
    const persp = camera as THREE.PerspectiveCamera;
    const aspect = size.width / Math.max(1, size.height);
    const isNarrow = isMobile || aspect < 0.85;
    const desiredFov = isNarrow ? 66 : 48;
    if (Math.abs(persp.fov - desiredFov) > 0.5) {
      persp.fov = desiredFov;
      persp.updateProjectionMatrix();
    }

    const targetPos = isNarrow
      ? new THREE.Vector3(0, 2.3, 12.2)
      : new THREE.Vector3(
          0,
          2.25,
          Math.max(8.2, 1.1 + 5.75 / (Math.tan((48 * Math.PI) / 360) * Math.max(0.95, aspect)))
        );
    const targetLook = isNarrow
      ? new THREE.Vector3(0, 1.0, -1.5)
      : new THREE.Vector3(0, 1.15, -1.5);

    if (transitionPhase === "entering_cave") {
      targetPos.set(0, 1.6, 2.5);
      targetLook.set(0, 1.2, -4.5);
    } else if (currentCave !== "home") {
      if (isNarrow) {
        // Frame the 3 caves, wall title, HOME CAVE, and character in the upper half of mobile screen
        targetPos.set(-2.3, 2.0, 11.0);
        targetLook.set(-2.3, -0.5, -1.5);
      } else {
        const subZ = Math.max(
          7.4,
          1.5 + 5.8 / (Math.tan((48 * Math.PI) / 360) * Math.max(0.95, aspect))
        );
        targetPos.set(-0.35, 2.25, subZ);
        targetLook.set(-0.45, 1.15, -1.5);
      }
    }

    camera.position.lerp(targetPos, 0.06);
    camera.lookAt(targetLook);
  });

  return null;
}

export function CaveWorldCanvas() {
  const pathname = usePathname();
  const syncRoute = useSceneStore((s) => s.syncRoute);
  const unlockAudio = useSceneStore((s) => s.unlockAudio);
  const [isMobile, setIsMobile] = useState(false);

  const isPortfolioRoute = PORTFOLIO_ROUTES.has(pathname);

  useEffect(() => {
    const check = () =>
      setIsMobile(
        window.innerWidth < 768 ||
          window.innerWidth / Math.max(1, window.innerHeight) < 0.95
      );
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (isPortfolioRoute) {
      syncRoute(pathnameToCave(pathname));
    }
  }, [pathname, isPortfolioRoute, syncRoute]);

  if (!isPortfolioRoute) return null;

  return (
    <div
      className="fixed inset-0 z-0 bg-[#040407]"
      onPointerDown={() => unlockAudio()}
    >
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [0, 2.2, 6.2], fov: 48 }}
        gl={{ antialias: false, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#10121a"]} />
        <fog attach="fog" args={["#10121a", 12, 30]} />

        {/* Atmospheric cavern lighting: moody yet clearly readable */}
        <ambientLight intensity={1.85} color="#dbeafe" />
        <hemisphereLight args={["#94a3b8", "#3f6b32", 1.6]} />
        <directionalLight
          position={[3, 8, 6]}
          intensity={2.2}
          color="#f8fafc"
          castShadow
        />

        <CameraRig isMobile={isMobile} />
        <CaveHub isMobile={isMobile} />
        <Character isMobile={isMobile} />
        <AutomationStall isMobile={isMobile} />
      </Canvas>
    </div>
  );
}
