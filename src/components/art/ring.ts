/* Copied from PrisXAI (src/lib/ring.ts): the maimai ring geometry the engraved plates use. Keep in step. */

/** maimai ring geometry: buttons 1–8 run clockwise, button 1 sits just right of 12 o'clock. */

export type Point = { x: number; y: number };

/** Clockwise angle from 12 o'clock to a button, in radians. */
export function buttonAngle(button: number): number {
  return ((22.5 + 45 * (button - 1)) * Math.PI) / 180;
}

export function onRing(center: Point, radius: number, button: number): Point {
  const a = buttonAngle(button);
  return { x: center.x + radius * Math.sin(a), y: center.y - radius * Math.cos(a) };
}


export function round(n: number): number {
  return Math.round(n * 100) / 100;
}
