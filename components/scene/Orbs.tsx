"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { AdditiveBlending, type Group } from "three";
import { ORB_COUNT, orbPosition } from "@/lib/orbit";
import { glowTexture } from "./glow";
import { sceneTime } from "./motion";

const TRAIL = 11;
const RADIUS = 0.52;

/** Sieben Lichter mit Schweif auf einer kippenden Kreisbahn. */
export function Orbs() {
  const group = useRef<Group>(null);

  useFrame(({ clock }) => {
    const time = sceneTime(clock.elapsedTime);
    group.current?.children.forEach((sprite, n) => {
      const step = n % TRAIL;
      const p = orbPosition(Math.floor(n / TRAIL), time - step * 0.034);
      sprite.position.set(p.x * RADIUS, p.y * RADIUS, p.z * RADIUS);
    });
  });

  return (
    <group ref={group}>
      {Array.from({ length: ORB_COUNT * TRAIL }, (_, n) => {
        const step = n % TRAIL;
        const fade = 1 - step / TRAIL;
        return (
          <sprite key={n} scale={step ? 0.4 * (0.4 + 0.6 * fade) : 0.5}>
            <spriteMaterial
              map={glowTexture()}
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
