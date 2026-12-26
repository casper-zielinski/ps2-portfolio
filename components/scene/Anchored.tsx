"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";
import { getAnchor } from "@/lib/anchors";

/**
 * Zeichnet Kinder (etwa 1 Einheit groß) an der Position des HTML-Ankers.
 * Verschwindet der Anker, blendet die Gruppe durch Schrumpfen aus.
 */
export function Anchored({
  id,
  factor,
  max = 300,
  children,
}: {
  id: string;
  /** Größe relativ zur kürzeren Seite des Ankers */
  factor: number;
  max?: number;
  children: React.ReactNode;
}) {
  const ref = useRef<Group>(null);
  const shown = useRef(0);
  const last = useRef({ x: 0, y: 0, size: 0 });

  useFrame(({ size }, delta) => {
    const group = ref.current;
    if (!group) return;
    const box = getAnchor(id)?.getBoundingClientRect();
    const target = box ? 1 : 0;
    shown.current += (target - shown.current) * Math.min(1, delta * 6);
    if (box) {
      last.current = {
        x: box.left + box.width / 2 - size.width / 2,
        y: size.height / 2 - box.top - box.height / 2,
        size: Math.min(max, Math.min(box.width, box.height) * factor),
      };
    }
    group.visible = shown.current > 0.01;
    group.position.set(last.current.x, last.current.y, 0);
    group.scale.setScalar(Math.max(0.001, last.current.size * shown.current));
  });

  return (
    <group ref={ref} visible={false}>
      {children}
    </group>
  );
}
