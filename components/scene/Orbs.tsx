"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { AdditiveBlending, type Group } from "three";
import { ORB_COUNT, orbPosition } from "@/lib/orbit";
import { useConsole } from "@/lib/store";
import { orbTexture } from "./glow";
import { reducedMotion } from "./motion";

const TRAIL = 7;
const RADIUS = 0.5;
const STILL = 3.4;

/** Sieben Lichter, die als Kette kreisen. Nach dem Intro öffnet sie sich gerade. */
export function Orbs() {
  const group = useRef<Group>(null);

  useFrame(() => {
    const { bootedAt } = useConsole.getState();
    const time = reducedMotion()
      ? STILL
      : (performance.now() - (bootedAt ?? 0)) / 1000;
    group.current?.children.forEach((sprite, n) => {
      const step = n % TRAIL;
      const p = orbPosition(Math.floor(n / TRAIL), time - step * 0.03);
      sprite.position.set(p.x * RADIUS, p.y * RADIUS, p.z * RADIUS);
    });
  });

  return (
    <group ref={group}>
      {Array.from({ length: ORB_COUNT * TRAIL }, (_, n) => {
        const step = n % TRAIL;
        const fade = 1 - step / TRAIL;
        return (
          <sprite key={n} scale={step ? 0.17 + 0.17 * fade : 0.4}>
            <spriteMaterial
              map={orbTexture()}
              blending={AdditiveBlending}
              depthWrite={false}
              transparent
              opacity={fade ** 2 * (step ? 0.16 : 1)}
            />
          </sprite>
        );
      })}
    </group>
  );
}
