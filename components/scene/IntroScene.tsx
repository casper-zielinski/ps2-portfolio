"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { useConsole } from "@/lib/store";
import { createIntro } from "./intro";

/** Zeichnet das Intro, solange es eingehängt ist, und startet dessen Uhr. */
export function IntroScene() {
  const intro = useRef<ReturnType<typeof createIntro> | null>(null);

  useEffect(
    () => () => {
      intro.current?.dispose();
      intro.current = null;
    },
    [],
  );

  // Priorität 1 übernimmt das Rendern von React Three Fiber
  useFrame(({ gl, size }) => {
    const { introStart, startIntro } = useConsole.getState();
    const warm = intro.current !== null;
    intro.current ??= createIntro();
    const time =
      introStart === null ? 0 : (performance.now() - introStart) / 1000;
    intro.current.render(gl, size.width, size.height, time);
    // Das erste Bild übersetzt die Shader und dauert, erst danach geht es los
    if (introStart === null && warm) startIntro();
  }, 1);

  return null;
}
