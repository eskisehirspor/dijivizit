import "server-only";

import { cache } from "react";

import { FREE_CONTACT_LIMIT, isProActive } from "@/lib/plan";
import { createClient } from "@/lib/supabase/server";

import { requireUser } from "./auth";

export type OwnPlan = {
  isPro: boolean;
  proUntil: string | null;
  contactCount: number;
  /** null on Pro (unlimited). */
  contactLimit: number | null;
  weeklyDigest: boolean;
};

export const getOwnPlan = cache(async (): Promise<OwnPlan> => {
  const user = await requireUser();
  const supabase = await createClient();
  const [{ data: profile }, { count }] = await Promise.all([
    supabase
      .from("profiles")
      .select("plan, pro_until, weekly_digest")
      .eq("id", user.id)
      .maybeSingle(),
    supabase
      .from("contacts")
      .select("id", { count: "exact", head: true })
      .eq("profile_id", user.id),
  ]);
  const isPro = isProActive(profile?.plan, profile?.pro_until);
  return {
    isPro,
    proUntil: profile?.pro_until ?? null,
    contactCount: count ?? 0,
    contactLimit: isPro ? null : FREE_CONTACT_LIMIT,
    weeklyDigest: profile?.weekly_digest ?? true,
  };
});

export async function setOwnWeeklyDigest(on: boolean): Promise<boolean> {
  const user = await requireUser();
  const supabase = await createClient();
  const { error } = await supabase.from("profiles").update({ weekly_digest: on }).eq("id", user.id);
  return !error;
}
