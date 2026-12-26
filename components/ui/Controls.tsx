"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { parentPath } from "@/lib/navigation";
import { useConsole } from "@/lib/store";
import { SoundButton } from "./SoundButton";

/** Fußzeile mit Tastenhinweisen. "Zurück" ist ein echter Link für Touch. */
export function Controls() {
  const t = useTranslations("controls");
  const parent = parentPath(usePathname());
  const skip = useConsole((s) => s.finishBoot);
  const hint = "hidden min-h-11 items-center gap-2 sm:pointer-fine:flex";
  return (
    <footer className="text-soft fixed inset-x-0 bottom-0 flex h-16 items-center gap-6 px-[5vw]">
      <button
        type="button"
        data-boot
        onClick={skip}
        className="hover:text-select focus-visible:text-select min-h-11 outline-none"
      >
        {t("skip")}
      </button>
      <span aria-hidden data-console className={hint}>
        <kbd className="keycap">Enter</kbd>
        {t("select")}
      </span>
      {parent && (
        <Link
          href={parent}
          data-console
          className="hover:text-select focus-visible:text-select flex min-h-11 items-center gap-2 outline-none"
        >
          <kbd className="keycap">Esc</kbd>
          {t("back")}
        </Link>
      )}
      <span aria-hidden data-console className={`${hint} mx-auto`}>
        <kbd className="keycap">▲ ▼ ◀ ▶</kbd>
        {t("navigate")}
      </span>
      <SoundButton />
    </footer>
  );
}
