import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getFormatter,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { SplitScreen } from "@/components/ui/SplitScreen";
import { certificates } from "@/content/certificates";
import type { Locale } from "@/i18n/routing";

type Props = PageProps<"/[locale]/certificates/[slug]">;

export const dynamicParams = false;
export const generateStaticParams = () =>
  certificates.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const certificate = certificates.find((c) => c.slug === slug);
  if (!certificate) return {};
  const t = await getTranslations({
    locale: locale as Locale,
    namespace: `certificates.items.${certificate.key}`,
  });
  return { title: t("title"), description: t("issuer") };
}

export default async function CertificatePage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale as Locale);
  const certificate = certificates.find((c) => c.slug === slug);
  if (!certificate) notFound();

  const t = await getTranslations("certificates");
  const format = await getFormatter();
  const { key, issued, link } = certificate;

  return (
    <SplitScreen stage={`icon:${key}`} title={t(`items.${key}.title`)} scroll>
      <p>
        {t(`items.${key}.issuer`)}
        {issued &&
          `, ${format.dateTime(new Date(issued), { dateStyle: "long" })}`}
      </p>
      {link && (
        <p>
          <ExternalLink
            nav="badge"
            href={link}
            className="inline-flex min-h-11 items-center font-wide text-[18px]"
          >
            {t("badge")}
          </ExternalLink>
        </p>
      )}
      <p className="text-soft text-base">{t(`items.${key}.description`)}</p>
    </SplitScreen>
  );
}
