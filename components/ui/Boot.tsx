"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { INTRO } from "@/lib/intro";
import { useConsole } from "@/lib/store";

const GIVE_UP_SECONDS = 8;

/** Titel über dem Intro. Beendet es nach Plan, per Taste oder wenn 3D fehlt. */
export function Boot() {
  const t = useTranslations("intro");
  const introStart = useConsole((s) => s.introStart);

  useEffect(() => {
    const { finishBoot } = useConsole.getState();
    const skip =
      document.documentElement.dataset.webgl === "off" ||
      matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seconds = skip
      ? 0
      : introStart === null
        ? GIVE_UP_SECONDS
        : INTRO.end - (performance.now() - introStart) / 1000;
    const timer = setTimeout(finishBoot, Math.max(0, seconds * 1000));
    return () => clearTimeout(timer);
  }, [introStart]);

  useEffect(() => {
    const { finishBoot } = useConsole.getState();
    const onKeyDown = (e: KeyboardEvent) => {
      if (!["Enter", " ", "Escape"].includes(e.key)) return;
      // Knöpfe in der Fußzeile reagieren selbst
      if ((e.target as Element).closest("button")) return;
      e.preventDefault();
      finishBoot();
    };
    // Gamepads melden sich nur auf Nachfrage
    let held = true;
    const poll = setInterval(() => {
      const pressed = navigator
        .getGamepads?.()
        .some((pad) => pad?.buttons.some((b) => b.pressed));
      if (pressed && !held) finishBoot();
      held = Boolean(pressed);
    }, 50);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      clearInterval(poll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <div
      data-boot
      className="pointer-events-none fixed inset-0 grid place-items-center px-4 text-center"
    >
      <p
        style={{
          animationDelay: `${INTRO.titleIn}s`,
          animationDuration: `${INTRO.titleOut + 0.7 - INTRO.titleIn}s`,
        }}
        className={`font-title text-[clamp(26px,4.6vw,58px)] leading-tight font-bold text-white opacity-0 [text-shadow:0_0_3px_#000,0_0_3px_#000,0_2px_5px_#000,0_0_22px_#000a] [font-stretch:125%] ${introStart === null ? "" : "animate-title"}`}
      >
        {t("title")}
      </p>
    </div>
  );
}
