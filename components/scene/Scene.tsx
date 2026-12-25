"use client";

import { Canvas } from "@react-three/fiber";
import { usePathname } from "@/i18n/navigation";
import { Orbs } from "./Orbs";

export default function Scene() {
  const pathname = usePathname();
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 6], fov: 45 }}>
      <Orbs visible={pathname === "/"} />
    </Canvas>
  );
}
