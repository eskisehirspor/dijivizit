import Link from "next/link";
import { getTranslations } from "next-intl/server";

import { NewCampaignForm } from "@/components/campaigns/campaign-forms";
import { PlanBanner } from "@/components/plan/plan-banner";
import { formatDay } from "@/lib/contacts/format";
import { listOwnCampaigns } from "@/lib/dal/campaigns";
import { getOwnPlan } from "@/lib/dal/plan";
import { routes } from "@/lib/routes";

export async function generateMetadata() {
  const t = await getTranslations("campaigns");
  return { title: t("title") };
}

export default async function CampaignsPage() {
  const [t, campaigns, plan] = await Promise.all([
    getTranslations("campaigns"),
    listOwnCampaigns(),
    getOwnPlan(),
  ]);

  return (
    <div className="flex animate-rise flex-col gap-10">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-2xl font-semibold tracking-tight text-balance">{t("title")}</h1>
        <p className="text-sm text-pretty text-muted-foreground">{t("subtitle")}</p>
      </div>

      <PlanBanner plan={plan} />

      {campaigns.length === 0 ? (
        <p className="rounded-lg border border-dashed border-border p-8 text-center text-sm text-pretty text-muted-foreground">
          {t("empty")}
        </p>
      ) : (
        <ul className="flex flex-col divide-y divide-border/60 rounded-lg border border-border/60">
          {campaigns.map((c) => {
            const when = [c.starts_on, c.ends_on]
              .filter((d): d is string => Boolean(d))
              .map((d) => formatDay(d))
              .join(" – ");
            return (
              <li key={c.id}>
                <Link
                  href={routes.campaign(c.id)}
                  className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-muted/40"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium">{c.name}</span>
                    <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                      {[c.location, when].filter(Boolean).join(" · ")}
                    </span>
                  </span>
                  <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
                    {t("sourcesCount", { count: c.sources })} ·{" "}
                    {t("contactsCount", { count: c.contacts })}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}

      <section className="flex flex-col gap-4 rounded-lg border border-border/60 p-6">
        <h2 className="text-sm font-medium">{t("new")}</h2>
        <NewCampaignForm locked={!plan.isPro} />
      </section>
    </div>
  );
}
