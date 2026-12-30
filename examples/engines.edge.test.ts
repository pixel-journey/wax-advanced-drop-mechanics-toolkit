import { describe, expect, it } from "vitest";
import { applyPityBonus, calculatePityChance, remainingAllowance } from "./engines";

const config = {
  baseRareChance: 0.01,
  pityIncreasePerAttempt: 0.01,
  maxPity: 0.5,
};

describe("hard pity jumps over the soft cap, and a full allowance is zero", () => {
  it("keeps attempt 99 at 0.5 and returns 1 at attempt 100", () => {
    expect(calculatePityChance(99, { ...config, hardPityAt: 100 })).toBe(0.5);
    expect(calculatePityChance(100, { ...config, hardPityAt: 100 })).toBe(1);
    const clamped = applyPityBonus(
      [
        { name: "high", chance: 0.8 },
        { name: "low", chance: 0.2 },
      ],
      0.3,
    );
    expect(clamped[0].adjustedChance).toBe(1);
    expect(clamped[1].adjustedChance).toBe(0.5);
    expect(applyPityBonus([{ name: "low", chance: 0.2 }], -0.5)[0].adjustedChance).toBe(0);
    expect(remainingAllowance(4, 5)).toBe(1);
    expect(remainingAllowance(5, 5)).toBe(0);
  });
});
