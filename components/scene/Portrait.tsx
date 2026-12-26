"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Group } from "three";
import { glassMaterial } from "./glass";
import { sceneTime } from "./motion";
import { Slab } from "./shapes";
import { faceTexture } from "./textures";

// x, y, z, Größe
const cubes = [
  [-0.72, 0.62, -0.2, 0.3],
  [0.7, 0.55, -0.35, 0.24],
  [-0.78, -0.22, 0.1, 0.24],
  [0.72, -0.42, 0.1, 0.32],
  [-0.5, -0.78, -0.2, 0.2],
  [0.24, 0.85, -0.4, 0.18],
] as const;

/** Über mich: Porträt, umgeben von schwebenden Glaswürfeln. */
export function Portrait() {
  const face = useRef<Group>(null);
  const floating = useRef<Group>(null);
  const photo = useMemo(
    () =>
      faceTexture("/portrait.jpg", {
        width: 512,
        height: 748,
        background: "#ddd",
        cover: true,
      }),
    [],
  );
  const glass = useMemo(
    () => [glassMaterial("#35b6ff"), glassMaterial("#3b6cff")],
    [],
  );

  useFrame(({ clock }) => {
    const time = sceneTime(clock.elapsedTime);
    face.current?.rotation.set(
      Math.sin(time * 0.43) * 0.07,
      Math.sin(time * 0.6) * 0.42,
      0,
    );
    floating.current?.children.forEach((cube, i) => {
      cube.rotation.set(time * 0.3 + i, time * 0.4 + i * 2, 0);
      cube.position.y = cubes[i][1] + Math.sin(time + i) * 0.03;
    });
  });

  return (
    <>
      <group ref={face}>
        <Slab size={[0.74, 1.08, 0.05]} front={photo} color="#3d6fae" />
      </group>
      <group ref={floating}>
        {cubes.map(([x, y, z, size], i) => (
          <mesh
            key={i}
            position={[x, y, z]}
            scale={size}
            material={glass[i % 2]}
          >
            <boxGeometry />
          </mesh>
        ))}
      </group>
    </>
  );
}
