"use client";

import { useFrame } from "@react-three/fiber";
import { PerspectiveCamera } from "three";

const FOV = 30;

/** Stellt die Kamera so ein, dass bei z = 0 eine Einheit einem Pixel entspricht. */
export function PixelCamera() {
  useFrame(({ camera, size }) => {
    const z = size.height / 2 / Math.tan((FOV * Math.PI) / 360);
    if (!(camera instanceof PerspectiveCamera) || camera.position.z === z)
      return;
    camera.fov = FOV;
    camera.near = 10;
    camera.far = 9000;
    camera.position.set(0, 0, z);
    camera.updateProjectionMatrix();
  });
  return null;
}
