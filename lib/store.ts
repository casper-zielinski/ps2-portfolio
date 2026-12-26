import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

/** start: Startbild wartet, boot: Kamerafahrt läuft, ready: Menü bedienbar */
export type Phase = "start" | "boot" | "ready";

interface ConsoleState {
  phase: Phase;
  sound: boolean;
  scanlines: boolean;
  setPhase: (phase: Phase) => void;
  toggle: (key: "sound" | "scanlines") => void;
}

export const useConsole = create<ConsoleState>()(
  persist(
    (set) => ({
      phase: "start",
      sound: true,
      scanlines: true,
      setPhase: (phase) => set({ phase }),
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
