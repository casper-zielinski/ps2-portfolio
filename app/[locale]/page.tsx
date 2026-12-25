import { use } from "react";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const entries = [
  "about",
  "projects",
  "certificates",
  "contact",
  "settings",
] as const;

export default function MenuPage({ params }: PageProps<"/[locale]">) {
  setRequestLocale(use(params).locale as Locale);
  const t = useTranslations("menu");
  return (
    <nav className="grid min-h-[80dvh] place-content-end justify-center text-center md:ml-[50%] md:place-content-center">
      <h1 className="sr-only">Casper Zielinski</h1>
      {entries.map((key) => (
        <Link key={key} href={`/${key}`} className="text-dim py-1 text-3xl">
          {t(key)}
        </Link>
      ))}
    </nav>
  );
}
