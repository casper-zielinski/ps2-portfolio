import type { Metadata } from "next";
import { use } from "react";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Settings } from "@/components/ui/Settings";
import { SplitScreen } from "@/components/ui/SplitScreen";
import type { Locale } from "@/i18n/routing";

type Props = PageProps<"/[locale]/settings">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  return {
    title: (await getTranslations({ locale, namespace: "menu" }))("settings"),
  };
}

export default function SettingsPage({ params }: Props) {
  setRequestLocale(use(params).locale as Locale);
  const t = useTranslations("menu");
  return (
    <SplitScreen stage="clock" title={t("settings")}>
      <Settings />
    </SplitScreen>
  );
}
