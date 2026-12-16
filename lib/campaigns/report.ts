import { isStage, STAGES, type Stage } from "@/lib/contacts/pipeline";

export type CampaignEvent = {
  card_id: string | null;
  event_type: string;
  visitor_id: string | null;
};
export type CampaignContact = { card_id: string | null; stage: string; deal_value: number | null };

export type SourceStats = { views: number; visitors: number; saves: number; contacts: number };

export type CampaignReport = {
  views: number;
  visitors: number;
  /** vCard downloads + Apple Wallet adds: the visitor kept your details. */
  saves: number;
  contacts: number;
  stages: Record<Stage, number>;
  /** Contacts that reached qualified or later (won included, lost excluded). */
  qualified: number;
  meetings: number;
  won: number;
  wonValue: number;
  /** contacts / visitors; null without visitors. */
  captureRate: number | null;
  bySource: Map<string, SourceStats>;
};

const SAVE_EVENTS = new Set(["vcard_download", "wallet_add"]);
const QUALIFIED: Stage[] = ["qualified", "meeting", "proposal", "won"];
const MEETING_OR_LATER: Stage[] = ["meeting", "proposal", "won"];

/** Everything here comes from recorded rows; nothing is estimated. */
export function buildCampaignReport(
  events: CampaignEvent[],
  contacts: CampaignContact[],
): CampaignReport {
  const stages = Object.fromEntries(STAGES.map((s) => [s, 0])) as Record<Stage, number>;
  const bySource = new Map<string, SourceStats>();
  const source = (id: string) => {
    let s = bySource.get(id);
    if (!s) {
      s = { views: 0, visitors: 0, saves: 0, contacts: 0 };
      bySource.set(id, s);
    }
    return s;
  };
  const visitors = new Set<string>();
  const visitorsBySource = new Map<string, Set<string>>();
  let views = 0;
  let saves = 0;

  for (const e of events) {
    if (!e.card_id) continue;
    if (e.event_type === "profile_view") {
      views += 1;
      source(e.card_id).views += 1;
      if (e.visitor_id) {
        visitors.add(e.visitor_id);
        const set = visitorsBySource.get(e.card_id) ?? new Set<string>();
        set.add(e.visitor_id);
        visitorsBySource.set(e.card_id, set);
      }
    } else if (SAVE_EVENTS.has(e.event_type)) {
      saves += 1;
      source(e.card_id).saves += 1;
    }
  }
  for (const [id, set] of visitorsBySource) source(id).visitors = set.size;

  let won = 0;
  let wonValue = 0;
  for (const c of contacts) {
    if (c.card_id) source(c.card_id).contacts += 1;
    const st = isStage(c.stage) ? c.stage : "new";
    stages[st] += 1;
    if (st === "won") {
      won += 1;
      wonValue += Number(c.deal_value ?? 0);
    }
  }

  return {
    views,
    visitors: visitors.size,
    saves,
    contacts: contacts.length,
    stages,
    qualified: QUALIFIED.reduce((n, s) => n + stages[s], 0),
    meetings: MEETING_OR_LATER.reduce((n, s) => n + stages[s], 0),
    won,
    wonValue: Math.round(wonValue * 100) / 100,
    captureRate: visitors.size > 0 ? contacts.length / visitors.size : null,
    bySource,
  };
}
