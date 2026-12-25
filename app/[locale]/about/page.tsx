import { use } from "react";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Screen } from "@/components/ui/Screen";
import { path, skills } from "@/content/profile";

export default function AboutPage({ params }: PageProps<"/[locale]/about">) {
  setRequestLocale(use(params).locale as Locale);
  const t = useTranslations();
  const skillKeys = Object.keys(skills) as (keyof typeof skills)[];
  return (
    <Screen title={t("menu.about")}>
      <Image
        src="/portrait.jpg"
        alt="Casper Zielinski"
        width={160}
        height={241}
      />
      <p>{t("about.intro")}</p>
      <h2 className="text-xl">{t("about.tabs.skills")}</h2>
      <dl>
        {skillKeys.map((key) => (
          <div key={key}>
            <dt className="text-dim">{t(`about.skills.${key}`)}</dt>
            <dd>{skills[key]}</dd>
          </div>
        ))}
      </dl>
      <h2 className="text-xl">{t("about.tabs.path")}</h2>
      <dl>
        {path.map((p) => (
          <div key={p.key}>
            <dt className="text-dim">
              {p.from} – {"to" in p ? p.to : t("about.path.today")}
            </dt>
            <dd>{t(`about.path.${p.key}`)}</dd>
          </div>
        ))}
      </dl>
    </Screen>
  );
}
