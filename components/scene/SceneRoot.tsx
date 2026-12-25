"use client";

import dynamic from "next/dynamic";

// three.js erst im Browser laden, das HTML bleibt ohne 3D voll nutzbar
const Scene = dynamic(() => import("./Scene"), { ssr: false });

export function SceneRoot() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0">
      <Scene />
    </div>
  );
}
