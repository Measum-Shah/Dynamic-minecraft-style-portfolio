/**
 * Pigeon Sprite Generator
 * Generates pixel-art pigeon with animated wings and letter
 */

import { PixelColor, spriteToDataUrl } from "./pixelArt";

const GRAY = { r: 128, g: 128, b: 128 };
const DARK_GRAY = { r: 80, g: 80, b: 80 };
const WHITE = { r: 255, g: 255, b: 255 };
const RED = { r: 220, g: 60, b: 60 };
const LETTER_WHITE = { r: 240, g: 240, b: 240 };
const BLACK = { r: 0, g: 0, b: 0 };

type SpriteFrame = (PixelColor | string | null)[][];

/**
 * Create a pigeon frame with animation
 * Dimensions: 48x36 pixels
 */
function createPigeonFrame(frameIndex: number): SpriteFrame {
  const frame: SpriteFrame = Array(36)
    .fill(null)
    .map(() => Array(48).fill(null));

  // Body (center)
  const bodyX = 18;
  const bodyY = 12;
  const bodyW = 12;
  const bodyH = 10;

  // Body shape (rounded)
  for (let y = bodyY; y < bodyY + bodyH; y++) {
    for (let x = bodyX; x < bodyX + bodyW; x++) {
      frame[y][x] = GRAY;
    }
  }

  // Head
  const headX = bodyX + 8;
  const headY = bodyY - 4;
  const headW = 6;
  const headH = 6;

  for (let y = headY; y < headY + headH; y++) {
    for (let x = headX; x < headX + headW; x++) {
      frame[y][x] = GRAY;
    }
  }

  // Eye
  frame[headY + 2][headX + 4] = RED;
  frame[headY + 2][headX + 5] = RED;

  // Beak
  frame[headY + 3][headX + 5] = DARK_GRAY;
  frame[headY + 3][headX + 6] = DARK_GRAY;

  // Wings (animated)
  const wingY = bodyY + 2;
  const wingH = 6;

  // Left wing
  const leftWingX = bodyX - 4;
  if (frameIndex % 2 === 0) {
    // Wing down
    for (let y = wingY; y < wingY + wingH; y++) {
      for (let x = 0; x < 4; x++) {
        const px = leftWingX + x;
        if (px >= 0 && px < 48) {
          frame[y + (x > 2 ? 1 : 0)][px] = DARK_GRAY;
        }
      }
    }
  } else {
    // Wing up (more extended)
    for (let y = wingY - 2; y < wingY + wingH; y++) {
      for (let x = 0; x < 5; x++) {
        const px = leftWingX + x;
        if (px >= 0 && px < 48 && y >= 0 && y < 36) {
          frame[y][px] = DARK_GRAY;
        }
      }
    }
  }

  // Right wing
  const rightWingX = bodyX + bodyW;
  if (frameIndex % 2 === 0) {
    // Wing down
    for (let y = wingY; y < wingY + wingH; y++) {
      for (let x = 0; x < 4; x++) {
        const px = rightWingX + x;
        if (px < 48) {
          frame[y + (x < 2 ? 1 : 0)][px] = DARK_GRAY;
        }
      }
    }
  } else {
    // Wing up (more extended)
    for (let y = wingY - 2; y < wingY + wingH; y++) {
      for (let x = 0; x < 5; x++) {
        const px = rightWingX + x;
        if (px < 48 && y >= 0 && y < 36) {
          frame[y][px] = DARK_GRAY;
        }
      }
    }
  }

  // Legs
  const legY = bodyY + bodyH;
  frame[legY][bodyX + 3] = RED;
  frame[legY][bodyX + 8] = RED;

  // Letter attached to back
  const letterX = bodyX - 6;
  const letterY = bodyY + 2;
  const letterW = 4;
  const letterH = 5;

  // Letter envelope
  for (let y = letterY; y < letterY + letterH; y++) {
    for (let x = letterX; x < letterX + letterW; x++) {
      if (x >= 0 && x < 48) {
        if (y === letterY || y === letterY + letterH - 1) {
          // Top and bottom
          frame[y][x] = LETTER_WHITE;
        } else if (x === letterX || x === letterX + letterW - 1) {
          // Sides
          frame[y][x] = LETTER_WHITE;
        }
      }
    }
  }

  // Letter flap
  frame[letterY + 1][letterX + 1] = RED;
  frame[letterY + 1][letterX + 2] = RED;

  return frame;
}

/**
 * Generate pigeon animation frames
 */
function generatePigeonFrames(): SpriteFrame[] {
  return [0, 1, 2, 1].map((i) => createPigeonFrame(i));
}

/**
 * Generate pigeon sprites
 */
export function generatePigeonSprites(): string[] {
  const frames = generatePigeonFrames();
  return frames.map((frame) => spriteToDataUrl(frame, 2));
}

/**
 * Cache pigeon sprites
 */
let cachedPigeonSprites: string[] | null = null;

export function getPigeonSprites(): string[] {
  if (!cachedPigeonSprites) {
    cachedPigeonSprites = generatePigeonSprites();
  }
  return cachedPigeonSprites;
}
