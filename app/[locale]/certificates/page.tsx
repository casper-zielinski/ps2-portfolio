import { use } from "react";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { useFormatter, useTranslations } from "next-intl";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Screen } from "@/components/ui/Screen";
import { certificates } from "@/content/certificates";

export default function CertificatesPage({
  params,
}: PageProps<"/[locale]/certificates">) {
  setRequestLocale(use(params).locale as Locale);
  const t = useTranslations();
  const format = useFormatter();
  return (
    <Screen title={t("menu.certificates")}>
      <ul className="space-y-8">
        {certificates.map((c) => (
          <li key={c.key} className="space-y-1">
            <h2 className="text-xl">
              {t(`certificates.items.${c.key}.title`)}
            </h2>
            <p className="text-dim">
              {t(`certificates.items.${c.key}.issuer`)}
              {c.issued &&
                `, ${format.dateTime(new Date(c.issued), { dateStyle: "long" })}`}
            </p>
            <p>{t(`certificates.items.${c.key}.description`)}</p>
            {c.link && (
              <ExternalLink nav="link" href={c.link}>
                {t("certificates.badge")}
              </ExternalLink>
            )}
          </li>
        ))}
      </ul>
    </Screen>
  );
}
