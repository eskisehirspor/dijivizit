import Link from "next/link";
import { getTranslations } from "next-intl/server";

import { formatMoney } from "@/lib/contacts/pipeline";
import type { MemberReport } from "@/lib/team/report";
import { cn } from "@/lib/utils";

export const REPORT_PERIODS = ["30", "90", "tum"] as const;
export type ReportPeriod = (typeof REPORT_PERIODS)[number];

export async function TeamReport({
  members,
  total,
  names,
  period,
  hrefFor,
}: {
  members: MemberReport[];
  total: MemberReport;
  names: Map<string, string>;
  period: ReportPeriod;
  hrefFor: (p: ReportPeriod) => string;
}) {
  const t = await getTranslations("team.report");
  const pct = (r: number | null) => (r === null ? "—" : `%${Math.round(r * 100)}`);
  const cell = "px-4 py-2.5 text-right tabular-nums";
  const row = (r: MemberReport, name: string, strong = false) => (
    <tr key={r.userId} className={strong ? "bg-muted/40 font-medium" : undefined}>
      <th scope="row" className="px-4 py-2.5 text-left font-medium">
        {name}
      </th>
      <td className={cell}>{r.contacts}</td>
      <td className={cell}>
        {r.open}
        {r.openValue ? (
          <span className="block text-xs text-muted-foreground">{formatMoney(r.openValue)}</span>
        ) : null}
      </td>
      <td className={cell}>
        {r.won}
        {r.wonValue ? (
          <span className="block text-xs text-muted-foreground">{formatMoney(r.wonValue)}</span>
        ) : null}
      </td>
      <td className={cell}>{r.lost}</td>
      <td className={cell}>{pct(r.winRate)}</td>
    </tr>
  );

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h2 className="text-sm font-medium">{t("title")}</h2>
          <p className="text-xs text-pretty text-muted-foreground">{t("body")}</p>
        </div>
        <nav aria-label={t("period")} className="flex gap-1.5">
          {REPORT_PERIODS.map((p) => (
            <Link
              key={p}
              href={hrefFor(p)}
              aria-current={p === period ? "page" : undefined}
              className={cn(
                "rounded-full border px-3 py-1 text-xs",
                p === period
                  ? "border-foreground bg-foreground text-background"
                  : "border-border hover:bg-muted",
              )}
            >
              {t(`periods.${p}`)}
            </Link>
          ))}
        </nav>
      </div>
      <div className="overflow-x-auto rounded-lg border border-border/60">
        <table className="w-full min-w-[560px] text-sm">
          <thead className="text-xs text-muted-foreground">
            <tr className="border-b border-border/60">
              <th scope="col" className="px-4 py-2 text-left font-medium">
                {t("member")}
              </th>
              {(["contacts", "open", "won", "lost", "winRate"] as const).map((k) => (
                <th key={k} scope="col" className="px-4 py-2 text-right font-medium">
                  {t(`cols.${k}`)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {members.map((m) => row(m, names.get(m.userId) ?? t("former")))}
            {row(total, t("total"), true)}
          </tbody>
        </table>
      </div>
    </section>
  );
}
