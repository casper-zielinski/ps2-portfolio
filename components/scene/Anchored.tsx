"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";
import { getAnchor } from "@/lib/anchors";
import { ease, EMERGE_SECONDS, mix } from "@/lib/intro";
import { useConsole } from "@/lib/store";
import { reducedMotion } from "./motion";

/** 0 direkt nach dem Intro, 1 sobald die Gruppe an ihrem Platz ist. */
function emerged() {
  const { bootedAt } = useConsole.getState();
  if (bootedAt === null || reducedMotion()) return 1;
  return ease(0, EMERGE_SECONDS, (performance.now() - bootedAt) / 1000);
}

/**
 * Zeichnet Kinder (etwa 1 Einheit groß) an der Position des HTML-Ankers.
 * Verschwindet der Anker, blendet die Gruppe durch Schrumpfen aus.
 */
export function Anchored({
  id,
  factor,
  max = 300,
  emerge = false,
  children,
}: {
  id: string;
  /** Größe relativ zur kürzeren Seite des Ankers */
  factor: number;
  max?: number;
  /** Kommt nach dem Intro als kleiner Punkt aus der Bildmitte */
  emerge?: boolean;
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
    const arrival = emerge ? emerged() : 1;
    if (box && arrival < 1) shown.current = 1;
    group.visible = shown.current > 0.01;
    group.position.set(last.current.x * arrival, last.current.y * arrival, 0);
    group.scale.setScalar(
      Math.max(0.001, last.current.size * shown.current * mix(0.3, 1, arrival)),
    );
  });

  return (
    <group ref={ref} visible={false}>
      {children}
    </group>
  );
}
