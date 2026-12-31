import { describe, expect, it } from "vitest";

import { FINISHES, maxSaleDiscountPercent, previousPrice } from "@/lib/orders/finishes";

describe("year-end sale", () => {
  it("is over: no struck-through price or discount anywhere", () => {
    expect(FINISHES.map(previousPrice).every((p) => p === undefined)).toBe(true);
    expect(maxSaleDiscountPercent()).toBeUndefined();
  });
});
