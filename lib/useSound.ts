"use client";

import { useEffect } from "react";
import { startSound, toggleSound } from "./sound";

const gestures = ["pointerdown", "pointerup", "keydown"] as const;

/** Versucht den Ton sofort zu starten, spätestens bei der ersten Eingabe. */
export function useSound() {
  useEffect(() => {
    const unlock = (e: Event) => {
      // Der Ton-Knopf entscheidet selbst, sonst schaltet er sich gleich wieder ab
      if ((e.target as Element).closest?.("[data-sound]")) return;
      startSound();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "m" || e.repeat) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      toggleSound();
    };
    startSound();
    // Vor "unlock", damit M einen blockierten Ton an- und nicht ausschaltet
    document.addEventListener("keydown", onKeyDown);
    for (const name of gestures) document.addEventListener(name, unlock);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      for (const name of gestures) document.removeEventListener(name, unlock);
    };
  }, []);
}
