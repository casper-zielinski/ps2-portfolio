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
  image: string;
  /** ISO-Datum */
  issued?: string;
  link?: string;
}

const academy = "https://academy.claude.com/badges";

export const certificates: Certificate[] = [
  {
    key: "aiFluencyForBuilders",
    image: "/certs/fluency.jpg",
    issued: "2026-10-01",
    link: `${academy}/20c1c73c-9e8c-43d5-910e-37980ffdfd0c`,
  },
  {
    key: "claudeCode101",
    image: "/certs/cc101.jpg",
    issued: "2026-10-16",
    link: `${academy}/b3988b5f-1189-4b5e-9aca-72908f8e6f76`,
  },
  {
    key: "claudeCodeInAction",
    image: "/certs/ccaction.jpg",
    issued: "2026-11-12",
    link: `${academy}/e6f37538-0f29-4437-9c31-5bc213234ca8`,
  },
  // Bild ist zugeschnitten, das Original zeigt das Geburtsdatum
  { key: "ecdlStandard", image: "/certs/ecdl.jpg", issued: "2021-12-26" },
  {
    key: "googleDeveloperProgram",
    image: "/certs/compose.jpg",
    link: "https://g.dev/casper-zielinski",
  },
];
