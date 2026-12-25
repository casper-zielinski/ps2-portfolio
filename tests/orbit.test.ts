import { expect, it } from "vitest";
import { ORB_COUNT, orbPosition } from "@/lib/orbit";

it("alle Lichter bleiben auf der Kreisbahn", () => {
  for (let time = 0; time < 20; time += 0.7)
    for (let i = 0; i < ORB_COUNT; i++) {
      const { x, y, z } = orbPosition(i, time);
      expect(Math.hypot(x, y, z)).toBeCloseTo(1);
    }
});
