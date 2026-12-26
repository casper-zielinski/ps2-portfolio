"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { AdditiveBlending, type Group, type Mesh } from "three";
import { glassMaterial } from "./glass";
import { glowTexture } from "./glow";
import { sceneTime } from "./motion";

const HOURS = Array.from({ length: 12 }, (_, i) => i + 1);

/** Systemkonfiguration: zwölf Glasstäbe, die aktuelle Stunde leuchtet. */
export function RodClock() {
  const ring = useRef<Group>(null);
  const rods = useRef<Group>(null);
  const idle = useMemo(() => glassMaterial("#2f8fff", 0.09), []);
  const lit = useMemo(() => glassMaterial("#9ff0ff", 0.6), []);

  useFrame(({ clock }) => {
    const time = sceneTime(clock.elapsedTime);
    const hour = new Date().getHours() % 12 || 12;
    ring.current?.rotation.set(
      Math.sin(time * 0.4) * 0.35,
      Math.cos(time * 0.33) * 0.45,
      0,
    );
    rods.current?.children.forEach((arm, i) => {
      const [rod] = arm.children;
      rod.rotation.y = time * 0.6 + i * 0.3;
      (rod as Mesh).material = i + 1 === hour ? lit : idle;
    });
  });

  return (
    <group ref={ring}>
      <sprite scale={0.7}>
        <spriteMaterial
          map={glowTexture()}
          blending={AdditiveBlending}
          depthWrite={false}
          transparent
          opacity={0.8}
        />
      </sprite>
      <group ref={rods}>
        {HOURS.map((hour) => (
          <group key={hour} rotation={[0, 0, (-hour * Math.PI) / 6]}>
            <mesh position={[0, 0.6, 0]} material={idle}>
              <boxGeometry args={[0.12, 0.44, 0.12]} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}
