"use client";

import { useTranslations } from "next-intl";
import { toggleSound } from "@/lib/sound";
import { useConsole } from "@/lib/store";
import { KeyHint } from "./KeyHint";

/** Schaltet den Ton an und aus. Zeigt, ob gerade wirklich etwas zu hören ist. */
export function SoundButton({ className }: { className?: string }) {
  const t = useTranslations("settings");
  const audible = useConsole((s) => s.sound && s.audioReady);
  return (
    <button
      type="button"
      data-sound
      aria-pressed={audible}
      aria-keyshortcuts="M"
      onClick={toggleSound}
      className={className}
    >
      <KeyHint symbol={audible ? "sound" : "muted"}>
        {t("sound")}: {t(audible ? "on" : "off")}
      </KeyHint>
    </button>
  );
}
