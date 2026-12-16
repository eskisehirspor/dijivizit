import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { z } from "zod";

import {
  AddSourceForm,
  DeleteCampaignButton,
  SourceList,
} from "@/components/campaigns/campaign-forms";
import { formatDay } from "@/lib/contacts/format";
import { formatMoney } from "@/lib/contacts/pipeline";
import { getOwnCampaign, listOwnFreeCards } from "@/lib/dal/campaigns";
import { clientEnv } from "@/lib/env/client";
import { routes } from "@/lib/routes";

type Props = { params: Promise<{ campaignId: string }> };

export async function generateMetadata({ params }: Props) {
  const { campaignId } = await params;
  const data = z.uuid().safeParse(campaignId).success ? await getOwnCampaign(campaignId) : null;
  return { title: data?.campaign.name ?? "Kampanya" };
}

export default async function CampaignPage({ params }: Props) {
  const { campaignId } = await params;
  if (!z.uuid().safeParse(campaignId).success) notFound();
  const [t, data, freeCards] = await Promise.all([
    getTranslations("campaigns"),
    getOwnCampaign(campaignId),
    listOwnFreeCards(),
  ]);
  if (!data) notFound();
  const { campaign, sources, report } = data;
  const when = [campaign.starts_on, campaign.ends_on]
    .filter((d): d is string => Boolean(d))
    .map((d) => formatDay(d))
    .join(" – ");

  // The funnel: each step is a recorded count, left to right.
  const funnel = [
    { label: t("report.views"), value: report.views },
    { label: t("report.visitors"), value: report.visitors },
    { label: t("report.contacts"), value: report.contacts },
    { label: t("report.qualified"), value: report.qualified },
    { label: t("report.meetings"), value: report.meetings },
    { label: t("report.won"), value: report.won },
  ];
  const top = Math.max(1, ...funnel.map((f) => f.value));

  return (
    <div className="flex animate-rise flex-col gap-10">
      <div className="flex flex-col gap-2">
        <p>
          <Link
            href={routes.campaigns}
            className="text-sm font-medium text-foreground underline underline-offset-4 transition-colors hover:text-muted-foreground"
          >
            {t("back")}
          </Link>
        </p>
        <h1 className="pt-3 text-2xl font-semibold tracking-tight text-balance">{campaign.name}</h1>
        {campaign.location || when ? (
          <p className="text-sm text-muted-foreground">
            {[campaign.location, when].filter(Boolean).join(" · ")}
          </p>
        ) : null}
      </div>

      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-sm font-medium">{t("report.title")}</h2>
          <p className="text-xs text-pretty text-muted-foreground">{t("report.hint")}</p>
        </div>
        <ol className="flex flex-col gap-2">
          {funnel.map((f) => (
            <li key={f.label} className="grid grid-cols-[9rem_1fr_3rem] items-center gap-3 text-sm">
              <span className="text-xs text-muted-foreground">{f.label}</span>
              <span className="h-2 overflow-hidden rounded-full bg-muted">
                <span
                  className="block h-full rounded-full bg-foreground"
                  style={{ width: `${(f.value / top) * 100}%` }}
                />
              </span>
              <span className="text-right font-medium tabular-nums">{f.value}</span>
            </li>
          ))}
        </ol>
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border/60 bg-border/60 sm:grid-cols-3">
          {[
            { label: t("report.saves"), value: String(report.saves) },
            {
              label: t("report.captureRate"),
              value:
                report.captureRate === null
                  ? t("report.none")
                  : `%${Math.round(report.captureRate * 100)}`,
            },
            { label: t("report.wonValue"), value: formatMoney(report.wonValue) },
          ].map((item) => (
            <div key={item.label} className="flex flex-col gap-1 bg-background px-4 py-3">
              <dt className="text-xs text-muted-foreground">{item.label}</dt>
              <dd className="text-lg font-semibold tracking-tight tabular-nums">{item.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-sm font-medium">{t("sources.title")}</h2>
          <p className="text-xs text-pretty text-muted-foreground">{t("sources.hint")}</p>
        </div>
        <SourceList
          campaignId={campaign.id}
          baseUrl={clientEnv.NEXT_PUBLIC_SITE_URL}
          sources={sources.map((s) => {
            const st = report.bySource.get(s.id);
            return {
              id: s.id,
              slug: s.slug,
              label: s.label,
              kind: s.kind,
              views: st?.views ?? 0,
              visitors: st?.visitors ?? 0,
              contacts: st?.contacts ?? 0,
            };
          })}
        />
        <AddSourceForm campaignId={campaign.id} freeCards={freeCards} />
      </section>

      <DeleteCampaignButton campaignId={campaign.id} />
    </div>
  );
}
