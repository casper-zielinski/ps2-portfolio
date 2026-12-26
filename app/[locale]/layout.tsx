import "../globals.css";
import type { Metadata } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { SceneRoot } from "@/components/scene/SceneRoot";
import { InlineScript } from "@/components/ui/InlineScript";
import { Shell } from "@/components/ui/Shell";
import { routing } from "@/i18n/routing";
import { BOOTED_KEY } from "@/lib/store";

export const generateStaticParams = () =>
  routing.locales.map((locale) => ({ locale }));

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("title"), description: t("description") };
}

// Läuft vor dem ersten Bild: Unterseiten und bereits gebootete Tabs starten direkt
const bootScript = `try{if(!/^\\/(${routing.locales.join("|")})?\\/?$/.test(location.pathname)||sessionStorage.getItem("${BOOTED_KEY}"))document.documentElement.dataset.booted="1"}catch{}`;
const noScriptCss =
  "[data-boot]{display:none!important}main,footer{visibility:visible!important}.flat-icon{display:block!important}";

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html lang={locale} suppressHydrationWarning>
      <body>
        <InlineScript html={bootScript} />
        <noscript>
          <style>{noScriptCss}</style>
        </noscript>
        <NextIntlClientProvider>
          {/* Eine einzige Canvas, die beim Seitenwechsel bestehen bleibt */}
          <Shell scene={<SceneRoot />}>{children}</Shell>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
