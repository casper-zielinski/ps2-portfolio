"use client";

import { Canvas } from "@react-three/fiber";
import { Anchored } from "./Anchored";
import { CertificateIcons } from "./CertificateIcons";
import { Orbs } from "./Orbs";
import { PixelCamera } from "./PixelCamera";
import { Portrait } from "./Portrait";
import { ProjectIcons } from "./ProjectIcons";

/** Die einzige Canvas der Seite. Was sichtbar ist, bestimmen die HTML-Anker. */
export default function Scene() {
  return (
    <Canvas flat linear dpr={[1, 2]}>
      <PixelCamera />
      <ambientLight intensity={2} />
      <directionalLight position={[-0.5, 0.8, 1]} intensity={2.3} />
      <Anchored id="orbs" factor={0.62} max={340}>
        <Orbs />
      </Anchored>
      <Anchored id="portrait" factor={0.56} max={340}>
        <Portrait />
      </Anchored>
      <ProjectIcons />
      <CertificateIcons />
    </Canvas>
  );
}
