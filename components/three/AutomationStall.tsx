"use client";

import React, { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useSceneStore } from "@/store/useSceneStore";

function createStallSignTexture(isHovered: boolean): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = isHovered ? "#2a1b0e" : "#1c130b";
  ctx.fillRect(0, 0, 256, 128);

  ctx.strokeStyle = isHovered ? "#fbbf24" : "#8b5a2b";
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, 250, 122);

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  ctx.fillStyle = "#fbbf24";
  ctx.font = 'bold 17px "Silkscreen", monospace';
  ctx.fillText("AUTOMATION STALL", 128, 26);

  ctx.fillStyle = "#f4f4f5";
  ctx.font = 'bold 16px "Silkscreen", monospace';
  ctx.fillText("Need AI or Business", 128, 56);
  ctx.fillText("Automation?", 128, 76);

  ctx.fillStyle = isHovered ? "#fde047" : "#34d399";
  ctx.font = 'bold 16px "Silkscreen", monospace';
  ctx.fillText("Contact Us →", 128, 106);

  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function AutomationStall({ isMobile }: { isMobile: boolean }) {
  const currentCave = useSceneStore((s) => s.currentCave);
  const transitionPhase = useSceneStore((s) => s.transitionPhase);
  const startCaveTransition = useSceneStore((s) => s.startCaveTransition);
  const setDialogue = useSceneStore((s) => s.setDialogue);

  const [hovered, setHovered] = useState(false);
  const candleLightRef = useRef<THREE.PointLight>(null);
  const flameRef = useRef<THREE.Mesh>(null);

  const signTex = useMemo(() => createStallSignTexture(hovered), [hovered]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (candleLightRef.current) {
      candleLightRef.current.intensity =
        8 + Math.sin(t * 14) * 1.1 + Math.cos(t * 23) * 0.6;
    }
    if (flameRef.current) {
      const s = 1 + Math.sin(t * 18) * 0.14;
      flameRef.current.scale.set(s, 1 + Math.cos(t * 16) * 0.2, s);
    }
  });

  // Show on Home page on all screen sizes (compact on mobile)
  if (currentCave !== "home") return null;

  const handleClick = () => {
    if (transitionPhase !== "ready" && transitionPhase !== "idle") return;
    startCaveTransition("contact");
  };

  return (
    <group
      position={isMobile ? [0.85, 0, 5.2] : [4.75, 0, 1.1]}
      rotation={[0, isMobile ? -0.18 : -0.32, 0]}
      scale={isMobile ? 0.92 : 0.96}
      onClick={(e) => {
        e.stopPropagation();
        handleClick();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        setDialogue("Want to automate your business with AI? Click the stall to reach out!");
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
    >
      {/* Wooden Counter Base */}
      <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.55, 0.9, 0.85]} />
        <meshStandardMaterial color="#5c3a1e" roughness={0.92} />
      </mesh>
      {/* Counter Top Plank */}
      <mesh position={[0, 0.93, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.68, 0.1, 0.96]} />
        <meshStandardMaterial color="#7c4f28" roughness={0.88} />
      </mesh>

      {/* 4 Wooden Corner Posts */}
      {[
        [-0.72, -0.35],
        [0.72, -0.35],
        [-0.72, 0.35],
        [0.72, 0.35],
      ].map(([px, pz], idx) => (
        <mesh key={idx} position={[px, 1.5, pz]} castShadow>
          <boxGeometry args={[0.12, 1.25, 0.12]} />
          <meshStandardMaterial color="#4a2e16" roughness={0.94} />
        </mesh>
      ))}

      {/* Striped Pixel Awning Roof */}
      {[-0.6, -0.3, 0, 0.3, 0.6].map((rx, idx) => (
        <mesh
          key={idx}
          position={[rx, 2.15, 0.05]}
          rotation={[0.18, 0, 0]}
          castShadow
        >
          <boxGeometry args={[0.32, 0.12, 1.15]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? "#d97706" : "#2b1d11"}
            roughness={0.85}
          />
        </mesh>
      ))}

      {/* Front Signboard ("Want to automate your business? Contact Us") */}
      <mesh position={[0, 0.48, 0.45]}>
        <boxGeometry args={[1.38, 0.68, 0.05]} />
        <meshBasicMaterial map={signTex} />
      </mesh>

      {/* Animated Candle on the Stall Counter */}
      <group position={[-0.48, 1.0, 0.22]}>
        {/* Wax body */}
        <mesh position={[0, 0.1, 0]} castShadow>
          <cylinderGeometry args={[0.045, 0.05, 0.2, 8]} />
          <meshStandardMaterial color="#fef3c7" roughness={0.7} />
        </mesh>
        {/* Glowing animated flame */}
        <mesh ref={flameRef} position={[0, 0.25, 0]}>
          <coneGeometry args={[0.038, 0.12, 8]} />
          <meshBasicMaterial color="#fbbf24" />
        </mesh>
        <pointLight
          ref={candleLightRef}
          position={[0, 0.34, 0.05]}
          color="#ff9e2c"
          intensity={8}
          distance={5.5}
          decay={1.8}
        />
      </group>
    </group>
  );
}
