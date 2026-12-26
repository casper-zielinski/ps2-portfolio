import { CanvasTexture } from "three";

let texture: CanvasTexture | undefined;

/** Weicher blauer Lichtpunkt, einmal gezeichnet und überall geteilt. */
export function glowTexture() {
  if (texture) return texture;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "#fff");
  g.addColorStop(0.1, "#d8f2ff");
  g.addColorStop(0.24, "rgba(60,160,255,.62)");
  g.addColorStop(0.55, "rgba(10,80,230,.2)");
  g.addColorStop(1, "rgba(0,20,120,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  texture = new CanvasTexture(canvas);
  return texture;
}
