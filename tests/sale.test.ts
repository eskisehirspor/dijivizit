import { describe, expect, it } from "vitest";

import {
  FINISHES,
  maxSaleDiscountPercent,
  previousPrice,
  saleDiscountPercent,
} from "@/lib/orders/finishes";

const byId = (id: string) => FINISHES.find((f) => f.id === id)!;

describe("year-end sale", () => {
  it("shows the real previous price for metal and wood only", () => {
    expect(previousPrice(byId("black"))).toBe(4000);
    expect(previousPrice(byId("wood"))).toBe(2500);
    expect(previousPrice(byId("pvc-black"))).toBeUndefined();
    expect(previousPrice(byId("digital"))).toBeUndefined();
  });

  it("rounds the discount down", () => {
    expect(saleDiscountPercent(byId("gold"))).toBe(30);
    expect(saleDiscountPercent(byId("wood-light"))).toBe(44);
    expect(maxSaleDiscountPercent()).toBe(44);
  });
});
