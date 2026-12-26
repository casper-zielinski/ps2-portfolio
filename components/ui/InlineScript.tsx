"use client";

/**
 * Skript, das beim Laden noch vor dem ersten Bild läuft. Rendert React es im
 * Browser neu (z. B. beim Sprachwechsel), führt es sich dort ohnehin nicht aus.
 * "text/plain" sagt das ausdrücklich und vermeidet die Warnung von React.
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
