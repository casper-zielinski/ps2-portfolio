"use client";

import { useTranslations } from "next-intl";
import { useRef, useState } from "react";

const DURATION = 900;
type Status = "saving" | "saved" | "failed";

/** Lebenslauf herunterladen, inszeniert als Speichern auf die Memory Card. */
export function SaveCv({ href }: { href: string }) {
  const t = useTranslations("cv");
  const dialog = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState<Status>("saving");
  const running = useRef(0);

  async function save(event: React.MouseEvent) {
    // Ohne JavaScript bleibt es ein normaler Download-Link
    event.preventDefault();
    const run = ++running.current;
    setStatus("saving");
    dialog.current?.showModal();
    try {
      const [response] = await Promise.all([
        fetch(href),
        new Promise((resolve) => setTimeout(resolve, DURATION)),
      ]);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const url = URL.createObjectURL(await response.blob());
      // Dialog wurde inzwischen geschlossen: nichts mehr speichern
      if (run !== running.current) return URL.revokeObjectURL(url);
      const link = document.createElement("a");
      link.href = url;
      link.download = href.split("/").at(-1)!;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
      setStatus("saved");
    } catch {
      if (run === running.current) setStatus("failed");
    }
  }

  return (
    <>
      <a
        href={href}
        download
        data-nav="cv"
        onClick={save}
        className="entry inline-flex min-h-11 items-center text-xl font-semibold"
      >
        {t("save")}
      </a>
      <dialog
        ref={dialog}
        aria-labelledby="cv-status"
        onClose={() => running.current++}
        className="text-ink m-auto w-[min(440px,calc(100vw-32px))] space-y-3 border border-[#7fc4ee] bg-[#07142e]/95 p-6 shadow-[0_0_60px_#1a6fd088] backdrop:bg-black/65"
      >
        <div aria-live="polite" className="space-y-3">
          <h2
            id="cv-status"
            className="text-title text-[28px] leading-tight font-semibold"
          >
            {t(status)}
          </h2>
          <p>{t(`${status}Hint`)}</p>
        </div>
        <div className="h-3.5 border border-[#9cc] p-0.5">
          <div
            style={{ transitionDuration: `${DURATION}ms` }}
            className={`h-full origin-left bg-linear-to-b from-[#aeeaff] to-[#2292dc] ${
              status === "failed"
                ? "scale-x-0"
                : "scale-x-100 transition-transform starting:scale-x-0"
            }`}
          />
        </div>
        <button
          type="button"
          autoFocus
          data-nav="ok"
          onClick={() => dialog.current?.close()}
          className="entry min-h-11 text-xl"
        >
          OK
        </button>
      </dialog>
    </>
  );
}
