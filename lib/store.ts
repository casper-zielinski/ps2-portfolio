import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

/** start: Startbild wartet, boot: Kamerafahrt läuft, ready: Menü bedienbar */
export type Phase = "start" | "boot" | "ready";

export const BOOT_SECONDS = 3.2;

/** Merkt sich pro Browser-Tab, dass die Boot-Sequenz schon lief. */
export const BOOTED_KEY = "ps2-booted";

interface ConsoleState {
  phase: Phase;
  /** true, wenn die Kamerafahrt gerade ins Menü geführt hat */
  justBooted: boolean;
  sound: boolean;
  scanlines: boolean;
  startBoot: () => void;
  finishBoot: () => void;
  skipBoot: () => void;
  toggle: (key: "sound" | "scanlines") => void;
}

export const useConsole = create<ConsoleState>()(
  persist(
    (set) => ({
      phase: "start",
      justBooted: false,
      sound: true,
      scanlines: true,
      startBoot: () => set({ phase: "boot" }),
      finishBoot: () => {
        try {
          sessionStorage.setItem(BOOTED_KEY, "1");
        } catch {
          // Speicher gesperrt: dann bootet die Seite eben jedes Mal
        }
        set({ phase: "ready", justBooted: true });
      },
      skipBoot: () => set({ phase: "ready" }),
      toggle: (key) => set((s) => ({ [key]: !s[key] })),
    }),
    {
      name: "ps2-portfolio",
      storage: createJSONStorage(() => localStorage),
      partialize: ({ sound, scanlines }) => ({ sound, scanlines }),
      // Server und erster Client-Render müssen gleich sein, Shell lädt danach
      skipHydration: true,
    },
  ),
);
