import { describe, expect, it } from "vitest";
import { buildFallbackAnalysis } from "./research-agent";

describe("buildFallbackAnalysis", () => {
  it("recommends invest for a strong growth company", () => {
    const result = buildFallbackAnalysis("NVIDIA");

    expect(result.recommendation).toBe("Invest");
    expect(result.score).toBeGreaterThan(70);
    expect(result.rationale).toContain("moat");
  });

  it("recommends pass for a speculative or risky name", () => {
    const result = buildFallbackAnalysis("Meme Coin Launchpad");

    expect(result.recommendation).toBe("Pass");
    expect(result.score).toBeLessThan(60);
  });
});
