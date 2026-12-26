export const contacts = [
  {
    label: "E-Mail",
    value: "casper.zielinski.work@gmail.com",
    href: "mailto:casper.zielinski.work@gmail.com",
  },
  {
    label: "GitHub",
    value: "casper-zielinski",
    href: "https://github.com/casper-zielinski",
  },
  {
    label: "LinkedIn",
    value: "casper-zielinski",
    href: "https://www.linkedin.com/in/casper-zielinski-ab6650348/",
  },
] as const;

export const credit = { label: "imsaud.me", href: "https://www.imsaud.me/" };

// Bezeichnungen: messages/*.json unter about.skills.<key>
export const skills = {
  languages: "TypeScript, JavaScript, Java, Dart, Kotlin, Python, SQL",
  frontend: "React, Next.js, Redux, Tailwind CSS, Bootstrap, Framer Motion",
  mobile: "Flutter, Jetpack Compose, Capacitor",
  backend: "Node.js, Express.js, Spring Boot, REST, JWT",
  data: "PostgreSQL, Firebase, Supabase, Railway, Vercel",
  tools: "Git, GitHub, GitHub Actions",
} as const;

// Texte: messages/*.json unter about.path.<key>
export const path = [
  { key: "study", from: "2024" },
  { key: "internship", from: "09/2025", to: "10/2026" },
  { key: "school", from: "2020", to: "2024" },
] as const;

export const cv = {
  de: "/cv/Casper_Zielinski_CV_DE.pdf",
  en: "/cv/Casper_Zielinski_CV_EN.pdf",
  pl: "/cv/Casper_Zielinski_CV_PL.pdf",
} as const;
