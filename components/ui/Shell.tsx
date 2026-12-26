"use client";

import { useEffect, useLayoutEffect } from "react";
import { usePathname } from "@/i18n/navigation";
import { useConsole } from "@/lib/store";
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
  const justBooted = useConsole((s) => s.justBooted);
  const memoryCard = /^\/(projects|certificates)/.test(pathname);
  useNavigation();

  useEffect(() => {
    useConsole.persist.rehydrate();
    // Das Inline-Skript im Layout hat schon entschieden, ob gebootet wird.
    // 404-Seiten rendert Next.js erst im Browser, dort läuft es nicht.
    const { booted } = document.documentElement.dataset;
    if (booted || pathname !== "/") useConsole.getState().skipBoot();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- nur beim Laden
  }, []);

  // Vor dem Fokus-Effekt: Erst sichtbar machen, dann auswählen
  useLayoutEffect(() => {
    if (phase === "ready") document.documentElement.dataset.booted = "1";
  }, [phase]);

  return (
    <>
      <div
        aria-hidden
        className={`card-backdrop fixed inset-0 transition-opacity duration-700 ${memoryCard ? "" : "opacity-0"}`}
      />
      {scene}
      <main className="fixed inset-0 bottom-16">{children}</main>
      <Controls />
      {phase !== "ready" && <Boot />}
      {justBooted && (
        <div
          aria-hidden
          className="animate-flash pointer-events-none fixed inset-0 bg-[#bfe4ff] opacity-0"
        />
      )}
      <div
        aria-hidden
        className={`pointer-events-none fixed inset-0 z-20 shadow-[inset_0_0_18vmin_#000a] ${scanlines ? "scanlines" : ""}`}
      />
    </>
  );
}
