import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Screen } from "@/components/ui/Screen";
import { projects } from "@/content/projects";
import type { Locale } from "@/i18n/routing";

export const dynamicParams = false;
export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));

export default async function ProjectPage({
  params,
}: PageProps<"/[locale]/projects/[slug]">) {
  const { locale, slug } = await params;
  setRequestLocale(locale as Locale);
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const t = await getTranslations("projects");
  const title = t(`items.${project.key}.title`);
  const features = t.raw(`items.${project.key}.features`) as string[];

  return (
    <Screen title={title} back="/projects">
      <p className="flex flex-wrap gap-6 text-xl">
        {project.live && (
          <ExternalLink nav="link" href={project.live}>
            {t("live")}
          </ExternalLink>
        )}
        <ExternalLink nav="link" href={project.code}>
          {t("code")}
        </ExternalLink>
        {project.backend && (
          <ExternalLink nav="link" href={project.backend}>
            {t("backend")}
          </ExternalLink>
        )}
      </p>
      <p>{t(`items.${project.key}.description`)}</p>
      <Image
        src={project.shot}
        alt={`Screenshot: ${title}`}
        width={900}
        height={420}
        className="max-h-96 w-auto"
      />
      <p className="text-select">{project.tech.join(", ")}</p>
      <p>{t(`items.${project.key}.details`)}</p>
      <ul className="list-disc pl-5">
        {features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
    </Screen>
  );
}
