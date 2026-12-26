"use client";

import { useLocale, useTranslations } from "next-intl";
import { useSyncExternalStore } from "react";
import { credit } from "@/content/profile";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { useConsole } from "@/lib/store";
import { ExternalLink } from "./ExternalLink";

const names = { de: "Deutsch", en: "English", pl: "Polski" };
const row =
  "entry group flex min-h-13 w-full items-center justify-between gap-5 text-left font-wide text-[clamp(16px,2vw,19px)]";

const Value = ({ children }: { children: React.ReactNode }) => (
  <span className="text-ink group-focus:text-select">{children}</span>
);

const everySecond = (notify: () => void) => {
  const timer = setInterval(notify, 1000);
  return () => clearInterval(timer);
};

function Clock({ locale }: { locale: string }) {
  const seconds = useSyncExternalStore(
    everySecond,
    () => Math.floor(Date.now() / 1000),
    () => null,
  );
  return (
    <p className="min-h-[1.1em] text-[clamp(30px,5vw,46px)] leading-tight tabular-nums">
      {seconds !== null &&
        new Date(seconds * 1000).toLocaleTimeString(locale, {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })}
    </p>
  );
}

export function Settings() {
  const t = useTranslations("settings");
  const locale = useLocale();
  const { sound, scanlines, toggle } = useConsole();
  const { locales } = routing;
  const next = locales[(locales.indexOf(locale) + 1) % locales.length];
  const state = { sound, scanlines };

  return (
    <>
      <Clock locale={locale} />
      <ul>
        <li>
          <Link
            href="/settings"
            locale={next}
            replace
            data-nav="language"
            className={row}
          >
            {t("language")}
            <Value>{names[locale]}</Value>
          </Link>
        </li>
        {(["sound", "scanlines"] as const).map((key) => (
          <li key={key}>
            <button
              type="button"
              role="switch"
              aria-checked={state[key]}
              data-nav={key}
              onClick={() => toggle(key)}
              className={row}
            >
              {t(key)}
              <Value>{t(state[key] ? "on" : "off")}</Value>
            </button>
          </li>
        ))}
        <li>
          <ExternalLink
            href={credit.href}
            nav="credit"
            className={row.replace("entry ", "")}
          >
            {t("inspiredBy")}
            <Value>{credit.label}</Value>
          </ExternalLink>
        </li>
      </ul>
    </>
  );
}
