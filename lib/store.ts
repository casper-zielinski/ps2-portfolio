import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

/** boot: Intro läuft, ready: Menü bedienbar */
export type Phase = "boot" | "ready";

/** Merkt sich pro Browser-Tab, dass das Intro schon lief. */
export const BOOTED_KEY = "ps2-booted";

interface ConsoleState {
  phase: Phase;
  /** performance.now() beim ersten Bild des Intros */
  introStart: number | null;
  /** performance.now(), als das Intro ins Menü führte. null ohne Intro */
  bootedAt: number | null;
  /** false, solange der Browser den Ton noch blockiert */
  audioReady: boolean;
  sound: boolean;
  scanlines: boolean;
  startIntro: () => void;
  finishBoot: () => void;
  skipBoot: () => void;
  replayIntro: () => void;
  setAudioReady: (audioReady: boolean) => void;
  toggle: (key: "sound" | "scanlines") => void;
}

export const useConsole = create<ConsoleState>()(
  persist(
    (set) => ({
      phase: "boot",
      introStart: null,
      bootedAt: null,
      audioReady: false,
      sound: true,
      scanlines: true,
      startIntro: () => set({ introStart: performance.now() }),
      finishBoot: () => {
        try {
          sessionStorage.setItem(BOOTED_KEY, "1");
        } catch {
          // Speicher gesperrt: dann bootet die Seite eben jedes Mal
        }
        set({ phase: "ready", bootedAt: performance.now() });
      },
      skipBoot: () => set({ phase: "ready" }),
      replayIntro: () => {
        document.documentElement.dataset.booting = "1";
        set({ phase: "boot", introStart: null, bootedAt: null });
      },
      setAudioReady: (audioReady) => set({ audioReady }),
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
