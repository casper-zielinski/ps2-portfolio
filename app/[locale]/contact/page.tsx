import type { Metadata } from "next";
import { use } from "react";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { SplitScreen } from "@/components/ui/SplitScreen";
import { contacts } from "@/content/profile";
import type { Locale } from "@/i18n/routing";

type Props = PageProps<"/[locale]/contact">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  return {
    title: (await getTranslations({ locale, namespace: "menu" }))("contact"),
  };
}

const row =
  "group flex min-h-13 flex-wrap items-center justify-between gap-x-5 font-wide text-[clamp(16px,2vw,19px)]";

export default function ContactPage({ params }: Props) {
  setRequestLocale(use(params).locale as Locale);
  const t = useTranslations("menu");
  return (
    <SplitScreen stage="orbs" title={t("contact")}>
      <ul>
        {contacts.map(({ label, value, href }) => {
          const content = (
            <>
              {label}
              <span className="text-ink group-focus:text-select min-w-0 text-[0.85em] break-all">
                {value}
              </span>
            </>
          );
          return (
            <li key={label}>
              {href.startsWith("mailto:") ? (
                <a href={href} data-nav={label} className={`entry ${row}`}>
                  {content}
                </a>
              ) : (
                <ExternalLink href={href} nav={label} className={row}>
                  {content}
                </ExternalLink>
              )}
            </li>
          );
        })}
      </ul>
    </SplitScreen>
  );
}
