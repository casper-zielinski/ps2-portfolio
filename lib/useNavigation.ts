"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { nextIndex, parentPath, type Direction } from "./navigation";
import { sounds, unlockSound } from "./sound";
import { useConsole } from "./store";

// Zuletzt gewählter Eintrag je Screen, damit "Zurück" dort wieder landet
const remembered = new Map<string, string>();

// Vom Code gesetzter Fokus soll nicht klicken
let silent = false;

const entries = () =>
  [
    ...document.querySelectorAll<HTMLElement>(
      "dialog[open] [data-nav], main [data-nav]",
    ),
  ].filter((el) => {
    const dialog = document.querySelector("dialog[open]");
    return el.getClientRects().length > 0 && (!dialog || dialog.contains(el));
  });

const active = () => {
  const el = document.activeElement;
  return el instanceof HTMLElement && el.dataset.nav !== undefined ? el : null;
};

function columnsOf(el: HTMLElement | null) {
  const grid = el?.closest<HTMLElement>("[data-grid]");
  return grid
    ? getComputedStyle(grid).gridTemplateColumns.split(" ").length
    : 1;
}

function move(direction: Direction) {
  // Lange Texte: hoch/runter scrollt, links/rechts wechselt den Eintrag
  const panel = document.querySelector<HTMLElement>("[data-scroll]");
  const vertical = direction === "up" || direction === "down";
  if (
    vertical &&
    panel &&
    panel.scrollHeight > panel.clientHeight + 1 &&
    !document.querySelector("dialog[open]")
  ) {
    panel.scrollBy({ top: direction === "down" ? 110 : -110 });
    return;
  }
  const list = entries();
  const current = active();
  list[
    nextIndex(
      current ? list.indexOf(current) : -1,
      list.length,
      direction,
      columnsOf(current),
    )
  ]?.focus();
}

function confirm() {
  const el = active();
  if (el) el.click();
  else entries()[0]?.focus();
}

const keys: Record<string, Direction> = {
  ArrowUp: "up",
  ArrowDown: "down",
  ArrowLeft: "left",
  ArrowRight: "right",
};

/** Tastatur, Maus und Gamepad bewegen alle denselben Browser-Fokus. */
export function useNavigation() {
  const pathname = usePathname();
  const router = useRouter();
  const ready = useConsole((s) => s.phase === "ready");

  // Auswahl setzen, sobald ein Screen erscheint
  useEffect(() => {
    if (!ready) return;
    const list = entries();
    const key = remembered.get(pathname);
    const target = list.find((el) => el.dataset.nav === key) ?? list[0];
    silent = true;
    target?.focus({ preventScroll: true });
    silent = false;
  }, [pathname, ready]);

  useEffect(() => {
    if (!ready) return;

    const back = () => {
      const dialog = document.querySelector<HTMLDialogElement>("dialog[open]");
      if (dialog) return dialog.close();
      const parent = parentPath(pathname);
      if (parent) {
        sounds.back();
        router.push(parent);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const direction = keys[e.key];
      if (direction) {
        e.preventDefault();
        move(direction);
      } else if (e.key === "Escape" || e.key === "Backspace") {
        e.preventDefault();
        back();
      } else if (e.key === "Enter" && !active()) {
        if (document.activeElement === document.body) confirm();
      }
    };

    const onFocusIn = () => {
      const el = active();
      if (el?.closest("main")) remembered.set(pathname, el.dataset.nav!);
      if (el && !silent) sounds.move();
    };

    const onClick = (e: MouseEvent) => {
      const target = e.target as Element;
      if (target.closest("[data-nav]")) sounds.select();
      else if (target.closest("footer a")) sounds.back();
    };

    const onPointerOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = (e.target as Element).closest<HTMLElement>("[data-nav]");
      if (el && el !== document.activeElement)
        el.focus({ preventScroll: true });
    };

    let frame = 0;
    let held = "";
    const poll = () => {
      const pad = navigator.getGamepads().find(Boolean);
      const down = (i: number) => pad?.buttons[i]?.pressed;
      const [x = 0, y = 0] = pad?.axes ?? [];
      const input =
        down(12) || y < -0.6
          ? "up"
          : down(13) || y > 0.6
            ? "down"
            : down(14) || x < -0.6
              ? "left"
              : down(15) || x > 0.6
                ? "right"
                : down(0) || down(9)
                  ? "confirm"
                  : down(1)
                    ? "back"
                    : "";
      if (input && input !== held) {
        if (input === "confirm") confirm();
        else if (input === "back") back();
        else move(input as Direction);
      }
      held = input;
      frame = requestAnimationFrame(poll);
    };
    const startPolling = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(poll);
    };
    if (navigator.getGamepads?.().some(Boolean)) startPolling();

    silent = true;
    onFocusIn();
    silent = false;
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("click", onClick);
    document.addEventListener("pointerdown", unlockSound);
    document.addEventListener("keydown", unlockSound);
    document.addEventListener("pointerover", onPointerOver);
    window.addEventListener("gamepadconnected", startPolling);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("click", onClick);
      document.removeEventListener("pointerdown", unlockSound);
      document.removeEventListener("keydown", unlockSound);
      document.removeEventListener("pointerover", onPointerOver);
      window.removeEventListener("gamepadconnected", startPolling);
    };
  }, [pathname, ready, router]);
}
