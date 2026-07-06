import { describe, expect, it } from "vitest";
import { buildFallbackAnalysis, extractJsonPayload } from "./research-agent";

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

  it("extracts JSON payloads from a model response", () => {
    const payload = extractJsonPayload('```json\n{"company":"NVIDIA","score":82,"recommendation":"Invest"}\n```');

    expect(payload).toContain('"company":"NVIDIA"');
    expect(payload).toContain('"recommendation":"Invest"');
  });

  it("gives richer business descriptions a noticeably stronger score", () => {
    const basic = buildFallbackAnalysis("AI startup");
    const rich = buildFallbackAnalysis("AI cloud platform");

    expect(rich.score - basic.score).toBeGreaterThan(10);
  });

  it("returns different fallback scores for different company names", () => {
    const first = buildFallbackAnalysis("Polar Tech");
    const second = buildFallbackAnalysis("Aurora Systems");

    expect(first.score).not.toBe(second.score);
  });
});
