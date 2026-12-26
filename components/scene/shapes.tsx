"use client";

import type { Texture } from "three";

const Side = ({ index, color }: { index: number; color: string }) => (
  <meshPhongMaterial
    attach={`material-${index}`}
    color={color}
    shininess={60}
    specular="#555"
  />
);

const Face = ({ index, map }: { index: number; map: Texture }) => (
  <meshPhongMaterial
    attach={`material-${index}`}
    map={map}
    shininess={40}
    specular="#333"
  />
);

/** Quader mit Bild vorne und hinten, farbigen Kanten. */
export function Slab({
  size,
  front,
  back = front,
  color,
}: {
  size: [number, number, number];
  front: Texture;
  back?: Texture;
  color: string;
}) {
  return (
    <mesh>
      <boxGeometry args={size} />
      {[0, 1, 2, 3].map((i) => (
        <Side key={i} index={i} color={color} />
      ))}
      <Face index={4} map={front} />
      <Face index={5} map={back} />
    </mesh>
  );
}

/** Würfel mit demselben Bild auf allen Seiten. */
export function Cube({ size, map }: { size: number; map: Texture }) {
  return (
    <mesh>
      <boxGeometry args={[size, size, size]} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Face key={i} index={i} map={map} />
      ))}
    </mesh>
  );
}

/** Münze, Bild auf beiden Seiten. */
export function Coin({ map, color }: { map: Texture; color: string }) {
  return (
    <group rotation={[Math.PI / 2, 0, 0]}>
      <mesh rotation={[0, Math.PI / 2, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 0.13, 56]} />
        <Side index={0} color={color} />
        <Face index={1} map={map} />
        <Face index={2} map={map} />
      </mesh>
    </group>
  );
}
