"use client";

import { useCallback } from "react";
import { registerAnchor } from "@/lib/anchors";

/** Platzhalter, über dem die 3D-Gruppe `id` gezeichnet wird. */
export function Anchor({
  id,
  className,
  children,
}: {
  id: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const ref = useCallback(
    (element: HTMLElement | null) =>
      element ? registerAnchor(id, element) : undefined,
    [id],
  );
  return (
    <span ref={ref} aria-hidden className={`block ${className ?? ""}`}>
      {children}
    </span>
  );
}
