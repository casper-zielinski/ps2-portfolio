import { describe, expect, it } from "vitest";
import { blockField, ease, HOLE } from "@/lib/intro";

describe("Intro", () => {
  it.each([false, true])("lässt die Mitte frei (hochkant: %s)", (portrait) => {
    const field = blockField(portrait);
    expect(field.length).toBeGreaterThan(100);
    expect(field.every((b) => Math.hypot(b.x, b.z) >= HOLE)).toBe(true);
    expect(blockField(portrait)).toEqual(field);
  });

  it("blendet weich und bleibt zwischen 0 und 1", () => {
    expect(ease(1, 3, 0)).toBe(0);
    expect(ease(1, 3, 2)).toBeCloseTo(0.5);
    expect(ease(1, 3, 9)).toBe(1);
  });
});
