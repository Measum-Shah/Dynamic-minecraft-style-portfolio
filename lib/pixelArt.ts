/**
 * Pixel Art Utilities
 * Functions for drawing pixel-art sprites and effects using Canvas 2D API
 */

export interface PixelColor {
  r: number;
  g: number;
  b: number;
  a?: number;
}

/**
 * Convert color object to CSS rgba string
 */
export function colorToString(color: PixelColor | string): string {
  if (typeof color === "string") return color;
  const a = color.a ?? 1;
  return `rgba(${color.r}, ${color.g}, ${color.b}, ${a})`;
}

/**
 * Draw a single pixel block
 */
export function drawPixel(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  color: PixelColor | string,
  size: number = 1
): void {
  ctx.fillStyle = colorToString(color);
  ctx.fillRect(x, y, size, size);
}

/**
 * Draw a sprite from a 2D array of pixels
 * spriteData: 2D array where each element is a color or null (transparent)
 */
export function drawSprite(
  ctx: CanvasRenderingContext2D,
  spriteData: (PixelColor | string | null)[][],
  x: number,
  y: number,
  scale: number = 1,
  alpha: number = 1
): void {
  ctx.globalAlpha = alpha;
  for (let row = 0; row < spriteData.length; row++) {
    for (let col = 0; col < spriteData[row].length; col++) {
      const color = spriteData[row][col];
      if (color !== null) {
        drawPixel(ctx, x + col * scale, y + row * scale, color, scale);
      }
    }
  }
  ctx.globalAlpha = 1;
}

/**
 * Create image data from a 2D pixel array
 */
export function createImageDataFromPixelArray(
  ctx: CanvasRenderingContext2D,
  pixels: (PixelColor | null)[][],
  width: number,
  height: number
): ImageData {
  const imageData = ctx.createImageData(width, height);
  const data = imageData.data;

  for (let row = 0; row < height; row++) {
    for (let col = 0; col < width; col++) {
      const pixelIndex = row * width + col;
      const colorIndex = pixelIndex * 4;

      const color = pixels[row]?.[col];
      if (color) {
        data[colorIndex] = color.r;
        data[colorIndex + 1] = color.g;
        data[colorIndex + 2] = color.b;
        data[colorIndex + 3] = (color.a ?? 1) * 255;
      } else {
        data[colorIndex] = 0;
        data[colorIndex + 1] = 0;
        data[colorIndex + 2] = 0;
        data[colorIndex + 3] = 0;
      }
    }
  }

  return imageData;
}

/**
 * Convert sprite data to a canvas data URL
 */
export function spriteToDataUrl(
  spriteData: (PixelColor | string | null)[][],
  scale: number = 1
): string {
  const height = spriteData.length;
  const width = spriteData[0]?.length || 0;

  const canvas = document.createElement("canvas");
  canvas.width = width * scale;
  canvas.height = height * scale;

  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not get canvas context");

  drawSprite(ctx, spriteData, 0, 0, scale);
  return canvas.toDataURL();
}

/**
 * Linear interpolation
 */
export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Ease-out cubic interpolation
 */
export function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Ease-in-out quadratic interpolation
 */
export function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}
