import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

// Cache Components bleiben aus: Die Seite ist komplett statisch, und <Activity>
// würde alte Screens versteckt im DOM halten (stört Fokus und 3D-Anker).
const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default createNextIntlPlugin("./i18n/request.ts")(nextConfig);
