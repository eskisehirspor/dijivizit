"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { type ActionResult, failure, success } from "@/lib/action-result";
import {
  addOwnCampaignSource,
  createOwnCampaign,
  deleteOwnCampaign,
  setOwnCardCampaign,
} from "@/lib/dal/campaigns";
import { getOwnPlan } from "@/lib/dal/plan";
import { routes } from "@/lib/routes";

const id = z.uuid();
const isoDate = z
  .string()
  .trim()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "campaigns.errors.date")
  .or(z.literal(""))
  .transform((v) => v || null);

const campaignSchema = z
  .object({
    name: z.string().trim().min(2, "campaigns.errors.name").max(80, "campaigns.errors.name"),
    location: z
      .string()
      .trim()
      .max(120, "campaigns.errors.location")
      .transform((v) => v || null),
    startsOn: isoDate,
    endsOn: isoDate,
  })
  .refine((v) => !v.startsOn || !v.endsOn || v.endsOn >= v.startsOn, {
    message: "campaigns.errors.dates",
  });

export async function createCampaignAction(input: {
  name: string;
  location: string;
  startsOn: string;
  endsOn: string;
}): Promise<ActionResult> {
  const parsed = campaignSchema.safeParse(input);
  if (!parsed.success) return failure(parsed.error.issues[0]?.message ?? "campaigns.errors.name");
  if (!(await getOwnPlan()).isPro) return failure("plan.errors.proRequired");
  const newId = await createOwnCampaign(parsed.data);
  if (!newId) return failure("campaigns.errors.failed");
  revalidatePath(routes.campaigns);
  redirect(routes.campaign(newId));
}

export async function deleteCampaignAction(campaignId: string): Promise<ActionResult> {
  if (!id.safeParse(campaignId).success) return failure("campaigns.errors.failed");
  const ok = await deleteOwnCampaign(campaignId);
  if (!ok) return failure("campaigns.errors.failed");
  revalidatePath(routes.campaigns);
  redirect(routes.campaigns);
}

const sourceSchema = z.object({
  label: z.string().trim().min(1, "campaigns.errors.label").max(60, "campaigns.errors.label"),
  kind: z.enum(["qr", "nfc"]),
});

export async function addSourceAction(
  campaignId: string,
  label: string,
  kind: string,
): Promise<ActionResult> {
  const parsed = sourceSchema.safeParse({ label, kind });
  if (!id.safeParse(campaignId).success) return failure("campaigns.errors.failed");
  if (!parsed.success) return failure(parsed.error.issues[0]?.message ?? "campaigns.errors.label");
  const ok = await addOwnCampaignSource(campaignId, parsed.data);
  if (!ok) return failure("campaigns.errors.sourceLimit");
  revalidatePath(routes.campaign(campaignId));
  revalidatePath(routes.cards);
  return success();
}

export async function attachCardAction(campaignId: string, cardId: string): Promise<ActionResult> {
  if (!id.safeParse(campaignId).success || !id.safeParse(cardId).success) {
    return failure("campaigns.errors.failed");
  }
  const ok = await setOwnCardCampaign(cardId, campaignId);
  if (!ok) return failure("campaigns.errors.failed");
  revalidatePath(routes.campaign(campaignId));
  revalidatePath(routes.cards);
  return success();
}

export async function detachCardAction(campaignId: string, cardId: string): Promise<ActionResult> {
  if (!id.safeParse(campaignId).success || !id.safeParse(cardId).success) {
    return failure("campaigns.errors.failed");
  }
  const ok = await setOwnCardCampaign(cardId, null);
  if (!ok) return failure("campaigns.errors.failed");
  revalidatePath(routes.campaign(campaignId));
  revalidatePath(routes.cards);
  return success();
}
