import { Sparkles } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Button } from "@/components/ui/button";
import type { OwnPlan } from "@/lib/dal/plan";
import { PRO_PURCHASE_URL } from "@/lib/plan";

/** Free-plan usage and the way to Pro. Renders nothing on Pro. */
export async function PlanBanner({ plan }: { plan: OwnPlan }) {
  if (plan.isPro || plan.contactLimit === null) return null;
  const t = await getTranslations("plan");
  const full = plan.contactCount >= plan.contactLimit;

  return (
    <section className="flex flex-col gap-3 rounded-lg border border-border/60 bg-muted/40 p-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium">
          {full
            ? t("limitReached")
            : t("freeBanner", { count: plan.contactCount, limit: plan.contactLimit })}
        </p>
        <p className="text-xs text-pretty text-muted-foreground">{t("upgradeHint")}</p>
      </div>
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
