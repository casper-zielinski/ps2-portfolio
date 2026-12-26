import { CanvasTexture } from "three";

type Stop = [offset: number, color: string];

const cache = new Map<string, CanvasTexture>();

function radial(name: string, stops: Stop[]) {
  const cached = cache.get(name);
  if (cached) return cached;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [offset, color] of stops) gradient.addColorStop(offset, color);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  const texture = new CanvasTexture(canvas);
  cache.set(name, texture);
  return texture;
}

/** Weicher blauer Lichtschein. */
export const glowTexture = () =>
  radial("glow", [
    [0, "#fff"],
    [0.1, "#d8f2ff"],
    [0.24, "rgba(60,160,255,.62)"],
    [0.55, "rgba(10,80,230,.2)"],
    [1, "rgba(0,20,120,0)"],
  ]);

/** Lichtpunkt mit hartem weißen Kern, für Intro und Menü. */
export const orbTexture = () =>
  radial("orb", [
    [0, "#fff"],
    [0.2, "#fff"],
    [0.27, "rgba(150,220,255,.85)"],
    [0.4, "rgba(30,130,235,.42)"],
    [0.68, "rgba(10,70,190,.13)"],
    [1, "rgba(0,20,90,0)"],
  ]);
