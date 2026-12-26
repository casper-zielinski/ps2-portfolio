"use client";

import { useTranslations } from "next-intl";
import { toggleSound } from "@/lib/sound";
import { useConsole } from "@/lib/store";

/** Schaltet den Ton an und aus. Zeigt, ob gerade wirklich etwas zu hören ist. */
export function SoundButton() {
  const t = useTranslations("settings");
  const audible = useConsole((s) => s.sound && s.audioReady);
  return (
    <button
      type="button"
      data-sound
      aria-pressed={audible}
      aria-keyshortcuts="M"
      onClick={toggleSound}
      className="hover:text-select focus-visible:text-select ml-auto min-h-11 whitespace-nowrap outline-none"
    >
      {t("sound")}: {t(audible ? "on" : "off")}
    </button>
  );
}
