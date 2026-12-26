"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { parentPath } from "@/lib/navigation";
import { useConsole } from "@/lib/store";
import { KeyHint } from "./KeyHint";
import { SoundButton } from "./SoundButton";

const action =
  "hover:text-white focus-visible:text-select flex min-h-11 items-center gap-2.5 outline-none";
const hint = "hidden min-h-11 items-center gap-2.5 sm:pointer-fine:flex";

/** Fußzeile mit Tastenhinweisen. "Zurück" ist ein echter Link für Touch. */
export function Controls() {
  const t = useTranslations("controls");
  const parent = parentPath(usePathname());
  const skip = useConsole((s) => s.finishBoot);
  const replay = useConsole((s) => s.replayIntro);
  return (
    <footer className="font-wide fixed inset-x-0 bottom-0 flex h-16 items-center gap-[4vw] bg-linear-to-b from-transparent to-black/70 px-[5vw] text-[clamp(14px,1.5vw,17px)] text-[#dcdee3]">
      <button type="button" data-boot onClick={skip} className={action}>
        <KeyHint symbol="skip">{t("skip")}</KeyHint>
      </button>
      <span aria-hidden data-console className={hint}>
        <KeyHint symbol="confirm">{t("select")}</KeyHint>
      </span>
      {parent && (
        <Link href={parent} data-console className={action}>
          <KeyHint symbol="back">{t("back")}</KeyHint>
        </Link>
      )}
      <span aria-hidden data-console className={hint}>
        <KeyHint symbol="move">{t("navigate")}</KeyHint>
      </span>
      {!parent && (
        <button
          type="button"
          data-console
          aria-keyshortcuts="R"
          onClick={replay}
          className={`${action} whitespace-nowrap motion-reduce:hidden`}
        >
          <KeyHint symbol="replay">{t("replay")}</KeyHint>
        </button>
      )}
      <SoundButton className={`${action} ml-auto whitespace-nowrap`} />
    </footer>
  );
}
