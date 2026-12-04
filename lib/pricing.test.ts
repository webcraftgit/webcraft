import { describe, expect, it } from "vitest";
import { CURRENCIES, TIERS, bandRange, carePlan, estimate, fillPrices, fmt, minPrice, tierPrice } from "./pricing";

const NBSP = String.fromCharCode(0xa0);

describe("regional pricing", () => {
  it("formats each currency the way its market writes it", () => {
    expect(fmt(3500, "pl", "PLN")).toBe(`3${NBSP}500${NBSP}zł`);
    expect(fmt(3500, "en", "PLN")).toBe(`3,500${NBSP}PLN`);
    expect(fmt(1900, "en", "USD")).toBe("$1,900");
    expect(fmt(1500, "en", "GBP")).toBe("£1,500");
    expect(fmt(1900, "pl", "USD")).toBe(`1${NBSP}900${NBSP}USD`);
  });

  it("keeps PLN as the canonical list", () => {
    for (const t of TIERS) expect(tierPrice(t.id, "PLN")).toEqual({ from: t.from, upTo: t.upTo });
    expect(carePlan("PLN")).toBe(149);
  });

  it("every list keeps the tier order and sane ranges", () => {
    for (const c of CURRENCIES) {
      const froms = TIERS.map((t) => tierPrice(t.id, c).from);
      expect([...froms].sort((a, b) => a - b)).toEqual(froms);
      for (const t of TIERS) {
        const p = tierPrice(t.id, c);
        // fixed-scope tiers stay fixed in every currency
        expect(p.upTo === undefined).toBe(t.upTo === undefined);
        if (p.upTo !== undefined) expect(p.upTo).toBeGreaterThan(p.from);
      }
      expect(minPrice(c)).toBe(froms[0]);
    }
  });

  it("estimates in the selected currency", () => {
    expect(estimate("launch", null, "USD")).toMatchObject({ low: 1900, high: null });
    const biz = estimate("business", "none", "GBP")!;
    expect(biz.high).toBe(6900);
    expect(biz.low).toBeGreaterThan(3900);
    expect(biz.low).toBeLessThanOrEqual(6900);
  });

  it("labels budget bands per currency", () => {
    expect(bandRange("lt5k", "en", "USD")).toEqual({ kind: "under", value: "$2,500" });
    expect(bandRange("gt20k", "en", "GBP")).toEqual({ kind: "over", value: "£8,000+" });
    expect(bandRange("unsure", "en", "USD")).toBeNull();
  });

  it("fills FAQ price placeholders", () => {
    expect(fillPrices("at {hourly}/h, logo from {logoFrom}", "en", "USD")).toBe("at $75/h, logo from $500");
    expect(fillPrices("{cheapSite}", "pl", "PLN")).toBe(`3${NBSP}000${NBSP}zł`);
  });
});
