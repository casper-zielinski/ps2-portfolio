"use client";

import "./console";
import { Canvas } from "@react-three/fiber";
import { useConsole } from "@/lib/store";
import { Anchored } from "./Anchored";
import { CertificateIcons } from "./CertificateIcons";
import { IntroScene } from "./IntroScene";
import { Orbs } from "./Orbs";
import { PixelCamera } from "./PixelCamera";
import { Portrait } from "./Portrait";
import { ProjectIcons } from "./ProjectIcons";
import { RodClock } from "./RodClock";

/** Die einzige Canvas der Seite. Was sichtbar ist, bestimmen die HTML-Anker. */
export default function Scene() {
  const booting = useConsole((s) => s.phase !== "ready");
  return (
    <Canvas flat linear legacy dpr={[1, 2]}>
      <PixelCamera />
      <ambientLight intensity={2} />
      <directionalLight position={[-0.5, 0.8, 1]} intensity={2.3} />
      <Anchored id="orbs" factor={0.7} max={310} emerge>
        <Orbs />
      </Anchored>
      <Anchored id="portrait" factor={0.56} max={340}>
        <Portrait />
      </Anchored>
      <Anchored id="clock" factor={0.44} max={300}>
        <RodClock />
      </Anchored>
      <ProjectIcons />
      <CertificateIcons />
      {booting && <IntroScene />}
    </Canvas>
  );
}
