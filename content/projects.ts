// Statische Projektdaten. Texte liegen in messages/*.json unter projects.items.<key>.
export const projectKeys = [
  "smartKasse",
  "socialMediaApp",
  "issueTracker",
  "blink",
  "restaurant",
] as const;
export type ProjectKey = (typeof projectKeys)[number];

export interface Project {
  key: ProjectKey;
  slug: string;
  /** Form des Spielstand-Icons in der 3D-Szene */
  shape: "cube" | "coin" | "card" | "phone";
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
];
