import { expect, it } from "vitest";
import { chainGap, ORB_COUNT, orbPosition } from "@/lib/orbit";

it("alle Lichter bleiben auf der Kreisbahn", () => {
  for (let time = 0; time < 20; time += 0.7)
    for (let i = 0; i < ORB_COUNT; i++) {
      const { x, y, z } = orbPosition(i, time);
      expect(Math.hypot(x, y, z)).toBeCloseTo(1);
    }
});

it("die Kette startet geschlossen und wird nie zum Kreis", () => {
  expect(chainGap(0)).toBeCloseTo(0.05);
  for (let time = 0; time < 20; time += 0.3)
    expect(chainGap(time) * (ORB_COUNT - 1)).toBeLessThan(Math.PI);
});
