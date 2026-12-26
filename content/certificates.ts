// Statische Zertifikatsdaten. Texte liegen in messages/*.json unter certificates.items.<key>.
export const certificateKeys = [
  "aiFluencyForBuilders",
  "claudeCode101",
  "claudeCodeInAction",
  "ecdlStandard",
  "googleDeveloperProgram",
] as const;
export type CertificateKey = (typeof certificateKeys)[number];

export interface Certificate {
  key: CertificateKey;
  slug: string;
  /** Farben und Maße der 3D-Karte */
  card: {
    face: string;
    edge: string;
    size: [number, number];
    padding?: number;
  };
  image: string;
  /** ISO-Datum */
  issued?: string;
  link?: string;
}

const academy = "https://academy.claude.com/badges";

export const certificates: Certificate[] = [
  {
    key: "aiFluencyForBuilders",
    slug: "ai-fluency-for-builders",
    card: { face: "#d97757", edge: "#a84f33", size: [1.06, 0.73] },
    image: "/certs/fluency.jpg",
    issued: "2026-10-01",
    link: `${academy}/20c1c73c-9e8c-43d5-910e-37980ffdfd0c`,
  },
  {
    key: "claudeCode101",
    slug: "claude-code-101",
    card: { face: "#d97757", edge: "#a84f33", size: [1.06, 0.73] },
    image: "/certs/cc101.jpg",
    issued: "2026-10-16",
    link: `${academy}/b3988b5f-1189-4b5e-9aca-72908f8e6f76`,
  },
  {
    key: "claudeCodeInAction",
    slug: "claude-code-in-action",
    card: { face: "#629a87", edge: "#3f7061", size: [1.06, 0.73] },
    image: "/certs/ccaction.jpg",
    issued: "2026-11-12",
    link: `${academy}/e6f37538-0f29-4437-9c31-5bc213234ca8`,
  },
  // Bild ist zugeschnitten, das Original zeigt das Geburtsdatum
  {
    key: "ecdlStandard",
    slug: "ecdl-standard",
    card: { face: "#fff", edge: "#1f9ec4", size: [1.06, 0.62], padding: 40 },
    image: "/certs/ecdl.jpg",
    issued: "2021-12-26",
  },
  {
    key: "googleDeveloperProgram",
    slug: "jetpack-compose-essentials",
    card: { face: "#fff", edge: "#145c72", size: [0.86, 0.86] },
    image: "/certs/compose.jpg",
    link: "https://g.dev/casper-zielinski",
  },
];
