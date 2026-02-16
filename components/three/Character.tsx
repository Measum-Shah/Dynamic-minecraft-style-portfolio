"use client";

import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useRouter } from "next/navigation";
import { CAVE_ROUTES, useSceneStore } from "@/store/useSceneStore";
import { getCaveTargetPosition } from "./CaveHub";
import { playFootstep, playTorchIgnite } from "@/lib/sound";

function createHoodieChestTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#141418";
  ctx.fillRect(0, 0, 64, 64);

  // Subtle hoodie shading, pocket & drawstrings
  ctx.fillStyle = "#0c0c10";
  ctx.fillRect(14, 44, 36, 16);
  ctx.fillStyle = "#272730";
  ctx.fillRect(26, 2, 2, 14);
  ctx.fillRect(36, 2, 2, 14);

  // Bold white Urdu name "میثم" centered on chest
  ctx.fillStyle = "#f8fafc";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = 'bold 20px "Noto Nastaliq Urdu", "Segoe UI", Arial, sans-serif';
  ctx.fillText("میثم", 32, 28);

  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Clean stylized Minecraft-style 16x16 pixel-art face
 * matching Measum's dark hair, thick eyebrows, brown eyes, mustache, and beard.
 */
function createStylizedMinecraftFaceTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext("2d")!;

  const px = (x: number, y: number, w: number, h: number, color: string) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  };

  // Warm medium skin base
  px(0, 0, 16, 16, "#cf936c");
  // Subtle cheek/forehead shading
  px(0, 3, 1, 10, "#bd825c");
  px(15, 3, 1, 10, "#bd825c");
  px(2, 13, 12, 1, "#be835d");

  // Dark wavy hair fringe at top
  px(0, 0, 16, 3, "#141418");
  px(0, 3, 2, 2, "#141418");
  px(14, 3, 2, 2, "#141418");
  px(2, 3, 3, 1, "#1b1b22");

  // Thick dark eyebrows
  px(2, 5, 4, 1, "#16161b");
  px(10, 5, 4, 1, "#16161b");

  // Crisp Minecraft eyes (white sclera + dark brown iris)
  px(2, 6, 4, 2, "#ffffff");
  px(4, 6, 2, 2, "#2e1a12");
  px(10, 6, 4, 2, "#ffffff");
  px(10, 6, 2, 2, "#2e1a12");

  // Nose bridge / shadow
  px(7, 8, 2, 2, "#b57752");

  // Mustache
  px(5, 10, 6, 1, "#18181d");
  px(4, 11, 2, 1, "#18181d");
  px(10, 11, 2, 1, "#18181d");

  // Mouth
  px(6, 11, 4, 1, "#9c5e46");

  // Goatee / soul patch & jawline beard
  px(7, 12, 2, 1, "#18181d");
  px(0, 11, 1, 4, "#18181d");
  px(15, 11, 1, 4, "#18181d");
  px(1, 14, 14, 2, "#18181d");
  px(5, 13, 6, 1, "#1e1e24");

  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function Character({ isMobile }: { isMobile: boolean }) {
  const router = useRouter();
  const groupRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const torchLightRef = useRef<THREE.PointLight>(null);
  const flameRef = useRef<THREE.Mesh>(null);

  const currentCave = useSceneStore((s) => s.currentCave);
  const targetCave = useSceneStore((s) => s.targetCave);
  const transitionPhase = useSceneStore((s) => s.transitionPhase);
  const setTransitionPhase = useSceneStore((s) => s.setTransitionPhase);
  const isMuted = useSceneStore((s) => s.isMuted);
  const audioUnlocked = useSceneStore((s) => s.audioUnlocked);
  const scrollProgress = useSceneStore((s) => s.scrollProgress);
  const isScrolling = useSceneStore((s) => s.isScrolling);

  const stepTimerRef = useRef(0);
  const hasNavigatedRef = useRef(false);
  const subpageStepRef = useRef<"emerging" | "to_left" | "done">("done");
  const caveExitStepRef = useRef<"to_origin" | "to_stairs" | "up_stairs" | "to_cave">("to_cave");
  const prevPhaseRef = useRef(transitionPhase);
  const prevScrollRef = useRef(0);
  const scrollWalkPhaseRef = useRef(0);

  const hoodieChestTex = useMemo(() => createHoodieChestTexture(), []);
  const pixelFaceTex = useMemo(() => createStylizedMinecraftFaceTexture(), []);

  useEffect(() => {
    if (typeof document !== "undefined" && document.fonts) {
      document.fonts.ready.then(() => {
        const ctx = (hoodieChestTex.image as HTMLCanvasElement).getContext("2d");
        if (ctx) {
          ctx.fillStyle = "#141418";
          ctx.fillRect(0, 0, 64, 64);
          ctx.fillStyle = "#0c0c10";
          ctx.fillRect(14, 44, 36, 16);
          ctx.fillStyle = "#272730";
          ctx.fillRect(26, 2, 2, 14);
          ctx.fillRect(36, 2, 2, 14);
          ctx.fillStyle = "#f8fafc";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.font = 'bold 20px "Noto Nastaliq Urdu", "Segoe UI", Arial, sans-serif';
          ctx.fillText("میثم", 32, 28);
          hoodieChestTex.needsUpdate = true;
        }
      });
    }
  }, [hoodieChestTex]);

  useEffect(() => {
    const prev = prevPhaseRef.current;
    prevPhaseRef.current = transitionPhase;

    if (transitionPhase === "walking_to_cave" && prev !== "walking_to_cave") {
      hasNavigatedRef.current = false;
      const isFromTrail =
        (currentCave === "work" || currentCave === "experience") &&
        groupRef.current &&
        groupRef.current.scale.x < 0.9;
      if (isFromTrail) {
        caveExitStepRef.current = "to_origin";
      } else if (isMobile && targetCave !== "home") {
        caveExitStepRef.current = "to_stairs";
      } else {
        caveExitStepRef.current = "to_cave";
      }
      if (!isMuted && audioUnlocked) {
        playTorchIgnite();
      }
    }

    if (transitionPhase === "exiting_home_cave") {
      subpageStepRef.current = "emerging";
      if (groupRef.current) {
        // Spawn inside the downside Home cave (bottom-left)
        groupRef.current.position.set(isMobile ? -3.4 : -3.7, 0, isMobile ? 1.3 : 1.5);
        groupRef.current.rotation.y = 0.8;
      }
    }

    if (currentCave === "home" && transitionPhase === "ready" && groupRef.current) {
      groupRef.current.position.set(isMobile ? -1.3 : -4.8, 0, isMobile ? 4.5 : 1.0);
      groupRef.current.rotation.y = 0.35;
    }
  }, [transitionPhase, currentCave, isMuted, audioUnlocked, isMobile]);

  const showTorch =
    transitionPhase === "walking_to_cave" ||
    transitionPhase === "entering_cave" ||
    currentCave !== "home";

  useFrame((state, delta) => {
    const grp = groupRef.current;
    if (!grp) return;

    const t = state.clock.elapsedTime;
    let isWalking = false;

    // 1. Walking toward clicked cave (climbs mobile left stairs -> stage -> cave)
    if (transitionPhase === "walking_to_cave" && targetCave) {
      isWalking = true;
      const originSpot = new THREE.Vector3(-0.85, 0, 0.6);
      const stairX = currentCave === "home" ? -1.45 : -0.35;
      const stairsBase = new THREE.Vector3(stairX, 0, 1.85);
      const stairsTop = new THREE.Vector3(stairX, 2.55, -1.35);

      let dest: THREE.Vector3;
      if (caveExitStepRef.current === "to_origin") {
        dest = originSpot;
      } else if (caveExitStepRef.current === "to_stairs") {
        dest = stairsBase;
      } else if (caveExitStepRef.current === "up_stairs") {
        dest = stairsTop;
      } else {
        dest = getCaveTargetPosition(currentCave, targetCave, isMobile);
      }

      const dir = new THREE.Vector3().subVectors(dest, grp.position);
      if (!isMobile || caveExitStepRef.current === "to_origin") {
        dir.y = 0;
      }
      const dist = dir.length();

      if (caveExitStepRef.current === "to_origin") {
        const grown = THREE.MathUtils.lerp(grp.scale.x, 1, 0.1);
        grp.scale.set(grown, grown, grown);
      } else if (currentCave !== "home" || !isMobile) {
        grp.scale.set(1, 1, 1);
      }

      if (dist > 0.22) {
        dir.normalize();
        const speed = 2.45;
        grp.position.addScaledVector(dir, Math.min(speed * delta, dist));
        if (caveExitStepRef.current === "up_stairs") {
          const stairProgress = THREE.MathUtils.clamp((1.85 - grp.position.z) / 3.2, 0, 1);
          grp.position.y = Math.max(grp.position.y, 0.2 + stairProgress * 2.35);
        }
        const targetAngle = Math.atan2(dir.x, dir.z);
        grp.rotation.y = THREE.MathUtils.lerp(grp.rotation.y, targetAngle, 0.14);
      } else if (caveExitStepRef.current === "to_origin") {
        caveExitStepRef.current = "to_cave";
        grp.scale.set(1, 1, 1);
      } else if (caveExitStepRef.current === "to_stairs") {
        caveExitStepRef.current = "up_stairs";
      } else if (caveExitStepRef.current === "up_stairs") {
        caveExitStepRef.current = "to_cave";
      } else if (!hasNavigatedRef.current) {
        hasNavigatedRef.current = true;
        setTransitionPhase("entering_cave");
        const nextRoute = targetCave === "home" ? "/" : CAVE_ROUTES[targetCave];
        setTimeout(() => {
          router.push(nextRoute);
        }, 480);
      }
    }

    // 2. Emerging from downside Home cave and walking to left side on sub-pages
    if (transitionPhase === "exiting_home_cave" && currentCave !== "home") {
      isWalking = true;
      const leftDest = isMobile
        ? new THREE.Vector3(-1.95, 0, 1.25)
        : new THREE.Vector3(-0.85, 0, 0.6);
      const midPoint = new THREE.Vector3(-2.6, 0, 1.2);

      const activeTarget =
        subpageStepRef.current === "emerging" ? midPoint : leftDest;
      const dir = new THREE.Vector3().subVectors(activeTarget, grp.position);
      dir.y = 0;
      const dist = dir.length();

      if (dist > 0.12) {
        dir.normalize();
        grp.position.addScaledVector(dir, Math.min(2.4 * delta, dist));
        const targetAngle = Math.atan2(dir.x, dir.z);
        grp.rotation.y = THREE.MathUtils.lerp(grp.rotation.y, targetAngle, 0.14);
      } else if (subpageStepRef.current === "emerging") {
        subpageStepRef.current = "to_left";
      } else {
        subpageStepRef.current = "done";
        setTransitionPhase("ready");
      }
    }

    // 3. Standing pose on the left side of the content on all sub-pages (same as Contact)
    if (transitionPhase === "ready" && currentCave !== "home") {
      const targetScale = isMobile ? 0.72 : 1;
      const targetX = isMobile ? -1.95 : -0.85;
      const targetY = 0;
      const targetZ = isMobile ? 1.25 : 0.6;
      const targetRotY = 0.25;

      grp.position.x = THREE.MathUtils.lerp(grp.position.x, targetX, 0.12);
      grp.position.y = THREE.MathUtils.lerp(grp.position.y, targetY, 0.12);
      grp.position.z = THREE.MathUtils.lerp(grp.position.z, targetZ, 0.12);
      grp.rotation.y = THREE.MathUtils.lerp(grp.rotation.y, targetRotY, 0.12);
      const nextScale = THREE.MathUtils.lerp(grp.scale.x, targetScale, 0.12);
      grp.scale.set(nextScale, nextScale, nextScale);
    } else {
      const homeScale = currentCave === "home" && isMobile ? 0.76 : 1;
      const resetScale = THREE.MathUtils.lerp(grp.scale.x, homeScale, 0.12);
      grp.scale.set(resetScale, resetScale, resetScale);
    }

    // 4. Limb & breathing animations
    if (isWalking) {
      const swing = Math.sin(t * 7.2) * 0.72;
      if (leftLegRef.current) leftLegRef.current.rotation.x = swing;
      if (rightLegRef.current) rightLegRef.current.rotation.x = -swing;
      if (leftArmRef.current) leftArmRef.current.rotation.x = -swing * 0.7;
      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = showTorch ? -0.85 + swing * 0.15 : swing * 0.7;
      }
      if (currentCave === "home" && !isMobile) {
        grp.position.y = Math.abs(Math.sin(t * 7.2)) * 0.04;
      }

      stepTimerRef.current += delta;
      if (stepTimerRef.current > 0.32) {
        stepTimerRef.current = 0;
        if (!isMuted && audioUnlocked) playFootstep();
      }
    } else {
      if (leftLegRef.current) leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, 0, 0.15);
      if (rightLegRef.current) rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, 0, 0.15);
      if (leftArmRef.current) leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, Math.sin(t * 2) * 0.04, 0.15);
      if (rightArmRef.current) {
        const restAngle = showTorch ? -0.75 + Math.sin(t * 2.2) * 0.04 : -Math.sin(t * 2) * 0.04;
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, restAngle, 0.15);
      }
      if (headRef.current) {
        headRef.current.rotation.y = Math.sin(t * 1.1) * 0.08;
      }
      if (transitionPhase === "ready") {
        grp.position.y = Math.sin(t * 2.2) * 0.02;
      }
    }

    // 5. Realistic torch flame flicker
    if (showTorch && torchLightRef.current) {
      torchLightRef.current.intensity = 7 + Math.sin(t * 18) * 0.9 + Math.cos(t * 31) * 0.5;
    }
    if (showTorch && flameRef.current) {
      const s = 1 + Math.sin(t * 22) * 0.12;
      flameRef.current.scale.set(s, 1 + Math.cos(t * 19) * 0.18, s);
    }
  });

  const headMaterials = useMemo(() => {
    const hairMat = new THREE.MeshStandardMaterial({ color: "#141418", roughness: 0.9 });
    const skinMat = new THREE.MeshStandardMaterial({ color: "#cf936c", roughness: 0.85 });
    const faceMat = new THREE.MeshStandardMaterial({ map: pixelFaceTex, roughness: 0.75 });
    return [skinMat, skinMat, hairMat, skinMat, faceMat, hairMat];
  }, [pixelFaceTex]);

  const torsoMaterials = useMemo(() => {
    const blackHoodie = new THREE.MeshStandardMaterial({ color: "#141418", roughness: 0.85 });
    const frontChest = new THREE.MeshStandardMaterial({ map: hoodieChestTex, roughness: 0.8 });
    return [blackHoodie, blackHoodie, blackHoodie, blackHoodie, frontChest, blackHoodie];
  }, [hoodieChestTex]);

  return (
    <group ref={groupRef} position={[-4.8, 0, 1.0]} rotation={[0, 0.35, 0]}>
      {/* Head */}
      <group ref={headRef} position={[0, 1.56, 0]}>
        <mesh material={headMaterials} castShadow>
          <boxGeometry args={[0.56, 0.56, 0.56]} />
        </mesh>
        {/* Dark wavy voxel hair cap */}
        <mesh position={[0, 0.27, -0.02]} castShadow>
          <boxGeometry args={[0.6, 0.1, 0.6]} />
          <meshStandardMaterial color="#121216" roughness={0.9} />
        </mesh>
        <mesh position={[0.08, 0.32, 0.04]} castShadow>
          <boxGeometry args={[0.38, 0.07, 0.48]} />
          <meshStandardMaterial color="#18181f" roughness={0.9} />
        </mesh>
      </group>

      {/* Torso (Black Hoodie with میثم on chest) */}
      <mesh position={[0, 0.96, 0]} material={torsoMaterials} castShadow>
        <boxGeometry args={[0.56, 0.68, 0.3]} />
      </mesh>
      <mesh position={[0, 1.24, -0.17]} castShadow>
        <boxGeometry args={[0.48, 0.16, 0.12]} />
        <meshStandardMaterial color="#0e0e12" roughness={0.9} />
      </mesh>

      {/* Left Arm */}
      <group ref={leftArmRef} position={[-0.39, 1.22, 0]}>
        <mesh position={[0, -0.24, 0]} castShadow>
          <boxGeometry args={[0.2, 0.52, 0.22]} />
          <meshStandardMaterial color="#141418" roughness={0.85} />
        </mesh>
        <mesh position={[0, -0.54, 0]} castShadow>
          <boxGeometry args={[0.18, 0.12, 0.18]} />
          <meshStandardMaterial color="#cf936c" roughness={0.85} />
        </mesh>
      </group>

      {/* Right Arm + Realistic Torch */}
      <group ref={rightArmRef} position={[0.39, 1.22, 0]}>
        <mesh position={[0, -0.24, 0]} castShadow>
          <boxGeometry args={[0.2, 0.52, 0.22]} />
          <meshStandardMaterial color="#141418" roughness={0.85} />
        </mesh>
        <mesh position={[0, -0.54, 0]} castShadow>
          <boxGeometry args={[0.18, 0.12, 0.18]} />
          <meshStandardMaterial color="#cf936c" roughness={0.85} />
        </mesh>

        {showTorch && (
          <group position={[0, -0.56, 0.18]} rotation={[0.45, 0, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.032, 0.025, 0.55, 8]} />
              <meshStandardMaterial color="#4a2e16" roughness={0.95} />
            </mesh>
            <mesh position={[0, 0.28, 0]}>
              <cylinderGeometry args={[0.048, 0.036, 0.1, 8]} />
              <meshStandardMaterial color="#1e130b" roughness={0.9} />
            </mesh>
            <mesh ref={flameRef} position={[0, 0.4, 0]}>
              <coneGeometry args={[0.065, 0.2, 8]} />
              <meshBasicMaterial color="#ffb732" />
            </mesh>
            <mesh position={[0, 0.36, 0]}>
              <sphereGeometry args={[0.045, 8, 8]} />
              <meshBasicMaterial color="#fff3b0" />
            </mesh>
            <pointLight
              ref={torchLightRef}
              position={[0, 0.48, 0.08]}
              color="#ff8c2b"
              intensity={18}
              distance={12}
              decay={1.5}
              castShadow
            />
          </group>
        )}
      </group>

      {/* Left Leg */}
      <group ref={leftLegRef} position={[-0.14, 0.62, 0]}>
        <mesh position={[0, -0.28, 0]} castShadow>
          <boxGeometry args={[0.24, 0.54, 0.26]} />
          <meshStandardMaterial color="#0e0e12" roughness={0.9} />
        </mesh>
        <mesh position={[0, -0.57, 0.03]} castShadow>
          <boxGeometry args={[0.25, 0.1, 0.32]} />
          <meshStandardMaterial color="#070709" roughness={0.8} />
        </mesh>
      </group>

      {/* Right Leg */}
      <group ref={rightLegRef} position={[0.14, 0.62, 0]}>
        <mesh position={[0, -0.28, 0]} castShadow>
          <boxGeometry args={[0.24, 0.54, 0.26]} />
          <meshStandardMaterial color="#0e0e12" roughness={0.9} />
        </mesh>
        <mesh position={[0, -0.57, 0.03]} castShadow>
          <boxGeometry args={[0.25, 0.1, 0.32]} />
          <meshStandardMaterial color="#070709" roughness={0.8} />
        </mesh>
      </group>
    </group>
  );
}
