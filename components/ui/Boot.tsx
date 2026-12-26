"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { sounds, unlockSound } from "@/lib/sound";
import { BOOT_SECONDS, useConsole } from "@/lib/store";

const ignored = /^(Tab|Shift|Control|Alt|Meta|F\d+)$/;

/** Startbild über der Turm-Szene. Jede Taste startet, eine zweite überspringt. */
export function Boot() {
  const t = useTranslations("controls");
  const phase = useConsole((s) => s.phase);

  useEffect(() => {
    const advance = () => {
      const { phase, startBoot, finishBoot } = useConsole.getState();
      if (phase === "start") {
        unlockSound();
        sounds.boot();
        startBoot();
      } else finishBoot();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || ignored.test(e.key) || e.ctrlKey || e.metaKey) return;
      e.preventDefault();
      advance();
    };
    // Gamepads melden sich nur auf Nachfrage
    let held = true;
    const poll = setInterval(() => {
      const pressed = navigator
        .getGamepads?.()
        .some((pad) => pad?.buttons.some((b) => b.pressed));
      if (pressed && !held) advance();
      held = Boolean(pressed);
    }, 50);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("click", advance);
    return () => {
      clearInterval(poll);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("click", advance);
    };
  }, []);

  useEffect(() => {
    if (phase !== "boot") return;
    const instant =
      document.documentElement.dataset.webgl === "off" ||
      matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(
      useConsole.getState().finishBoot,
      instant ? 150 : BOOT_SECONDS * 1000,
    );
    return () => clearTimeout(timer);
  }, [phase]);

  return (
    <div
      data-boot
      className={`fixed inset-0 z-10 flex cursor-pointer flex-col items-center justify-end bg-linear-to-b from-transparent from-45% to-black/80 to-90% px-4 pb-[10vh] text-center transition-opacity duration-500 ${phase === "start" ? "" : "opacity-0"}`}
    >
      <p className="text-[clamp(34px,7vw,68px)] leading-tight [text-shadow:0_0_34px_#4aa8ff,0_2px_6px_#000]">
        Casper Zielinski
      </p>
      <p className="mt-2 mb-9 text-[clamp(16px,2.2vw,20px)] text-[#b9cbe6]">
        Software Developer, Graz
      </p>
      <button
        type="button"
        className="animate-pulse-slow min-h-12 px-6 text-xl text-white outline-none"
      >
        {t("start")}
      </button>
    </div>
  );
}
