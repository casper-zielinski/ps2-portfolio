import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { SplitScreen } from "@/components/ui/SplitScreen";
import { projects } from "@/content/projects";
import type { Locale } from "@/i18n/routing";

type Props = PageProps<"/[locale]/projects/[slug]">;

export const dynamicParams = false;
export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const t = await getTranslations({
    locale: locale as Locale,
    namespace: `projects.items.${project.key}`,
  });
  return { title: t("title"), description: t("description") };
}

export default async function ProjectPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale as Locale);
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const t = await getTranslations("projects");
  const title = t(`items.${project.key}.title`);
  const features = t.raw(`items.${project.key}.features`) as string[];
  const links = [
    { nav: "live", href: project.live, label: t("live") },
    { nav: "code", href: project.code, label: t("code") },
    { nav: "backend", href: project.backend, label: t("backend") },
  ];

  return (
    <SplitScreen stage={`icon:${project.key}`} title={title} scroll>
      <p className="flex flex-wrap gap-x-7">
        {links.map(
          ({ nav, href, label }) =>
            href && (
              <ExternalLink
                key={nav}
                nav={nav}
                href={href}
                className="flex min-h-11 items-center text-xl font-semibold"
              >
                {label}
              </ExternalLink>
            ),
        )}
      </p>
      <p>{t(`items.${project.key}.description`)}</p>
      {project.shape !== "phone" && (
        <Image
          src={project.shot}
          alt={`Screenshot: ${title}`}
          width={900}
          height={420}
          className="max-h-[270px] w-full border border-white/30 object-cover object-top shadow-2xl"
        />
      )}
      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-base text-[#9fdcf7]">
        {project.tech.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
      <p className="text-soft text-base">{t(`items.${project.key}.details`)}</p>
      <ul className="list-disc pl-5 text-base">
        {features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
    </SplitScreen>
  );
}
