import { Sparkles } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { PlanCompare } from "@/components/plan/plan-compare";
import { Button } from "@/components/ui/button";
import type { OwnPlan } from "@/lib/dal/plan";
import { PRO_PURCHASE_URL, proPeriod } from "@/lib/plan";

/** Pro status with its end date; the renew button appears in the last 30 days. */
async function ProStatus({ until }: { until: string | null }) {
  const t = await getTranslations("plan");
  const period = until ? proPeriod(until) : null;

  return (
    <section className="flex flex-col gap-3 rounded-lg border border-border/60 bg-muted/40 p-5 sm:flex-row sm:items-center sm:justify-between">
      <PlanCompare>
        <span className="text-sm font-medium">
          {t("proTitle")}
          {period ? ` · ${t("proUntil", { date: period.date })}` : ""}
          {period?.renew ? ` (${t("proDaysLeft", { days: period.days })})` : ""}
        </span>
        {period ? (
          <span className="text-xs text-pretty text-muted-foreground">{t("proAfter")}</span>
        ) : null}
      </PlanCompare>
      {period?.renew ? (
        <Button asChild className="h-10 shrink-0">
          <a href={PRO_PURCHASE_URL} target="_blank" rel="noreferrer">
            <Sparkles aria-hidden="true" className="size-4" />
            {t("proRenew")}
          </a>
        </Button>
      ) : null}
    </section>
  );
}

/** Free-plan usage and the way to Pro, or the end date of a running Pro plan. */
export async function PlanBanner({ plan }: { plan: OwnPlan }) {
  if (plan.isPro) return <ProStatus until={plan.proUntil} />;
  if (plan.contactLimit === null) return null;
  const t = await getTranslations("plan");
  const full = plan.contactCount >= plan.contactLimit;

  return (
    <section className="flex flex-col gap-3 rounded-lg border border-border/60 bg-muted/40 p-5 sm:flex-row sm:items-center sm:justify-between">
      <PlanCompare>
        <span className="text-sm font-medium">
          {full
            ? t("limitReached")
            : t("freeBanner", { count: plan.contactCount, limit: plan.contactLimit })}
        </span>
        <span className="text-xs text-pretty text-muted-foreground">{t("upgradeHint")}</span>
      </PlanCompare>
      <Button asChild className="h-10 shrink-0">
        <a href={PRO_PURCHASE_URL} target="_blank" rel="noreferrer">
          <Sparkles aria-hidden="true" className="size-4" />
          {t("upgrade")}
        </a>
      </Button>
    </section>
  );
}

export async function ProBadge() {
  const t = await getTranslations("plan");
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-border/60 px-2 py-0.5 text-[11px] text-muted-foreground">
      <Sparkles aria-hidden="true" className="size-3" />
      {t("proFeature")}
    </span>
  );
}
