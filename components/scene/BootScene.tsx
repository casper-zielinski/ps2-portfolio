"use client";

import { createPortal, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import {
  AdditiveBlending,
  BoxGeometry,
  Color,
  EdgesGeometry,
  FogExp2,
  PerspectiveCamera,
  Scene,
  type Group,
} from "three";
import { certificates } from "@/content/certificates";
import { projects } from "@/content/projects";
import { BOOT_SECONDS, useConsole } from "@/lib/store";
import { glowTexture } from "./glow";
import { sceneTime } from "./motion";

// Ein Turm pro Spielstand: Projekte wachsen mit ihrem Tech-Stack
const heights = [
  ...projects.map((p) => p.tech.length * 0.62),
  ...certificates.map((_, i) => 1.6 + ((i * 7) % 5) * 0.27),
];

const towers = heights.map((height, i) => {
  const angle = i * 2.4;
  const radius = 2.1 + i * 0.62;
  return {
    height,
    x: Math.cos(angle) * radius,
    z: Math.sin(angle) * radius,
  };
});

const mist = Array.from({ length: 9 }, (_, i) => ({
  position: [
    Math.cos(i * 2) * i * 0.7,
    1 + (i % 3) * 0.8,
    Math.sin(i * 2) * i * 0.7,
  ] as const,
  scale: 9 + (i % 3) * 3,
}));

const Glow = (props: {
  opacity: number;
  color?: string;
  scale: number;
  position?: readonly [number, number, number];
}) => (
  <sprite
    scale={props.scale}
    position={props.position as [number, number, number]}
  >
    <spriteMaterial
      map={glowTexture()}
      color={props.color ?? "#fff"}
      opacity={props.opacity}
      blending={AdditiveBlending}
      depthWrite={false}
      transparent
    />
  </sprite>
);

function Tower({ height, x, z }: (typeof towers)[number]) {
  const edges = useMemo(
    () => new EdgesGeometry(new BoxGeometry(1, height, 1)),
    [height],
  );
  return (
    <group position={[x, height / 2, z]}>
      <mesh>
        <boxGeometry args={[1, height, 1]} />
        <meshPhongMaterial color="#9fb4d8" shininess={80} specular="#6688bb" />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color="#9fd4ff" transparent opacity={0.45} />
      </lineSegments>
    </group>
  );
}

/** Startbild. Zeichnet eine eigene Szene, solange es eingehängt ist. */
export function BootScene() {
  const phase = useConsole((s) => s.phase);
  const lights = useRef<Group>(null);
  const startedAt = useRef<number | null>(null);
  const eye = useRef(new PerspectiveCamera(50, 1, 0.1, 200));
  const scene = useMemo(() => {
    const scene = new Scene();
    scene.background = new Color("#061433");
    scene.fog = new FogExp2("#061433", 0.05);
    return scene;
  }, []);

  // Priorität 1 übernimmt das Rendern von React Three Fiber
  useFrame(({ gl, clock, size }) => {
    const time = sceneTime(clock.elapsedTime);
    if (phase === "boot") startedAt.current ??= clock.elapsedTime;
    const linear =
      startedAt.current === null
        ? 0
        : Math.min(1, (clock.elapsedTime - startedAt.current) / BOOT_SECONDS);
    const dive = linear * linear * (3 - 2 * linear);
    const angle = time * 0.09 + dive * 1.6;
    const distance = 11 - dive * 9.6;

    const camera = eye.current;
    camera.aspect = size.width / size.height;
    camera.fov = camera.aspect < 1 ? 70 : 50;
    camera.updateProjectionMatrix();
    camera.position.set(
      Math.cos(angle) * distance,
      6.6 + dive * 9,
      Math.sin(angle) * distance,
    );
    camera.lookAt(0, -0.3 + dive * 0.3, 0);

    lights.current?.children.forEach((light, i) => {
      const a = time * 0.7 + i * 1.26;
      const radius = 3 + i * 0.5;
      light.position.set(
        Math.cos(a) * radius,
        1.6 + Math.sin(time + i) * 1.1,
        Math.sin(a) * radius,
      );
    });
    gl.render(scene, camera);
  }, 1);

  return createPortal(
    <>
      <ambientLight color="#3a5a9a" intensity={1.6} />
      <pointLight
        color="#6db4ff"
        position={[0, 3, 0]}
        intensity={6}
        distance={30}
        decay={0}
      />
      <directionalLight color="#88aaff" position={[-1, 2, 1]} intensity={1.6} />
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[200, 200]} />
        <meshPhongMaterial color="#0a1836" shininess={10} />
      </mesh>
      {towers.map((tower, i) => (
        <Tower key={i} {...tower} />
      ))}
      {mist.map((m, i) => (
        <Glow key={i} opacity={0.2} color="#4a8cff" {...m} />
      ))}
      <group ref={lights}>
        {[0, 1, 2, 3, 4].map((i) => (
          <Glow key={i} opacity={0.9} scale={0.7} />
        ))}
      </group>
    </>,
    scene,
  );
}
