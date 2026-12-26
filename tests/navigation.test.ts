import { describe, expect, it } from "vitest";
import { nextIndex, parentPath } from "@/lib/navigation";

describe("parentPath", () => {
  it("führt Schritt für Schritt ins Hauptmenü", () => {
    expect(parentPath("/projects/blink")).toBe("/projects");
    expect(parentPath("/projects")).toBe("/");
    expect(parentPath("/")).toBeNull();
  });
});

describe("nextIndex", () => {
  it("läuft in Listen um", () => {
    expect(nextIndex(4, 5, "down")).toBe(0);
    expect(nextIndex(0, 5, "up")).toBe(4);
  });

  it("springt im Raster zeilenweise und stoppt am Rand", () => {
    expect(nextIndex(0, 5, "down", 2)).toBe(2);
    expect(nextIndex(4, 5, "down", 2)).toBe(4);
    expect(nextIndex(1, 5, "right", 2)).toBe(2);
  });

  it("beginnt ohne Auswahl beim ersten Eintrag", () => {
    expect(nextIndex(-1, 5, "down")).toBe(0);
    expect(nextIndex(-1, 0, "down")).toBe(-1);
  });
});
