/** Pipeline stages of a contact, in board order. Labels live in messages (contacts.stages). */
export const STAGES = [
  "new",
  "contacted",
  "qualified",
  "meeting",
  "proposal",
  "won",
  "lost",
] as const;
export type Stage = (typeof STAGES)[number];

export const OPEN_STAGES: readonly Stage[] = [
  "new",
  "contacted",
  "qualified",
  "meeting",
  "proposal",
];

export function isStage(value: unknown): value is Stage {
  return typeof value === "string" && (STAGES as readonly string[]).includes(value);
}

export type PipelineRow = { stage: string; deal_value: number | null };

export type PipelineSummary = {
  counts: Record<Stage, number>;
  /** Sum of deal values still in play (new … proposal). */
  openValue: number;
  wonValue: number;
  /** won / (won + lost), null until something has been decided. */
  winRate: number | null;
  /** Share of all contacts that reached "won". */
  conversionRate: number | null;
  total: number;
};

export function summarizePipeline(rows: PipelineRow[]): PipelineSummary {
  const counts = Object.fromEntries(STAGES.map((s) => [s, 0])) as Record<Stage, number>;
  let openValue = 0;
  let wonValue = 0;
  for (const r of rows) {
    if (!isStage(r.stage)) continue;
    counts[r.stage] += 1;
    const v = Number(r.deal_value ?? 0);
    if (r.stage === "won") wonValue += v;
    else if (r.stage !== "lost") openValue += v;
  }
  const decided = counts.won + counts.lost;
  const total = rows.length;
  return {
    counts,
    openValue: Math.round(openValue * 100) / 100,
    wonValue: Math.round(wonValue * 100) / 100,
    winRate: decided > 0 ? counts.won / decided : null,
    conversionRate: total > 0 ? counts.won / total : null,
    total,
  };
}

/** "12.500 TL" — whole lira unless there are kuruş. */
export function formatMoney(value: number): string {
  return `${new Intl.NumberFormat("tr-TR", {
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value)} TL`;
}

/** Parses "12.500", "12500,50", "12 500 TL" into a number; null when empty or invalid. */
export function parseMoney(raw: string): number | null | "invalid" {
  const s = raw.replace(/TL|₺|\s/gi, "").trim();
  if (!s) return null;
  // Turkish style: dots group thousands, comma marks decimals.
  const normalized = s.includes(",")
    ? s.replace(/\./g, "").replace(",", ".")
    : s.replace(/\.(?=\d{3}(\D|$))/g, "");
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) return "invalid";
  const n = Number(normalized);
  return n >= 0 && n < 1e10 ? n : "invalid";
}
