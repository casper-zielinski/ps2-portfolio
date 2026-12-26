"use client";

import { useEffect } from "react";
import { usePathname } from "@/i18n/navigation";
import { useConsole } from "@/lib/store";
import { useNavigation } from "@/lib/useNavigation";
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
  const memoryCard = /^\/(projects|certificates)/.test(pathname);
  useNavigation();

  useEffect(() => {
    useConsole.persist.rehydrate();
    useConsole.getState().setPhase("ready");
  }, []);

  return (
    <>
      <div
        aria-hidden
        className={`card-backdrop fixed inset-0 transition-opacity duration-700 ${memoryCard ? "" : "opacity-0"}`}
      />
      {scene}
      <main className="fixed inset-0 bottom-16">{children}</main>
      <Controls />
      <div
        aria-hidden
        className={`pointer-events-none fixed inset-0 shadow-[inset_0_0_18vmin_#000a] ${scanlines ? "scanlines" : ""}`}
      />
    </>
  );
}
