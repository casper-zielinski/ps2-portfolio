/** Übergeordneter Screen, `null` im Hauptmenü. Pfade ohne Sprache. */
export function parentPath(pathname: string): string | null {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 0) return null;
  return `/${parts.slice(0, -1).join("/")}`;
}

export type Direction = "up" | "down" | "left" | "right";

/**
 * Nächster Eintrag beim Drücken einer Richtungstaste.
 * Listen (columns = 1) laufen um, Raster stoppen oben und unten am Rand.
 */
export function nextIndex(
  current: number,
  length: number,
  direction: Direction,
  columns = 1,
): number {
  if (length === 0) return -1;
  if (current < 0) return 0;
  const sign = direction === "down" || direction === "right" ? 1 : -1;
  const vertical = direction === "up" || direction === "down";
  if (vertical && columns > 1) {
    const next = current + sign * columns;
    return next < 0 || next >= length ? current : next;
  }
  return (current + sign + length) % length;
}
