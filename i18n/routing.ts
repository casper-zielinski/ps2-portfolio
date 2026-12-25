import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["de", "en", "pl"],
  defaultLocale: "en",
  localePrefix: "always",
});

export type Locale = (typeof routing.locales)[number];
