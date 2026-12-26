import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { MemoryCard } from "@/components/ui/MemoryCard";
import { certificates } from "@/content/certificates";
import type { Locale } from "@/i18n/routing";

export default function CertificatesPage({
  params,
}: PageProps<"/[locale]/certificates">) {
  setRequestLocale(use(params).locale as Locale);
  const t = useTranslations();
  return (
    <MemoryCard
      slot={2}
      title={t("menu.certificates")}
      files={certificates.map((c) => {
        const title = t(`certificates.items.${c.key}.title`);
        return {
          id: c.key,
          href: `/certificates/${c.slug}`,
          title,
          // "Google Developer Program: Jetpack ..." ist unter dem Icon zu lang
          label: title.split(": ").at(-1)!,
          image: c.image,
        };
      })}
    />
  );
}
