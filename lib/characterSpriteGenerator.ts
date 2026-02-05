/**
 * Character Sprite Generator
 * Generates pixel-art Measum character sprites programmatically
 */

import { PixelColor, spriteToDataUrl } from "./pixelArt";

// Color palette
const SKIN = { r: 219, g: 177, b: 139 };
const DARK_BROWN = { r: 101, g: 67, b: 33 };
const SHIRT_DARK = { r: 44, g: 44, b: 44 };
const PANTS = { r: 32, g: 32, b: 60 };
const FLAME_ORANGE = { r: 255, g: 165, b: 0 };
const FLAME_YELLOW = { r: 255, g: 255, b: 0 };
const WHITE = { r: 255, g: 255, b: 255 };

type SpriteFrame = (PixelColor | string | null)[][];

/**
 * Create a single character frame
 * width: 32, height: 48 (Minecraft-style proportions)
 */
function createCharacterFrame(frameIndex: number): SpriteFrame {
  const frame: SpriteFrame = Array(48)
    .fill(null)
    .map(() => Array(32).fill(null));

  // Head (top 12 rows, center)
  const headX = 12;
  const headY = 2;
  const headW = 8;
  const headH = 10;

  // Skin tone head
  for (let y = headY; y < headY + headH; y++) {
    for (let x = headX; x < headX + headW; x++) {
      frame[y][x] = SKIN;
    }
  }

  // Eyes
  frame[headY + 2][headX + 1] = WHITE;
  frame[headY + 2][headX + 2] = WHITE;
  frame[headY + 2][headX + 5] = WHITE;
  frame[headY + 2][headX + 6] = WHITE;

  // Pupils (animated based on frame)
  const pupilOffset = frameIndex % 2;
  frame[headY + 3][headX + 2 + pupilOffset] = DARK_BROWN;
  frame[headY + 3][headX + 5 + pupilOffset] = DARK_BROWN;

  // Body (12 rows)
  const bodyX = 11;
  const bodyY = 12;
  const bodyW = 10;
  const bodyH = 12;

  // Shirt (dark)
  for (let y = bodyY; y < bodyY + 8; y++) {
    for (let x = bodyX; x < bodyX + bodyW; x++) {
      frame[y][x] = SHIRT_DARK;
    }
  }

  // Arms
  const armY = bodyY + 2;
  const armH = 6;

  // Left arm
  for (let y = armY; y < armY + armH; y++) {
    frame[y][bodyX - 2] = SKIN;
    frame[y][bodyX - 1] = SKIN;
  }

  // Right arm with torch
  for (let y = armY; y < armY + armH; y++) {
    frame[y][bodyX + bodyW] = SKIN;
    frame[y][bodyX + bodyW + 1] = SKIN;
  }

  // Draw torch in right hand
  const torchX = bodyX + bodyW + 2;
  const torchY = armY + 1;

  // Torch stick (brown)
  frame[torchY][torchX] = DARK_BROWN;
  frame[torchY + 1][torchX] = DARK_BROWN;

  // Flame
  frame[torchY - 1][torchX] = FLAME_YELLOW;
  frame[torchY - 1][torchX + 1] = FLAME_ORANGE;
  frame[torchY][torchX + 1] = FLAME_ORANGE;

  // Pants
  for (let y = bodyY + 8; y < bodyY + bodyH; y++) {
    for (let x = bodyX; x < bodyX + bodyW; x++) {
      frame[y][x] = PANTS;
    }
  }

  // Legs
  const legY = bodyY + bodyH;
  const legH = 8;

  // Left leg
  for (let y = legY; y < legY + legH; y++) {
    frame[y][bodyX + 1] = PANTS;
    frame[y][bodyX + 2] = PANTS;
  }

  // Right leg
  for (let y = legY; y < legY + legH; y++) {
    frame[y][bodyX + 6] = PANTS;
    frame[y][bodyX + 7] = PANTS;
  }

  // Shoes (dark)
  for (let x = bodyX + 1; x < bodyX + 9; x++) {
    frame[legY + legH - 1][x] = DARK_BROWN;
  }

  return frame;
}

/**
 * Generate idle animation frames
 */
function generateIdleFrames(): SpriteFrame[] {
  return [0, 1, 2, 1].map((i) => createCharacterFrame(i));
}

/**
 * Generate walk animation frames
 */
function generateWalkFrames(): SpriteFrame[] {
  // Create 4 walking frames with leg movement
  const frames: SpriteFrame[] = [];

  for (let i = 0; i < 4; i++) {
    const frame = createCharacterFrame(i);

    // Animate legs
    const legY = 24; // body + height
    const legOffset = i < 2 ? 1 : 0;

    // Create leg animation by modifying the base frame
    const animatedFrame = frame.map((row) => [...row]);

    // Add slight body bob
    if (i === 0 || i === 2) {
      // Body moves up slightly on these frames
      for (let y = 11; y < 36; y++) {
        for (let x = 0; x < 32; x++) {
          if (animatedFrame[y + 1][x]) {
            animatedFrame[y][x] = animatedFrame[y + 1][x];
            animatedFrame[y + 1][x] = null;
          }
        }
      }
    }

    frames.push(animatedFrame);
  }

  return frames;
}

/**
 * Generate all character sprite sheets
 */
export function generateCharacterSprites(): {
  idle: string[];
  walkLeft: string[];
  walkRight: string[];
} {
  const idleFrames = generateIdleFrames();
  const walkFrames = generateWalkFrames();

  return {
    idle: idleFrames.map((frame) => spriteToDataUrl(frame, 2)),
    walkLeft: walkFrames.map((frame) => spriteToDataUrl(frame, 2)),
    walkRight: walkFrames.map((frame) => {
      // Flip frame horizontally for right walking
      const flipped = frame.map((row) => [...row].reverse());
      return spriteToDataUrl(flipped, 2);
    }),
  };
}

/**
 * Cache sprite sheets to avoid regeneration
 */
let cachedSprites: ReturnType<typeof generateCharacterSprites> | null = null;

export function getCharacterSprites(): ReturnType<typeof generateCharacterSprites> {
  if (!cachedSprites) {
    cachedSprites = generateCharacterSprites();
  }
  return cachedSprites;
}
