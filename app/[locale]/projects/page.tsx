import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { MemoryCard } from "@/components/ui/MemoryCard";
import { projects } from "@/content/projects";
import type { Locale } from "@/i18n/routing";

export default function ProjectsPage({
  params,
}: PageProps<"/[locale]/projects">) {
  setRequestLocale(use(params).locale as Locale);
  const t = useTranslations();
  return (
    <MemoryCard
      slot={1}
      title={t("menu.projects")}
      files={projects.map((p) => {
        const title = t(`projects.items.${p.key}.title`);
        return {
          id: p.key,
          href: `/projects/${p.slug}`,
          title,
          label: title,
          image: p.icon,
        };
      })}
    />
  );
}
