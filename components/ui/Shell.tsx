"use client";

import { useEffect, useLayoutEffect } from "react";
import { usePathname } from "@/i18n/navigation";
import { useConsole } from "@/lib/store";
import { useSound } from "@/lib/useSound";
import { useNavigation } from "@/lib/useNavigation";
import { Boot } from "./Boot";
import { Controls } from "./Controls";

/** Rahmen der Konsole: Hintergrund, Eingabe, Tastenhinweise, Scanlines. */
export function Shell({
  scene,
  children,
}: {
  scene: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const scanlines = useConsole((s) => s.scanlines);
  const phase = useConsole((s) => s.phase);
  const memoryCard = /^\/(projects|certificates)/.test(pathname);
  useNavigation();
  useSound();

  useEffect(() => {
    useConsole.persist.rehydrate();
    // Das Inline-Skript im Layout hat schon entschieden, ob das Intro läuft
    if (!document.documentElement.dataset.booting) {
      useConsole.getState().skipBoot();
    }
  }, []);

  // Vor dem Fokus-Effekt: Erst sichtbar machen, dann auswählen
  useLayoutEffect(() => {
    if (phase !== "ready") return;
    const { dataset } = document.documentElement;
    delete dataset.booting;
    if (useConsole.getState().bootedAt === null) return;
    dataset.emerging = "1";
    const timer = setTimeout(() => delete dataset.emerging, 2500);
    return () => {
      clearTimeout(timer);
      delete dataset.emerging;
    };
  }, [phase]);

  return (
    <>
      <div
        aria-hidden
        className={`card-backdrop fixed inset-0 transition-opacity duration-700 ${memoryCard ? "" : "opacity-0"}`}
      />
      {scene}
      <main className="fixed inset-0 bottom-16">{children}</main>
      {phase !== "ready" && <Boot />}
      <Controls />
      <div
        aria-hidden
        className={`pointer-events-none fixed inset-0 z-20 shadow-[inset_0_0_18vmin_#000a] ${scanlines ? "scanlines" : ""}`}
      />
    </>
  );
}
