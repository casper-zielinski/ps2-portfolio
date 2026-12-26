/** Szenenzeit in Sekunden. Steht still, wenn reduzierte Bewegung gewünscht ist. */
export const sceneTime = (elapsed: number) => (reducedMotion() ? 2 : elapsed);

export const reducedMotion = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches;
