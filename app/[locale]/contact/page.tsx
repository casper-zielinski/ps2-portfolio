import { use } from "react";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Screen } from "@/components/ui/Screen";
import { contacts } from "@/content/profile";

export default function ContactPage({
  params,
}: PageProps<"/[locale]/contact">) {
  setRequestLocale(use(params).locale as Locale);
  const t = useTranslations("menu");
  return (
    <Screen title={t("contact")}>
      <dl className="space-y-3 text-xl">
        {contacts.map((c) => (
          <div key={c.label}>
            <dt className="text-dim">{c.label}</dt>
            <dd className="break-words">
              {c.href.startsWith("mailto:") ? (
                <a href={c.href}>{c.value}</a>
              ) : (
                <ExternalLink nav="link" href={c.href}>
                  {c.value}
                </ExternalLink>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </Screen>
  );
}
