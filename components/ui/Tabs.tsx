"use client";

import { useState } from "react";

export interface Tab {
  id: string;
  label: string;
  content: React.ReactNode;
}

/** Reiter. Alle Inhalte stehen im HTML, sichtbar ist nur der aktive. */
export function Tabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(tabs[0].id);
  return (
    <>
      <div role="tablist" className="flex flex-wrap gap-x-7">
        {tabs.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={`tab-${id}`}
            aria-selected={id === active}
            aria-controls={`panel-${id}`}
            data-nav={id}
            onClick={() => setActive(id)}
            className={`entry min-h-11 font-wide text-[18px] ${id === active ? "text-ink shadow-[inset_0_-2px_var(--color-title)]" : ""}`}
          >
            {label}
          </button>
        ))}
      </div>
      {tabs.map(({ id, content }) => (
        <div
          key={id}
          role="tabpanel"
          id={`panel-${id}`}
          aria-labelledby={`tab-${id}`}
          hidden={id !== active}
        >
          {content}
        </div>
      ))}
    </>
  );
}
