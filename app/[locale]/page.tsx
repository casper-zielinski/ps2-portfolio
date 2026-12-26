import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Anchor } from "@/components/ui/Anchor";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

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
    <div className="animate-screen absolute inset-0 grid grid-rows-[46%_auto] content-start px-5 md:grid-cols-[44%_1fr] md:grid-rows-1 md:content-stretch md:items-center md:px-0">
      <h1 className="sr-only">Casper Zielinski, Software Developer</h1>
      {/* Die Lichter stehen wie im Vorbild nah an der Schrift */}
      <Anchor id="orbs" className="self-stretch md:ml-[16%] md:-mr-[16%]" />
      <nav
        data-menu
        className="relative flex flex-col items-center md:justify-self-start md:pl-[2vw]"
      >
        {entries.map((key) => (
          <Link
            key={key}
            href={`/${key}`}
            data-nav={key}
            className="entry flex min-h-[clamp(38px,3.6vw,44px)] items-center px-9 text-[clamp(20px,2.7vw,32px)] leading-none text-[#74767c] max-md:min-h-11"
          >
            <span className="menu-type">{t(key)}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
