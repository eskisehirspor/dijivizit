import { describe, expect, it } from "vitest";

import { buildTeamReport } from "@/lib/team/report";

describe("team report", () => {
  const contacts = [
    { profile_id: "a", stage: "won", deal_value: 1000, created_at: "2026-12-10T00:00:00Z" },
    { profile_id: "a", stage: "lost", deal_value: 500, created_at: "2026-12-11T00:00:00Z" },
    { profile_id: "a", stage: "proposal", deal_value: 300, created_at: "2026-10-01T00:00:00Z" },
    { profile_id: "b", stage: "new", deal_value: null, created_at: "2026-12-12T00:00:00Z" },
  ];

  it("sums per member and in total, members without contacts included", () => {
    const { members, total } = buildTeamReport(contacts, ["a", "b", "c"], null);
    expect(members[0]).toMatchObject({
      userId: "a",
      contacts: 3,
      won: 1,
      wonValue: 1000,
      lost: 1,
      open: 1,
      openValue: 300,
      winRate: 0.5,
    });
    expect(members.find((m) => m.userId === "c")).toMatchObject({ contacts: 0, winRate: null });
    expect(total).toMatchObject({ contacts: 4, open: 2, won: 1, lost: 1 });
  });

  it("filters by period", () => {
    const { total } = buildTeamReport(contacts, ["a", "b"], "2026-11-17T00:00:00Z");
    expect(total.contacts).toBe(3);
    expect(total.openValue).toBe(0);
  });
});
