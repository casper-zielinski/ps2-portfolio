"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Link } from "@/i18n/navigation";
import { Anchor } from "./Anchor";

export interface SaveFile {
  id: string;
  href: string;
  title: string;
  label: string;
  image: string;
}

/** Memory-Card-Browser: Raster aus Spielständen, der Titel folgt der Auswahl. */
export function MemoryCard({
  slot,
  title,
  files,
}: {
  slot: number;
  title: string;
  files: SaveFile[];
}) {
  const t = useTranslations("memoryCard");
  const [selected, setSelected] = useState(files[0]?.title);

  return (
    <section className="animate-screen absolute inset-0 overflow-y-auto">
      <header className="flex justify-between gap-5 px-[5vw] pt-5 text-[clamp(18px,2.6vw,26px)] leading-tight">
        <h1 className="text-ink text-[length:inherit] font-medium">
          {t("title")} {slot}, {title}
          <small className="text-soft block text-[15px]">
            {files.length} {t("saves")}
          </small>
        </h1>
        <p aria-hidden className="text-title text-right font-semibold">
          {selected}
        </p>
      </header>
      <ul
        data-grid
        style={
          {
            "--columns": `repeat(${files.length}, minmax(0, 1fr))`,
          } as React.CSSProperties
        }
        className="mx-auto grid max-w-[1240px] grid-cols-2 gap-x-2 px-5 pt-[3vh] pb-4 md:grid-cols-(--columns) md:px-[5vw] md:pt-[17vh]"
      >
        {files.map((file) => (
          <li key={file.id}>
            <Link
              href={file.href}
              data-nav={file.id}
              onFocus={() => setSelected(file.title)}
              className="flex h-[clamp(130px,24vh,190px)] flex-col items-center text-center text-[15px] leading-tight text-[#e0e2e6] outline-none focus:font-bold focus:text-white md:h-[clamp(170px,38vh,300px)]"
            >
              <Anchor
                id={`icon:${file.id}`}
                className="relative min-h-0 w-full flex-1"
              >
                <Image
                  src={file.image}
                  alt=""
                  fill
                  sizes="200px"
                  className="flat-icon object-contain p-4"
                />
              </Anchor>
              <span className="h-10">{file.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
