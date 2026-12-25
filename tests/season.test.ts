import { describe, expect, it } from "vitest";

import { isChristmas, seasonScript } from "@/components/season/window";

describe("Christmas theme window", () => {
  it.each([
    [new Date(2026, 11, 23, 23, 59), false],
    [new Date(2026, 11, 25, 12), true],
    [new Date(2026, 11, 31, 23, 59, 59), true],
    [new Date(2027, 0, 1), false],
    [new Date(2027, 11, 25), false],
  ])("%s → %s", (now, expected) => expect(isChristmas(now)).toBe(expected));

  it("the head script uses the same dates", () => {
    expect(seasonScript).toContain("new Date(2026,11,24)");
    expect(seasonScript).toContain("new Date(2027,0,1)");
  });
});
