import { describe, expect, it } from "vitest";

import { proPeriod } from "@/lib/plan";

describe("proPeriod", () => {
  it("formats the end date in Istanbul time", () => {
    const now = new Date("2026-12-28T10:00:00Z");
    expect(proPeriod("2027-12-28T10:17:10Z", now)).toMatchObject({
      date: "28 Aralık 2027",
      renew: false,
    });
    expect(proPeriod("2027-01-10T22:30:00Z", now).date).toBe("11 Ocak 2027");
  });

  it("offers renewal in the last 30 days", () => {
    const now = new Date("2027-12-01T00:00:00Z");
    expect(proPeriod("2027-12-11T00:00:00Z", now)).toMatchObject({ days: 10, renew: true });
  });
});
