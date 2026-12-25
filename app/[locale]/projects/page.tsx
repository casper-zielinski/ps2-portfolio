import { use } from "react";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { Screen } from "@/components/ui/Screen";
import { projects } from "@/content/projects";
import { Link } from "@/i18n/navigation";

export default function ProjectsPage({
  params,
}: PageProps<"/[locale]/projects">) {
  setRequestLocale(use(params).locale as Locale);
  const t = useTranslations();
  return (
    <Screen title={t("menu.projects")}>
      <ul className="space-y-2 text-xl">
        {projects.map((p) => (
          <li key={p.key}>
            <Link href={`/projects/${p.slug}`}>
              {t(`projects.items.${p.key}.title`)}
            </Link>
          </li>
        ))}
      </ul>
    </Screen>
  );
}
