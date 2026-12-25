import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

/** Rahmen für alle Unterseiten: Titel, Inhalt, Zurück. */
export function Screen({
  title,
  back = "/",
  children,
}: {
  title: string;
  back?: string;
  children: React.ReactNode;
}) {
  const t = useTranslations("controls");
  return (
    <section className="space-y-6">
      <h1>{title}</h1>
      {children}
      <Link href={back} className="text-dim inline-block py-2">
        {t("back")}
      </Link>
    </section>
  );
}
