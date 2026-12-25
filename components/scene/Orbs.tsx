"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { AdditiveBlending, CanvasTexture, type Group } from "three";
import { ORB_COUNT, orbPosition } from "@/lib/orbit";

const TRAIL = 11;

function glowTexture() {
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
  return new CanvasTexture(canvas);
}

/** Hauptmenü: sieben Lichter mit Schweif. */
export function Orbs({ visible }: { visible: boolean }) {
  const group = useRef<Group>(null);
  const map = useMemo(() => glowTexture(), []);
  const viewport = useThree((s) => s.viewport);
  const calm = useMemo(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );
  const wide = viewport.aspect > 1;

  useFrame(({ clock }) => {
    const time = calm ? 2 : clock.elapsedTime;
    group.current?.children.forEach((sprite, n) => {
      const orb = Math.floor(n / TRAIL);
      const { x, y, z } = orbPosition(orb, time - (n % TRAIL) * 0.034);
      sprite.position.set(x, y, z);
    });
  });

  return (
    <group
      ref={group}
      visible={visible}
      position={
        wide ? [-viewport.width / 4.5, 0, 0] : [0, viewport.height / 5, 0]
      }
    >
      {Array.from({ length: ORB_COUNT * TRAIL }, (_, n) => {
        const step = n % TRAIL;
        const fade = 1 - step / TRAIL;
        return (
          <sprite key={n} scale={step ? 0.75 * (0.4 + 0.6 * fade) : 0.95}>
            <spriteMaterial
              map={map}
              blending={AdditiveBlending}
              depthWrite={false}
              transparent
              opacity={fade ** 2 * (step ? 0.2 : 1)}
            />
          </sprite>
        );
      })}
    </group>
  );
}
