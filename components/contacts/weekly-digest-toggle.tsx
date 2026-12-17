"use client";

import { useTranslations } from "next-intl";
import { useOptimistic, useTransition } from "react";
import { toast } from "sonner";

import { setWeeklyDigestAction } from "@/app/actions/contacts";
import { Switch } from "@/components/ui/switch";

export function WeeklyDigestToggle({ on }: { on: boolean }) {
  const t = useTranslations("contacts.digest");
  const [optimistic, setOptimistic] = useOptimistic(on);
  const [, startTransition] = useTransition();

  return (
    <div id="haftalik-ozet" className="flex max-w-2xl scroll-mt-24 items-start gap-3">
      <Switch
        id="weekly-digest"
        checked={optimistic}
        onCheckedChange={(next) =>
          startTransition(async () => {
            setOptimistic(next);
            const res = await setWeeklyDigestAction(next);
            if (!res.ok) toast.error(t("failed"));
          })
        }
        className="mt-0.5"
      />
      <label htmlFor="weekly-digest" className="flex flex-col gap-0.5">
        <span className="text-sm font-medium">{t("label")}</span>
        <span className="text-xs text-pretty text-muted-foreground">{t("hint")}</span>
      </label>
    </div>
  );
}
