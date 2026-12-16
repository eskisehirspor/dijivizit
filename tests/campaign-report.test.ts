import { describe, expect, it } from "vitest";

import { buildCampaignReport } from "@/lib/campaigns/report";

describe("buildCampaignReport", () => {
  it("counts views, unique visitors, saves and the pipeline per source", () => {
    const r = buildCampaignReport(
      [
        { card_id: "a", event_type: "profile_view", visitor_id: "v1" },
        { card_id: "a", event_type: "profile_view", visitor_id: "v1" },
        { card_id: "a", event_type: "profile_view", visitor_id: "v2" },
        { card_id: "b", event_type: "profile_view", visitor_id: "v3" },
        { card_id: "b", event_type: "vcard_download", visitor_id: "v3" },
        { card_id: null, event_type: "profile_view", visitor_id: "v9" },
      ],
      [
        { card_id: "a", stage: "new", deal_value: null },
        { card_id: "a", stage: "meeting", deal_value: 5000 },
        { card_id: "b", stage: "won", deal_value: 12000 },
        { card_id: "b", stage: "lost", deal_value: 3000 },
      ],
    );
    expect(r.views).toBe(4);
    expect(r.visitors).toBe(3);
    expect(r.saves).toBe(1);
    expect(r.contacts).toBe(4);
    expect(r.qualified).toBe(2);
    expect(r.meetings).toBe(2);
    expect(r.won).toBe(1);
    expect(r.wonValue).toBe(12000);
    expect(r.captureRate).toBeCloseTo(4 / 3);
    expect(r.bySource.get("a")).toEqual({ views: 3, visitors: 2, saves: 0, contacts: 2 });
    expect(r.bySource.get("b")).toEqual({ views: 1, visitors: 1, saves: 1, contacts: 2 });
  });

  it("has no capture rate without visitors", () => {
    expect(buildCampaignReport([], []).captureRate).toBeNull();
  });
});
