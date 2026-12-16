import "server-only";

import { buildCampaignReport, type CampaignReport } from "@/lib/campaigns/report";
import type { CampaignRow, CardRow } from "@/lib/db/tables";
import { createClient } from "@/lib/supabase/server";

import { requireUser } from "./auth";

export type Campaign = Pick<
  CampaignRow,
  "id" | "name" | "location" | "starts_on" | "ends_on" | "created_at"
>;
export type CampaignSource = Pick<
  CardRow,
  "id" | "slug" | "label" | "is_active" | "assigned_to" | "kind" | "created_at"
>;

const CAMPAIGN_COLUMNS = "id, name, location, starts_on, ends_on, created_at";

export async function listOwnCampaigns(): Promise<
  (Campaign & { sources: number; contacts: number })[]
> {
  const user = await requireUser();
  const supabase = await createClient();
  const { data: campaigns } = await supabase
    .from("campaigns")
    .select(CAMPAIGN_COLUMNS)
    .eq("owner_id", user.id)
    .order("created_at", { ascending: false })
    .limit(100);
  if (!campaigns || campaigns.length === 0) return [];

  const { data: cards } = await supabase
    .from("cards")
    .select("id, campaign_id")
    .in(
      "campaign_id",
      campaigns.map((c) => c.id),
    );
  const cardCampaign = new Map((cards ?? []).map((c) => [c.id, c.campaign_id]));
  const { data: contacts } = cardCampaign.size
    ? await supabase
        .from("contacts")
        .select("card_id")
        .eq("profile_id", user.id)
        .in("card_id", [...cardCampaign.keys()])
        .limit(20000)
    : { data: [] as { card_id: string | null }[] };

  const sources = new Map<string, number>();
  for (const c of cards ?? []) {
    if (c.campaign_id) sources.set(c.campaign_id, (sources.get(c.campaign_id) ?? 0) + 1);
  }
  const contactCount = new Map<string, number>();
  for (const c of contacts ?? []) {
    const camp = c.card_id ? cardCampaign.get(c.card_id) : null;
    if (camp) contactCount.set(camp, (contactCount.get(camp) ?? 0) + 1);
  }
  return campaigns.map((c) => ({
    ...c,
    sources: sources.get(c.id) ?? 0,
    contacts: contactCount.get(c.id) ?? 0,
  }));
}

export async function getOwnCampaign(id: string): Promise<{
  campaign: Campaign;
  sources: CampaignSource[];
  report: CampaignReport;
} | null> {
  const user = await requireUser();
  const supabase = await createClient();
  const { data: campaign } = await supabase
    .from("campaigns")
    .select(CAMPAIGN_COLUMNS)
    .eq("id", id)
    .eq("owner_id", user.id)
    .maybeSingle();
  if (!campaign) return null;

  const { data: sources } = await supabase
    .from("cards")
    .select("id, slug, label, is_active, assigned_to, kind, created_at")
    .eq("campaign_id", id)
    .order("created_at", { ascending: true });
  const ids = (sources ?? []).map((s) => s.id);

  const [{ data: events }, { data: contacts }] = ids.length
    ? await Promise.all([
        supabase
          .from("analytics_events")
          .select("card_id, event_type, visitor_id")
          .in("card_id", ids)
          .in("event_type", ["profile_view", "vcard_download", "wallet_add"])
          .limit(50000),
        supabase
          .from("contacts")
          .select("card_id, stage, deal_value")
          .in("card_id", ids)
          .limit(20000),
      ])
    : [{ data: [] }, { data: [] }];

  return {
    campaign,
    sources: sources ?? [],
    report: buildCampaignReport(events ?? [], contacts ?? []),
  };
}

export async function createOwnCampaign(input: {
  name: string;
  location: string | null;
  startsOn: string | null;
  endsOn: string | null;
}): Promise<string | null> {
  const user = await requireUser();
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("campaigns")
    .insert({
      owner_id: user.id,
      name: input.name,
      location: input.location,
      starts_on: input.startsOn,
      ends_on: input.endsOn,
    })
    .select("id")
    .single();
  if (error) console.error("createOwnCampaign failed:", error.message);
  return data?.id ?? null;
}

export async function deleteOwnCampaign(id: string): Promise<boolean> {
  const user = await requireUser();
  const supabase = await createClient();
  const { error } = await supabase.from("campaigns").delete().eq("id", id).eq("owner_id", user.id);
  return !error;
}

/** A new QR source (or a placeholder for an NFC card) inside the campaign. */
export async function addOwnCampaignSource(
  campaignId: string,
  input: { label: string; kind: "qr" | "nfc" },
): Promise<boolean> {
  const user = await requireUser();
  const supabase = await createClient();
  const { error } = await supabase.from("cards").insert({
    owner_id: user.id,
    assigned_to: user.id,
    label: input.label,
    kind: input.kind,
    campaign_id: campaignId,
  });
  if (error) console.error("addOwnCampaignSource failed:", error.message);
  return !error;
}

/** Moves an existing own card (e.g. the physical NFC card) into a campaign or out of it. */
export async function setOwnCardCampaign(
  cardId: string,
  campaignId: string | null,
): Promise<boolean> {
  const user = await requireUser();
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("cards")
    .update({ campaign_id: campaignId })
    .eq("id", cardId)
    .eq("owner_id", user.id)
    .select("id");
  if (error) console.error("setOwnCardCampaign failed:", error.message);
  return !error && (data?.length ?? 0) === 1;
}

/** Own cards that are not in any campaign yet, to attach. */
export async function listOwnFreeCards(): Promise<
  Pick<CardRow, "id" | "label" | "slug" | "kind">[]
> {
  const user = await requireUser();
  const supabase = await createClient();
  const { data } = await supabase
    .from("cards")
    .select("id, label, slug, kind")
    .eq("owner_id", user.id)
    .is("campaign_id", null)
    .order("created_at", { ascending: true });
  return data ?? [];
}
