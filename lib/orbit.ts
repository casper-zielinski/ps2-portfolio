export const ORB_COUNT = 7;

/** Position eines Lichts auf der langsam kippenden Kreisbahn (Radius 1). */
export function orbPosition(index: number, time: number) {
  const spread = 0.86 + 0.14 * Math.sin(time * 0.45);
  const angle = time * 1.5 + index * ((Math.PI * 2) / ORB_COUNT) * spread;
  const tiltX = Math.sin(time * 0.5) * 1.05;
  const tiltY = Math.cos(time * 0.37) * 0.9;

  const x = Math.cos(angle);
  const y = Math.sin(angle);
  // erst um Y, dann um X kippen (z startet bei 0)
  const z = -x * Math.sin(tiltY);
  return {
    x: x * Math.cos(tiltY),
    y: y * Math.cos(tiltX) - z * Math.sin(tiltX),
    z: y * Math.sin(tiltX) + z * Math.cos(tiltX),
  };
}
