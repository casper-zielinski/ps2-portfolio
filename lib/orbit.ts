export const ORB_COUNT = 7;

/** Abstand zwischen zwei Lichtern im Bogenmaß. Zieht sich zusammen und öffnet sich. */
export const chainGap = (time: number) =>
  0.05 + 0.42 * (0.5 - 0.5 * Math.cos(time * 0.62));

/**
 * Position eines Lichts (Radius 1). Alle sieben ziehen als Kette hintereinander
 * über eine leicht schwankende Kreisbahn. Bei time = 0 liegen sie eng zusammen.
 */
export function orbPosition(index: number, time: number) {
  const angle = -time * 1.55 + index * chainGap(time);
  const tiltX = Math.sin(time * 0.41) * 0.55;
  const tiltY = Math.cos(time * 0.33) * 0.5 - 0.2;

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
