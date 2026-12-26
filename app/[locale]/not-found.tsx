import { useTranslations } from "next-intl";
import { SplitScreen } from "@/components/ui/SplitScreen";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <SplitScreen stage="orbs" title={t("title")}>
      <p>{t("hint")}</p>
      <Link
        href="/"
        data-nav="menu"
        className="entry inline-flex min-h-11 items-center text-xl font-semibold"
      >
        {t("menu")}
      </Link>
    </SplitScreen>
  );
}
