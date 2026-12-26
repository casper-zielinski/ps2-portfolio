"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { AdditiveBlending, type Group, type Sprite } from "three";
import { getAnchor } from "@/lib/anchors";
import { glowTexture } from "./glow";
import { reducedMotion, sceneTime } from "./motion";

const GRID = { factor: 0.8, max: 185 };
const DETAIL = { factor: 0.6, max: 300 };
const TURN = Math.PI * 2;

/**
 * Spielstand-Icon. Im Raster dreht sich nur das ausgewählte, auf der
 * Detailseite fliegt dasselbe Objekt an die große Bühne.
 */
export function SaveIcon({
  id,
  index,
  children,
}: {
  id: string;
  index: number;
  children: React.ReactNode;
}) {
  const root = useRef<Group>(null);
  const spin = useRef<Group>(null);
  const glow = useRef<Sprite>(null);
  const state = useRef({ shown: 0, x: 0, y: 0, size: 1, active: 0, angle: 0 });

  useFrame(({ size, clock }, rawDelta) => {
    if (!root.current || !spin.current || !glow.current) return;
    const s = state.current;
    const delta = Math.min(0.05, rawDelta);
    const ease = Math.min(1, delta * 7);
    const anchor = getAnchor(`icon:${id}`);
    const entry = anchor?.closest("a");
    let selected = false;

    if (anchor) {
      const box = anchor.getBoundingClientRect();
      const { factor, max } = entry ? GRID : DETAIL;
      const x = box.left + box.width / 2 - size.width / 2;
      const y = size.height / 2 - box.top - box.height / 2;
      const scale = Math.min(max, Math.min(box.width, box.height) * factor);
      // Neu eingeblendet: direkt an die Position, sonst weich hinfliegen
      const jump = s.shown < 0.02 ? 1 : ease;
      s.x += (x - s.x) * jump;
      s.y += (y - s.y) * jump;
      s.size += (scale - s.size) * jump;
      selected = !entry || entry === document.activeElement;
    }
    s.shown += ((anchor ? 1 : 0) - s.shown) * ease;
    s.active += ((selected ? 1 : 0) - s.active) * ease;

    if (selected) {
      s.angle = (s.angle + (reducedMotion() ? 0 : delta * 1.15)) % TURN;
    } else {
      // auf kürzestem Weg zurück nach vorne drehen
      if (s.angle > Math.PI) s.angle -= TURN;
      s.angle *= 1 - ease * 0.6;
    }

    const time = sceneTime(clock.elapsedTime);
    root.current.visible = s.shown > 0.01;
    root.current.position.set(
      s.x,
      s.y + Math.sin(time * 1.7 + index) * s.size * 0.03,
      0,
    );
    root.current.scale.setScalar(
      Math.max(0.001, s.size * s.shown * (1 + s.active * 0.14)),
    );
    spin.current.rotation.set(0.16, s.angle - 0.38, 0);
    glow.current.material.opacity = s.active * 0.6;
  });

  return (
    <group ref={root} visible={false}>
      <sprite ref={glow} position={[0, -0.5, -0.6]} scale={[1.8, 0.6, 1]}>
        <spriteMaterial
          map={glowTexture()}
          blending={AdditiveBlending}
          depthWrite={false}
          transparent
          opacity={0}
        />
      </sprite>
      <group ref={spin}>{children}</group>
    </group>
  );
}
