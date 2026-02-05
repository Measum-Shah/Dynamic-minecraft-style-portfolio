/**
 * Torch Sprite Generator
 * Generates flickering torch animation frames
 */

import { PixelColor, spriteToDataUrl } from "./pixelArt";

const WOOD = { r: 101, g: 67, b: 33 };
const FLAME_BRIGHT = { r: 255, g: 255, b: 0 };
const FLAME_ORANGE = { r: 255, g: 165, b: 0 };
const FLAME_RED = { r: 255, g: 69, b: 0 };
const FLAME_DARK = { r: 200, g: 100, b: 0 };

type SpriteFrame = (PixelColor | string | null)[][];

/**
 * Create a single torch frame
 * Torch dimensions: 16x24 pixels
 */
function createTorchFrame(frameIndex: number): SpriteFrame {
  const frame: SpriteFrame = Array(24)
    .fill(null)
    .map(() => Array(16).fill(null));

  // Torch stick (bottom)
  const stickX = 6;
  const stickY = 12;
  const stickW = 4;
  const stickH = 12;

  for (let y = stickY; y < stickY + stickH; y++) {
    for (let x = stickX; x < stickX + stickW; x++) {
      frame[y][x] = WOOD;
    }
  }

  // Flame (top, flickering)
  const flameBaseX = 4;
  const flameBaseY = 2;

  // Create flickering effect based on frame
  const flicker = frameIndex % 3;
  const flameHeight = 8 + flicker * 2;

  // Main flame shape (wider at base, narrower at top)
  for (let y = 0; y < flameHeight; y++) {
    const width = Math.max(2, 6 - Math.floor(y * 1.2));
    const x = flameBaseX + (6 - width) / 2;

    for (let xx = 0; xx < width; xx++) {
      const posX = Math.floor(x + xx);
      if (posX >= 0 && posX < 16) {
        // Color transitions from yellow at base to red at tip
        const colorFraction = y / flameHeight;

        let color: PixelColor;
        if (colorFraction < 0.3) {
          color = FLAME_BRIGHT;
        } else if (colorFraction < 0.6) {
          color = FLAME_ORANGE;
        } else {
          color = FLAME_RED;
        }

        // Add some randomness to edges
        if (xx === 0 || xx === width - 1) {
          if (frameIndex % 2 === 0) continue; // Skip edges randomly for flicker
        }

        frame[flameBaseY + y][posX] = color;
      }
    }
  }

  // Bright core in center
  const coreX = 7;
  for (let y = 0; y < Math.min(4, flameHeight); y++) {
    frame[flameBaseY + y][coreX] = FLAME_BRIGHT;
    if (coreX + 1 < 16) {
      frame[flameBaseY + y][coreX + 1] = FLAME_BRIGHT;
    }
  }

  return frame;
}

/**
 * Generate all torch animation frames
 */
function generateTorchFrames(): SpriteFrame[] {
  return [0, 1, 2, 3].map((i) => createTorchFrame(i));
}

/**
 * Generate torch sprite sheet
 */
export function generateTorchSprites(): string[] {
  const frames = generateTorchFrames();
  return frames.map((frame) => spriteToDataUrl(frame, 2));
}

/**
 * Cache torch sprites
 */
let cachedTorchSprites: string[] | null = null;

export function getTorchSprites(): string[] {
  if (!cachedTorchSprites) {
    cachedTorchSprites = generateTorchSprites();
  }
  return cachedTorchSprites;
}
