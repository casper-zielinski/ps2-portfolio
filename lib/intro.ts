/** Zeitplan des Intros in Sekunden. Bild, Titel und Ton richten sich danach. */
export const INTRO = {
  titleIn: 0.5,
  titleOut: 3.1,
  chord: 3.7,
  dive: 6.9,
  /** Schnitt ins Schwarze, ab hier übernimmt das Menü */
  end: 8.9,
} as const;

/** So lange schweben die Lichter nach dem Intro an ihren Platz im Menü. */
export const EMERGE_SECONDS = 1.5;

export const mix = (a: number, b: number, k: number) => a + (b - a) * k;

/** Weicher Übergang von 0 nach 1, während x von `from` nach `to` läuft. */
export function ease(from: number, to: number, x: number) {
  const k = Math.min(1, Math.max(0, (x - from) / (to - from)));
  return k * k * (3 - 2 * k);
}

export interface Block {
  x: number;
  z: number;
  /** Höhe der Oberseite */
  top: number;
  /** Helligkeit von 0 bis 1 */
  light: number;
}

/** Radius um die Mitte, der frei bleibt: hier taucht die Kamera ab. */
export const HOLE = 2.8;

/** Blockfeld. Wirkt zufällig, ist aber bei jedem Aufruf gleich. */
export function blockField(portrait: boolean): Block[] {
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const [columns, rows] = portrait ? [11, 22] : [20, 13];
  const midX = (columns - 1) / 2;
  const midZ = (rows - 1) / 2;
  const blocks: Block[] = [];

  for (let i = 0; i < columns; i++)
    for (let j = 0; j < rows; j++) {
      const x = i - midX;
      const z = j - midZ;
      const [pick, light, height] = [random(), random(), random()];
      // Schlucht quer durch die Mitte, zum Rand hin wird das Feld lückenhaft
      const canyon = Math.abs(portrait ? z : x) < 1;
      const edge = Math.max(Math.abs(x) / midX, Math.abs(z) / midZ);
      if (canyon ? pick < 0.4 : pick < 0.12 + 0.62 * edge ** 4) continue;
      if (Math.hypot(x, z) < HOLE) continue;
      blocks.push({
        x,
        z,
        top: canyon ? -4 - height * 3 : height * height * 4.2 - 0.6,
        light: 0.16 + light * light * 0.9,
      });
    }
  return blocks;
}
