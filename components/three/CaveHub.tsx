"use client";

import React, { useMemo } from "react";
import * as THREE from "three";
import { CaveId, useSceneStore } from "@/store/useSceneStore";

interface CaveDef {
  id: Exclude<CaveId, "home">;
  label: string;
}

export const ALL_CAVES: CaveDef[] = [
  { id: "work", label: "WORK" },
  { id: "experience", label: "EXPERIENCE" },
  { id: "case-studies", label: "CASE STUDIES" },
  { id: "contact", label: "CONTACT" },
];

export function getCaveTargetPosition(
  currentCave: CaveId,
  targetCave: CaveId,
  isMobile = false
): THREE.Vector3 {
  if (targetCave === "home") {
    return isMobile
      ? new THREE.Vector3(-3.4, 0, 1.3)
      : new THREE.Vector3(-3.7, 0, 1.5);
  }
  if (currentCave === "home") {
    const homeCoords: Record<Exclude<CaveId, "home">, [number, number, number]> = isMobile
      ? {
          work: [-2.75, 2.4, -3.2],
          experience: [-0.95, 2.4, -3.9],
          "case-studies": [0.95, 2.4, -3.9],
          contact: [2.75, 2.4, -3.2],
        }
      : {
          work: [-4.2, 0.45, -3.7],
          experience: [-1.4, 0.45, -4.0],
          "case-studies": [1.4, 0.45, -4.0],
          contact: [4.2, 0.45, -3.7],
        };
    const [x, y, z] = homeCoords[targetCave];
    return new THREE.Vector3(x, y, z);
  }
  const remaining = ALL_CAVES.filter((c) => c.id !== currentCave);
  const idx = remaining.findIndex((c) => c.id === targetCave);
  const safeIdx = idx === -1 ? 0 : idx;
  return isMobile
    ? new THREE.Vector3(-3.9 + safeIdx * 1.6, 2.4, -3.6)
    : new THREE.Vector3(-4.55 + safeIdx * 1.65, 1.5, -3.6);
}

function createWallPaintedTitleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 192;
  const ctx = canvas.getContext("2d")!;

  ctx.clearRect(0, 0, 1024, 192);

  // Subtle carved shadow + painted gold/chalk text on stone wall
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = 'bold 48px "Silkscreen", monospace';
  ctx.fillStyle = "rgba(0, 0, 0, 0.75)";
  ctx.fillText("MEASUM SHAH • CODE CAVES", 516, 74);
  ctx.fillStyle = "rgba(251, 191, 36, 0.92)";
  ctx.fillText("MEASUM SHAH • CODE CAVES", 512, 70);

  ctx.font = 'bold 22px "Silkscreen", monospace';
  ctx.fillStyle = "rgba(0, 0, 0, 0.65)";
  ctx.fillText("Full-Stack Developer & Generative AI Engineer", 514, 134);
  ctx.fillStyle = "rgba(228, 228, 231, 0.85)";
  ctx.fillText("Full-Stack Developer & Generative AI Engineer", 512, 132);

  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createMobileHomeTitleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 384;
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, 1024, 384);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // Line 1: Large MEASUM SHAH
  ctx.font = 'bold 88px "Silkscreen", monospace';
  ctx.fillStyle = "rgba(0, 0, 0, 0.78)";
  ctx.fillText("MEASUM SHAH", 516, 52);
  ctx.fillStyle = "rgba(251, 191, 36, 0.96)";
  ctx.fillText("MEASUM SHAH", 512, 48);

  // Line 2: CODE CAVES
  ctx.font = 'bold 54px "Silkscreen", monospace';
  ctx.fillStyle = "rgba(0, 0, 0, 0.75)";
  ctx.fillText("CODE CAVES", 515, 118);
  ctx.fillStyle = "rgba(253, 224, 71, 0.92)";
  ctx.fillText("CODE CAVES", 512, 114);

  // Line 3-5: ( Full Stack Engineer / & / Generative AI Engineer )
  ctx.font = 'bold 34px "Silkscreen", monospace';
  ctx.fillStyle = "rgba(228, 228, 231, 0.9)";
  ctx.fillText("( Full Stack Engineer", 512, 224);
  ctx.fillStyle = "rgba(251, 191, 36, 0.95)";
  ctx.fillText("&", 512, 272);
  ctx.fillStyle = "rgba(228, 228, 231, 0.9)";
  ctx.fillText("Generative AI Engineer )", 512, 320);

  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createBlockTexture(
  base: string,
  speckle1: string,
  speckle2: string
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 16, 16);

  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = i % 2 === 0 ? speckle1 : speckle2;
    const x = (i * 7 + 3) % 16;
    const y = (i * 11 + 5) % 16;
    ctx.fillRect(x, y, 2, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createSignTexture(
  label: string,
  isHovered: boolean,
  isDarkExit: boolean,
  isMobile = false
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = isHovered
    ? "#fbbf24"
    : isDarkExit
    ? "#18181f"
    : "#3a2616";
  ctx.fillRect(0, 0, 256, 64);

  ctx.strokeStyle = isHovered
    ? "#fef3c7"
    : isDarkExit
    ? "#a1a1aa"
    : "#b4783e";
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, 250, 58);

  ctx.fillStyle = isHovered
    ? "#09090b"
    : isDarkExit
    ? "#f4f4f5"
    : "#fef08a";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `bold ${isMobile ? 26 : 24}px "Silkscreen", monospace`;
  ctx.fillText(label, 128, isHovered ? 24 : 33, 222);

  if (isHovered) {
    ctx.font = 'bold 13px "Silkscreen", monospace';
    ctx.fillStyle = "#451a03";
    ctx.fillText("CLICK TO ENTER", 128, 47);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function CaveArch({
  id,
  label,
  position,
  rotation = [0, 0, 0],
  scale = 1,
  isDarkExit = false,
  isMobile = false,
  stoneTex,
  onSelect,
}: {
  id: CaveId;
  label: string;
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number | [number, number, number];
  isDarkExit?: boolean;
  isMobile?: boolean;
  stoneTex: THREE.CanvasTexture;
  onSelect: (id: CaveId) => void;
}) {
  const hoveredCave = useSceneStore((s) => s.hoveredCave);
  const setHoveredCave = useSceneStore((s) => s.setHoveredCave);
  const transitionPhase = useSceneStore((s) => s.transitionPhase);
  const isHovered = hoveredCave === id;

  const signTex = useMemo(
    () => createSignTexture(label, isHovered, isDarkExit, isMobile),
    [label, isHovered, isDarkExit, isMobile]
  );

  const handleClick = () => {
    if (transitionPhase !== "ready" && transitionPhase !== "idle") return;
    onSelect(id);
  };

  return (
    <group
      position={position}
      rotation={rotation}
      scale={scale}
      onClick={(e) => {
        e.stopPropagation();
        handleClick();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHoveredCave(id);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHoveredCave(null);
        document.body.style.cursor = "auto";
      }}
    >
      {/* Organic jagged rocky cave mouth (not a flat doorway) */}
      {/* Left jagged rock wall */}
      <mesh position={[-1.06, 0.45, 0.12]} castShadow receiveShadow>
        <boxGeometry args={[0.62, 0.9, 1.25]} />
        <meshStandardMaterial map={stoneTex} color="#58586b" roughness={0.92} />
      </mesh>
      <mesh position={[-0.95, 1.15, 0.04]} castShadow receiveShadow>
        <boxGeometry args={[0.56, 0.72, 1.15]} />
        <meshStandardMaterial map={stoneTex} color="#636378" roughness={0.92} />
      </mesh>
      <mesh position={[-0.78, 1.68, -0.02]} castShadow>
        <boxGeometry args={[0.52, 0.48, 1.05]} />
        <meshStandardMaterial map={stoneTex} color="#4e4e5e" roughness={0.94} />
      </mesh>

      {/* Right jagged rock wall */}
      <mesh position={[1.06, 0.45, 0.12]} castShadow receiveShadow>
        <boxGeometry args={[0.62, 0.9, 1.25]} />
        <meshStandardMaterial map={stoneTex} color="#58586b" roughness={0.92} />
      </mesh>
      <mesh position={[0.95, 1.15, 0.04]} castShadow receiveShadow>
        <boxGeometry args={[0.56, 0.72, 1.15]} />
        <meshStandardMaterial map={stoneTex} color="#636378" roughness={0.92} />
      </mesh>
      <mesh position={[0.78, 1.68, -0.02]} castShadow>
        <boxGeometry args={[0.52, 0.48, 1.05]} />
        <meshStandardMaterial map={stoneTex} color="#4e4e5e" roughness={0.94} />
      </mesh>

      {/* Ragged cavern arch crown */}
      <mesh position={[-0.36, 1.98, 0.02]} castShadow receiveShadow>
        <boxGeometry args={[0.95, 0.46, 1.12]} />
        <meshStandardMaterial map={stoneTex} color="#6c6c82" roughness={0.9} />
      </mesh>
      <mesh position={[0.36, 2.02, 0.0]} castShadow receiveShadow>
        <boxGeometry args={[0.95, 0.42, 1.1]} />
        <meshStandardMaterial map={stoneTex} color="#636378" roughness={0.9} />
      </mesh>
      <mesh position={[0, 2.34, -0.08]} castShadow>
        <boxGeometry args={[1.45, 0.36, 0.92]} />
        <meshStandardMaterial map={stoneTex} color="#4e4e5e" roughness={0.94} />
      </mesh>

      {/* Recessed organic cavern depth */}
      <mesh position={[0, 0.9, -0.4]}>
        <boxGeometry args={[1.55, 1.85, 0.7]} />
        <meshStandardMaterial
          color={isDarkExit ? "#08080c" : "#3d220a"}
          emissive={isDarkExit ? "#000000" : isHovered ? "#fbbf24" : "#d97706"}
          emissiveIntensity={isDarkExit ? 0 : isHovered ? 1.25 : 0.8}
          roughness={0.85}
        />
      </mesh>

      {/* Inner cave glow */}
      <mesh position={[0, 0.88, -0.1]}>
        <planeGeometry args={[1.38, 1.72]} />
        <meshBasicMaterial
          color={
            isDarkExit
              ? isHovered
                ? "#272018"
                : "#050508"
              : isHovered
              ? "#fef08a"
              : "#f59e0b"
          }
        />
      </mesh>

      {/* Warm light spilling out onto the rocks and grass */}
      {!isDarkExit && (
        <pointLight
          position={[0, 1.0, 1.0]}
          color="#ffaa44"
          intensity={isHovered ? 24 : 15}
          distance={9}
          decay={1.5}
        />
      )}

      {/* 3D Wooden Signpost mounted right on top of each cave arch */}
      <group position={[0, 2.02, 0.62]}>
        <mesh>
          <boxGeometry args={[isMobile ? 2.15 : 1.65, isMobile ? 0.54 : 0.42, 0.08]} />
          <meshBasicMaterial map={signTex} />
        </mesh>
      </group>
    </group>
  );
}

export function CaveHub({ isMobile = false }: { isMobile?: boolean }) {
  const currentCave = useSceneStore((s) => s.currentCave);
  const startCaveTransition = useSceneStore((s) => s.startCaveTransition);

  const grassTex = useMemo(
    () => createBlockTexture("#4b8235", "#5ea143", "#386327"),
    []
  );
  const stoneTex = useMemo(
    () => createBlockTexture("#4a4a5a", "#5f5f73", "#383846"),
    []
  );
  const wallTitleTex = useMemo(() => createWallPaintedTitleTexture(), []);
  const mobileHomeTitleTex = useMemo(() => createMobileHomeTitleTexture(), []);

  // Voxel grass blocks in the foreground
  const grassBlocks = useMemo(() => {
    const blocks: { x: number; z: number; y: number }[] = [];
    for (let x = -8; x <= 8; x += 1) {
      for (let z = -1; z <= 5; z += 1) {
        const isEdge = Math.abs(x) >= 6 && z >= 2;
        blocks.push({
          x,
          z,
          y: isEdge ? -0.25 : -0.5,
        });
      }
    }
    return blocks;
  }, []);

  const remainingCaves = ALL_CAVES.filter((c) => c.id !== currentCave);

  return (
    <group>
      {/* Stone cavern floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, -1]} receiveShadow>
        <planeGeometry args={[32, 24]} />
        <meshStandardMaterial map={stoneTex} color="#3a3a48" roughness={0.92} />
      </mesh>

      {/* Lush pixelated grass / land foreground */}
      {grassBlocks.map((b, i) => (
        <mesh key={i} position={[b.x, b.y, b.z]} receiveShadow>
          <boxGeometry args={[0.98, 0.95, 0.98]} />
          <meshStandardMaterial map={grassTex} roughness={0.85} />
        </mesh>
      ))}

      {/* Terraced stone ledge at the back (kept behind signs) */}
      <mesh position={[0, 0.22, -4.75]} receiveShadow>
        <boxGeometry args={[18, 0.45, 1.5]} />
        <meshStandardMaterial map={stoneTex} color="#4e4e5e" roughness={0.92} />
      </mesh>

      {/* Back cavern wall */}
      <mesh position={[0, 5.0, -5.5]} receiveShadow>
        <boxGeometry args={[20, 11, 1.2]} />
        <meshStandardMaterial map={stoneTex} color="#383846" roughness={0.95} />
      </mesh>

      {/* Mobile-only Rocky Cave Stage & Stone Staircase (left on Home, right on sub-pages) */}
      {isMobile && (
        <group>
          {/* Elevated rocky cave stage */}
          <mesh
            position={[currentCave === "home" ? 0 : -2.3, 1.2, -3.5]}
            receiveShadow
          >
            <boxGeometry args={[10.5, 2.4, 4.0]} />
            <meshStandardMaterial map={stoneTex} color="#444456" roughness={0.94} />
          </mesh>
          {/* Compact stone staircase (left on Home, right on sub-pages) */}
          {[0, 1, 2, 3, 4, 5].map((step) => (
            <group
              key={step}
              position={[
                currentCave === "home" ? -1.45 : -0.35,
                0.2 + step * 0.4,
                1.3 - step * 0.52,
              ]}
            >
              <mesh receiveShadow castShadow>
                <boxGeometry args={[1.7, 0.4, 0.6]} />
                <meshStandardMaterial map={stoneTex} color="#6e6e84" roughness={0.88} />
              </mesh>
              <mesh position={[-0.92, 0.14, 0]} castShadow>
                <boxGeometry args={[0.16, 0.45, 0.62]} />
                <meshStandardMaterial map={stoneTex} color="#4a4a5a" roughness={0.92} />
              </mesh>
              <mesh position={[0.92, 0.14, 0]} castShadow>
                <boxGeometry args={[0.16, 0.45, 0.62]} />
                <meshStandardMaterial map={stoneTex} color="#4a4a5a" roughness={0.92} />
              </mesh>
            </group>
          ))}
        </group>
      )}

      {/* Painted directly on the cavern wall centered above the caves */}
      {isMobile && currentCave === "home" ? (
        <mesh position={[0, 6.45, -4.85]}>
          <planeGeometry args={[7.4, 2.75]} />
          <meshBasicMaterial map={mobileHomeTitleTex} transparent />
        </mesh>
      ) : (
        <mesh
          position={[
            currentCave === "home" ? 0 : isMobile ? -2.3 : -2.9,
            isMobile ? 5.55 : 4.3,
            -4.85,
          ]}
        >
          <planeGeometry
            args={[
              isMobile
                ? 6.4
                : currentCave === "home"
                ? 8.4
                : 6.4,
              isMobile ? 1.25 : currentCave === "home" ? 1.65 : 1.25,
            ]}
          />
          <meshBasicMaterial map={wallTitleTex} transparent />
        </mesh>
      )}

      {currentCave === "home" ? (
        /* HOME VIEW: 4 joined caves (curved on mobile stage) */
        <group>
          <CaveArch
            id="work"
            label="WORK"
            position={isMobile ? [-2.75, 2.4, -3.2] : [-4.2, 0.45, -4.0]}
            rotation={isMobile ? [0, 0.24, 0] : [0, 0, 0]}
            scale={isMobile ? [0.66, 0.96, 0.72] : 1}
            isMobile={isMobile}
            stoneTex={stoneTex}
            onSelect={startCaveTransition}
          />
          <CaveArch
            id="experience"
            label="EXPERIENCE"
            position={isMobile ? [-0.95, 2.4, -3.95] : [-1.4, 0.45, -4.3]}
            rotation={isMobile ? [0, 0.08, 0] : [0, 0, 0]}
            scale={isMobile ? [0.66, 0.96, 0.72] : 1}
            isMobile={isMobile}
            stoneTex={stoneTex}
            onSelect={startCaveTransition}
          />
          <CaveArch
            id="case-studies"
            label="CASE STUDIES"
            position={isMobile ? [0.95, 2.4, -3.95] : [1.4, 0.45, -4.3]}
            rotation={isMobile ? [0, -0.08, 0] : [0, 0, 0]}
            scale={isMobile ? [0.66, 0.96, 0.72] : 1}
            isMobile={isMobile}
            stoneTex={stoneTex}
            onSelect={startCaveTransition}
          />
          <CaveArch
            id="contact"
            label="CONTACT"
            position={isMobile ? [2.75, 2.4, -3.2] : [4.2, 0.45, -4.0]}
            rotation={isMobile ? [0, -0.24, 0] : [0, 0, 0]}
            scale={isMobile ? [0.66, 0.96, 0.72] : 1}
            isMobile={isMobile}
            stoneTex={stoneTex}
            onSelect={startCaveTransition}
          />
        </group>
      ) : (
        /* SUB-PAGE VIEW: 3 remaining caves on upper-left + visible dark Home cave on bottom-left */
        <group>
          {remainingCaves.map((c, idx) => (
            <CaveArch
              key={c.id}
              id={c.id}
              label={c.label}
              position={[
                (isMobile ? -3.9 : -4.55) + idx * (isMobile ? 1.6 : 1.65),
                isMobile ? 2.4 : 2.15,
                -3.8,
              ]}
              scale={isMobile ? [0.58, 0.85, 0.65] : 0.6}
              isMobile={isMobile}
              stoneTex={stoneTex}
              onSelect={startCaveTransition}
            />
          ))}

          {/* Visible downside dark Home cave on bottom-left */}
          <CaveArch
            id="home"
            label="HOME CAVE"
            position={isMobile ? [-3.4, -0.02, 1.3] : [-3.7, -0.02, 1.5]}
            rotation={[0, 0.45, 0]}
            scale={isMobile ? [0.64, 0.84, 0.66] : 0.68}
            isDarkExit
            isMobile={isMobile}
            stoneTex={stoneTex}
            onSelect={startCaveTransition}
          />
        </group>
      )}
    </group>
  );
}
