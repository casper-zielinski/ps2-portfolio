import { use } from "react";
import { setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Screen } from "@/components/ui/Screen";
import { credit } from "@/content/profile";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";

const names = { de: "Deutsch", en: "English", pl: "Polski" };

export default function SettingsPage({
  params,
}: PageProps<"/[locale]/settings">) {
  setRequestLocale(use(params).locale as Locale);
  const t = useTranslations();
  return (
    <Screen title={t("menu.settings")}>
      <h2 className="text-dim">{t("settings.language")}</h2>
      <ul className="flex gap-6 text-xl">
        {routing.locales.map((locale) => (
          <li key={locale}>
            <Link href="/settings" locale={locale}>
              {names[locale]}
            </Link>
          </li>
        ))}
      </ul>
      <p>
        {t("settings.inspiredBy")}{" "}
        <ExternalLink nav="link" href={credit.href}>
          {credit.label}
        </ExternalLink>
      </p>
    </Screen>
  );
}
