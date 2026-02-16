"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useSceneStore } from "@/store/useSceneStore";
import { playPigeonCoo } from "@/lib/sound";

export function FlyingPigeon() {
  const pigeonFlightCount = useSceneStore((s) => s.pigeonFlightCount);
  const isMuted = useSceneStore((s) => s.isMuted);
  const audioUnlocked = useSceneStore((s) => s.audioUnlocked);

  const groupRef = useRef<THREE.Group>(null);
  const leftWingRef = useRef<THREE.Mesh>(null);
  const rightWingRef = useRef<THREE.Mesh>(null);
  const [isFlying, setIsFlying] = useState(false);
  const progressRef = useRef(0);

  useEffect(() => {
    if (pigeonFlightCount > 0) {
      progressRef.current = 0;
      setIsFlying(true);
      if (!isMuted && audioUnlocked) {
        playPigeonCoo();
      }
    }
  }, [pigeonFlightCount, isMuted, audioUnlocked]);

  useFrame((state, delta) => {
    if (!isFlying || !groupRef.current) return;

    progressRef.current += delta * 0.45;
    const p = Math.min(progressRef.current, 1);

    // Curved flight path from right-top parchment area into the center cave
    const x = THREE.MathUtils.lerp(2.4, 0, p) + Math.sin(p * Math.PI * 2) * 0.8;
    const y = THREE.MathUtils.lerp(2.6, 1.9, p) + Math.sin(p * Math.PI) * 0.7;
    const z = THREE.MathUtils.lerp(1.5, -4.4, p);

    groupRef.current.position.set(x, y, z);
    groupRef.current.rotation.y = Math.PI + Math.sin(p * Math.PI) * 0.35;

    // Wing flapping
    const flap = Math.sin(state.clock.elapsedTime * 24) * 0.7;
    if (leftWingRef.current) leftWingRef.current.rotation.z = flap;
    if (rightWingRef.current) rightWingRef.current.rotation.z = -flap;

    if (p >= 1) {
      setIsFlying(false);
    }
  });

  if (!isFlying) return null;

  return (
    <group ref={groupRef} position={[2.4, 2.6, 1.5]}>
      {/* Pigeon body */}
      <mesh>
        <boxGeometry args={[0.26, 0.22, 0.38]} />
        <meshStandardMaterial color="#9ca3af" roughness={0.8} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 0.16, 0.16]}>
        <boxGeometry args={[0.16, 0.16, 0.16]} />
        <meshStandardMaterial color="#6b7280" roughness={0.8} />
      </mesh>
      {/* Beak */}
      <mesh position={[0, 0.14, 0.27]}>
        <boxGeometry args={[0.06, 0.05, 0.08]} />
        <meshStandardMaterial color="#f59e0b" />
      </mesh>
      {/* Wings */}
      <mesh ref={leftWingRef} position={[-0.22, 0.06, 0]}>
        <boxGeometry args={[0.28, 0.04, 0.24]} />
        <meshStandardMaterial color="#d1d5db" />
      </mesh>
      <mesh ref={rightWingRef} position={[0.22, 0.06, 0]}>
        <boxGeometry args={[0.28, 0.04, 0.24]} />
        <meshStandardMaterial color="#d1d5db" />
      </mesh>
      {/* Attached white letter scroll */}
      <mesh position={[0, -0.18, 0]}>
        <boxGeometry args={[0.22, 0.14, 0.04]} />
        <meshStandardMaterial color="#fef3c7" emissive="#fef3c7" emissiveIntensity={0.25} />
      </mesh>
    </group>
  );
}
