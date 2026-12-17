/** Team sales report built from contacts the team's cards collected. Only recorded data. */

export type ReportContact = {
  profile_id: string;
  stage: string;
  deal_value: number | null;
  created_at: string;
};

export type MemberReport = {
  userId: string;
  contacts: number;
  open: number;
  openValue: number;
  won: number;
  wonValue: number;
  lost: number;
  /** won / (won + lost), null until something closed. */
  winRate: number | null;
};

export function buildTeamReport(
  contacts: ReportContact[],
  memberIds: string[],
  sinceIso: string | null,
): { members: MemberReport[]; total: MemberReport } {
  const empty = (userId: string): MemberReport => ({
    userId,
    contacts: 0,
    open: 0,
    openValue: 0,
    won: 0,
    wonValue: 0,
    lost: 0,
    winRate: null,
  });
  const byMember = new Map(memberIds.map((id) => [id, empty(id)]));
  const total = empty("total");

  for (const c of contacts) {
    if (sinceIso && c.created_at < sinceIso) continue;
    const m = byMember.get(c.profile_id) ?? empty(c.profile_id);
    byMember.set(c.profile_id, m);
    const value = Number(c.deal_value ?? 0);
    for (const r of [m, total]) {
      r.contacts += 1;
      if (c.stage === "won") {
        r.won += 1;
        r.wonValue += value;
      } else if (c.stage === "lost") r.lost += 1;
      else {
        r.open += 1;
        r.openValue += value;
      }
    }
  }
  for (const r of [...byMember.values(), total]) {
    r.winRate = r.won + r.lost > 0 ? r.won / (r.won + r.lost) : null;
  }
  const members = [...byMember.values()].sort(
    (a, b) => b.wonValue - a.wonValue || b.contacts - a.contacts,
  );
  return { members, total };
}

/** ISO timestamp `days` days before now; null for the whole history. */
export function periodStart(days: number | null, now = new Date()): string | null {
  return days === null ? null : new Date(now.getTime() - days * 86400000).toISOString();
}
