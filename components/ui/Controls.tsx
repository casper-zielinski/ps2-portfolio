"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { parentPath } from "@/lib/navigation";

/** Fußzeile mit Tastenhinweisen. "Zurück" ist ein echter Link für Touch. */
export function Controls() {
  const t = useTranslations("controls");
  const parent = parentPath(usePathname());
  const hint = "hidden min-h-11 items-center gap-2 sm:pointer-fine:flex";
  return (
    <footer className="text-soft fixed inset-x-0 bottom-0 flex h-16 items-center gap-6 px-[5vw]">
      <span aria-hidden className={hint}>
        <kbd className="keycap">Enter</kbd>
        {t("select")}
      </span>
      {parent && (
        <Link
          href={parent}
          className="hover:text-select focus-visible:text-select flex min-h-11 items-center gap-2 outline-none"
        >
          <kbd className="keycap">Esc</kbd>
          {t("back")}
        </Link>
      )}
      <span aria-hidden className={`${hint} ml-auto`}>
        <kbd className="keycap">▲ ▼ ◀ ▶</kbd>
        {t("navigate")}
      </span>
    </footer>
  );
}
