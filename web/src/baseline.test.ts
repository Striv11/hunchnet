import { describe, expect, it } from "vitest";
import { NGram } from "./baseline";

describe("NGram", () => {
  it("starts uniform and predictions sum to 1", () => {
    const g = new NGram(4);
    expect(g.observe(0)).toBeCloseTo(Math.log(4), 6);
    expect(g.predict().reduce((a, b) => a + b, 0)).toBeCloseTo(1, 6);
  });

  it("learns a cycle", () => {
    const g = new NGram(3, 1);
    let last = 0;
    for (let i = 0; i < 60; i++) last = g.observe(i % 3);
    expect(last).toBeLessThan(0.1);
  });

  it("rejects out-of-range symbols", () => {
    expect(() => new NGram(3).observe(3)).toThrow(RangeError);
  });
});
