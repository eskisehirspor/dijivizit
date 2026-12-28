import { describe, expect, it } from "vitest";

import { selectReconcilable } from "@/lib/shopier/reconcile";

const now = new Date("2027-01-20T12:00:00Z");
const order = (o: object) => ({
  id: "1",
  dateCreated: "2027-01-18T09:00:00+0300",
  paymentStatus: "paid",
  status: "unfulfilled",
  ...o,
});

describe("selectReconcilable", () => {
  it("keeps recent paid orders", () => {
    expect(selectReconcilable([order({})], now)).toHaveLength(1);
  });

  it("skips unpaid, cancelled, refunded, undated and old orders", () => {
    expect(
      selectReconcilable(
        [
          order({ paymentStatus: "unpaid" }),
          order({ status: "cancelled" }),
          order({ status: "refunded" }),
          order({ dateCreated: undefined }),
          order({ dateCreated: "2026-12-28T09:00:00+0300" }),
        ],
        now,
      ),
    ).toHaveLength(0);
  });

  it("never reaches back before the first real sale", () => {
    const early = new Date("2026-12-29T12:00:00Z");
    expect(
      selectReconcilable([order({ dateCreated: "2026-12-20T09:00:00+0300" })], early),
    ).toHaveLength(0);
  });
});
