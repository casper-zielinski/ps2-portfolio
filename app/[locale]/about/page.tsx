import type { Metadata } from "next";
import { use } from "react";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { DefinitionList } from "@/components/ui/DefinitionList";
import { SaveCv } from "@/components/ui/SaveCv";
import { SplitScreen } from "@/components/ui/SplitScreen";
import { Tabs } from "@/components/ui/Tabs";
import { cv, path, skills } from "@/content/profile";
import type { Locale } from "@/i18n/routing";

type Props = PageProps<"/[locale]/about">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  return {
    title: (await getTranslations({ locale, namespace: "menu" }))("about"),
  };
}

export default function AboutPage({ params }: Props) {
  const locale = use(params).locale as Locale;
  setRequestLocale(locale);
  const t = useTranslations("about");
  const skillKeys = Object.keys(skills) as (keyof typeof skills)[];

  return (
    <SplitScreen stage="portrait" title="Casper Zielinski" scroll>
      <Tabs
        tabs={[
          {
            id: "profile",
            label: t("tabs.profile"),
            content: <p>{t("intro")}</p>,
          },
          {
            id: "skills",
            label: t("tabs.skills"),
            content: (
              <DefinitionList
                rows={skillKeys.map((key) => ({
                  term: t(`skills.${key}`),
                  value: skills[key],
                }))}
              />
            ),
          },
          {
            id: "path",
            label: t("tabs.path"),
            content: (
              <DefinitionList
                rows={path.map((p) => ({
                  term: `${p.from} – ${"to" in p ? p.to : t("path.today")}`,
                  value: t(`path.${p.key}`),
                }))}
              />
            ),
          },
        ]}
      />
      <SaveCv href={cv[locale]} />
    </SplitScreen>
  );
}
