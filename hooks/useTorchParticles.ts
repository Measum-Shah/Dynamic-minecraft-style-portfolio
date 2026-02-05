/**
 * Torch Particles Hook
 * Manages particle system for torch flame effects
 */

import { useEffect, useRef, useCallback } from "react";

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

interface UseTorchParticlesOptions {
  emitterX?: number;
  emitterY?: number;
  emissionRate?: number; // particles per frame
  maxParticles?: number;
}

const MAX_PARTICLES = 50;
const EMISSION_RATE = 2;
const GRAVITY = 0.1;

export function useTorchParticles(options?: UseTorchParticlesOptions) {
  const {
    emitterX = 0,
    emitterY = 0,
    emissionRate = EMISSION_RATE,
    maxParticles = MAX_PARTICLES,
  } = options || {};

  const particlesRef = useRef<Particle[]>([]);
  const frameCountRef = useRef(0);

  // Create particles
  const addParticles = useCallback(
    (count: number) => {
      for (let i = 0; i < count; i++) {
        if (particlesRef.current.length >= maxParticles) break;

        const angle = (Math.random() - 0.5) * Math.PI; // Spread upward
        const speed = 0.5 + Math.random() * 1.5;

        const colors = [
          "rgba(255, 255, 0, 0.8)", // bright yellow
          "rgba(255, 200, 0, 0.7)", // orange yellow
          "rgba(255, 165, 0, 0.6)", // orange
        ];

        const particle: Particle = {
          x: emitterX + (Math.random() - 0.5) * 4,
          y: emitterY + (Math.random() - 0.5) * 4,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.5, // bias upward
          life: 100 + Math.random() * 50,
          maxLife: 100 + Math.random() * 50,
          color: colors[Math.floor(Math.random() * colors.length)],
          size: 2 + Math.random() * 2,
        };

        particlesRef.current.push(particle);
      }
    },
    [emitterX, emitterY, maxParticles]
  );

  // Update particles
  const updateParticles = useCallback(() => {
    const particles = particlesRef.current;

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];

      p.x += p.vx;
      p.y += p.vy;
      p.vy += GRAVITY; // gravity
      p.life -= 1;

      if (p.life <= 0) {
        particles.splice(i, 1);
      }
    }
  }, []);

  // Animation loop
  useEffect(() => {
    const animationFrame = setInterval(() => {
      frameCountRef.current++;
      addParticles(emissionRate);
      updateParticles();
    }, 16); // ~60fps

    return () => clearInterval(animationFrame);
  }, [addParticles, emissionRate, updateParticles]);

  // Get particles with current opacity
  const getParticles = useCallback((): Array<Particle & { opacity: number }> => {
    return particlesRef.current.map((p) => ({
      ...p,
      opacity: p.life / p.maxLife,
    }));
  }, []);

  // Get glow radius based on particle count
  const getGlowRadius = useCallback((): number => {
    const count = particlesRef.current.length;
    return Math.min(100, 30 + count * 0.5);
  }, []);

  return {
    particles: getParticles(),
    glowRadius: getGlowRadius(),
    particleCount: particlesRef.current.length,
    updateEmitterPosition: (x: number, y: number) => {
      particlesRef.current.forEach((p) => {
        p.x += x - emitterX;
        p.y += y - emitterY;
      });
    },
  };
}
