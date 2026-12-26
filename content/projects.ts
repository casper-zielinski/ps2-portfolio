// Statische Projektdaten. Texte liegen in messages/*.json unter projects.items.<key>.
export const projectKeys = [
  "smartKasse",
  "socialMediaApp",
  "issueTracker",
  "blink",
  "restaurant",
  "portfolio",
] as const;
export type ProjectKey = (typeof projectKeys)[number];

export interface Project {
  key: ProjectKey;
  slug: string;
  /** Form des Spielstand-Icons in der 3D-Szene */
  shape: "cube" | "coin" | "card" | "phone";
  /** Farben des 3D-Icons: Fläche hinter dem Logo, Kante, Rand in Pixeln */
  colors: { face: string; edge: string; padding?: number };
  icon: string;
  shot: string;
  tech: string[];
  live?: string;
  code: string;
  backend?: string;
}

const github = "https://github.com/casper-zielinski";

// Reihenfolge = Anzeigereihenfolge
export const projects: Project[] = [
  {
    key: "smartKasse",
    slug: "smartkassa",
    shape: "cube",
    colors: { face: "#000", edge: "#000" },
    icon: "/icons/kassa.png",
    shot: "/shots/kassa.jpg",
    tech: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Capacitor",
    ],
    live: "https://smart-kassa.vercel.app/",
    code: "https://github.com/zynqly-smartkassa/Smart-Kassa-Prototype",
  },
  {
    key: "socialMediaApp",
    slug: "social-media-app",
    shape: "coin",
    colors: { face: "#4f46e5", edge: "#352fb0" },
    icon: "/icons/social.png",
    shot: "/shots/social.jpg",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "DaisyUI",
      "Tailwind",
      "Firebase",
      "Redux",
    ],
    live: "https://social-media-web-app-weld.vercel.app/",
    code: `${github}/Social-Media-Web-App`,
  },
  {
    key: "issueTracker",
    slug: "issue-tracker",
    shape: "card",
    colors: { face: "#00060d", edge: "#0b8fe6", padding: 40 },
    icon: "/icons/issue.png",
    shot: "/shots/issue.jpg",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "DaisyUI",
      "Tailwind CSS",
    ],
    live: "https://issue-tracker-pearl-alpha.vercel.app/",
    code: `${github}/Issue-Tracker`,
  },
  {
    key: "blink",
    slug: "blink",
    shape: "phone",
    colors: { face: "#0d0a2c", edge: "#3a3560", padding: 40 },
    icon: "/icons/blink.png",
    shot: "/shots/blink.jpg",
    tech: [
      "Kotlin",
      "Jetpack Compose",
      "Material Design 3",
      "Android",
      "Firebase",
      "Cloudinary",
    ],
    code: `${github}/Blink-Social-Media-App`,
  },
  {
    key: "restaurant",
    slug: "taverna-luna",
    shape: "coin",
    colors: { face: "#7c1f2b", edge: "#d9b56c", padding: 58 },
    icon: "/icons/luna.png",
    shot: "/shots/luna.jpg",
    tech: [
      "React",
      "TypeScript",
      "Vite",
      "Bootstrap",
      "Java",
      "Spring Boot",
      "Spring Data JPA",
      "PostgreSQL",
    ],
    live: "https://restaurant-bootstrap-gamma.vercel.app/",
    code: `${github}/Restaurant-Bootstrap`,
    backend: `${github}/Restaurant-Bootstrap-Backend`,
  },
  {
    key: "portfolio",
    slug: "portfolio-website",
    shape: "coin",
    colors: { face: "#e9f4fb", edge: "#1d6fae" },
    icon: "/icons/portfolio.png",
    shot: "/shots/portfolio.jpg",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "next-intl",
      "Motion",
      "EmailJS",
    ],
    live: "https://casperzielinski-portfolio.vercel.app/",
    code: `${github}/v0-portfolio-website-build-with-AI`,
  },
];
