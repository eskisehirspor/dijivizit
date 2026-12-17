"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { type ActionResult, failure, success } from "@/lib/action-result";
import { istanbulToday } from "@/lib/contacts/format";
import { isStage } from "@/lib/contacts/pipeline";
import { firstName } from "@/lib/contacts/templates";
import {
  parseVoiceNote,
  type VoiceNoteSuggestion,
  voiceNotePrompt,
} from "@/lib/contacts/voice-note";
import { requireUser } from "@/lib/dal/auth";
import {
  addOwnFollowUp,
  addOwnNote,
  getOwnContact,
  setOwnContactStage,
  updateOwnContactTags,
} from "@/lib/dal/contacts";
import { getOwnPlan } from "@/lib/dal/plan";
import { serverEnv } from "@/lib/env/server";
import { routes } from "@/lib/routes";
import { allowRequest } from "@/lib/security/rate-limit";

const MODEL = "claude-haiku-5-5";
const id = z.uuid();
const transcriptSchema = z
  .string()
  .trim()
  .min(5, "voice.errors.short")
  .max(4000, "voice.errors.long");

/**
 * Sends only the dictated text and the contact's first name (no phone, email
 * or other records) and returns suggestions. Saves nothing.
 */
export async function analyzeVoiceNoteAction(
  contactId: string,
  transcript: string,
): Promise<ActionResult<VoiceNoteSuggestion>> {
  const user = await requireUser();
  if (!id.safeParse(contactId).success) return failure("voice.errors.failed");
  const text = transcriptSchema.safeParse(transcript);
  if (!text.success) return failure(text.error.issues[0]?.message ?? "voice.errors.short");
  if (!(await getOwnPlan()).isPro) return failure("plan.errors.proRequired");
  if (!serverEnv.ANTHROPIC_API_KEY) return failure("voice.errors.unavailable");
  if (!(await allowRequest("FORM_LIMITER", `voice:${user.id}`))) {
    return failure("voice.errors.rateLimited");
  }
  const contact = await getOwnContact(contactId);
  if (!contact) return failure("voice.errors.failed");

  const today = istanbulToday();
  const weekday = new Intl.DateTimeFormat("tr-TR", {
    weekday: "long",
    timeZone: "Europe/Istanbul",
  }).format(new Date());

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 25_000);
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      signal: controller.signal,
      headers: {
        "x-api-key": serverEnv.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 2000,
        thinking: { type: "disabled" },
        messages: [
          {
            role: "user",
            content: voiceNotePrompt({
              transcript: text.data,
              contactFirstName: firstName(contact.full_name),
              today,
              weekday,
            }),
          },
        ],
      }),
    }).finally(() => clearTimeout(timer));
    if (!res.ok) {
      console.error("Voice note failed:", res.status);
      return failure("voice.errors.failed");
    }
    const body = (await res.json()) as { content?: { type: string; text?: string }[] };
    const suggestion = parseVoiceNote(
      body.content?.find((c) => c.type === "text")?.text ?? "",
      today,
    );
    if (!suggestion) {
      console.error("Voice note unparsable");
      return failure("voice.errors.failed");
    }
    return success(suggestion);
  } catch (error) {
    console.error("Voice note failed:", error instanceof Error ? error.name : "unknown");
    return failure("voice.errors.failed");
  }
}

const applySchema = z.object({
  note: z.string().trim().min(1).max(2000),
  tags: z.array(z.string().trim().min(1).max(30)).max(10),
  followUp: z
    .object({ dueOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), task: z.string().trim().max(200) })
    .nullable(),
  stage: z.string().nullable(),
});

/** Saves the parts of the suggestion the owner kept. */
export async function applyVoiceNoteAction(
  contactId: string,
  input: z.input<typeof applySchema>,
): Promise<ActionResult> {
  if (!id.safeParse(contactId).success) return failure("voice.errors.failed");
  const parsed = applySchema.safeParse(input);
  if (!parsed.success) return failure("voice.errors.failed");
  const contact = await getOwnContact(contactId);
  if (!contact) return failure("voice.errors.failed");
  const v = parsed.data;

  const ok = await addOwnNote(contactId, v.note);
  if (!ok) return failure("contacts.errors.saveFailed");

  if (v.tags.length > 0) {
    const merged = [...new Set([...contact.tags, ...v.tags])].slice(0, 10);
    await updateOwnContactTags(contactId, merged);
  }
  if (v.followUp && v.followUp.dueOn >= istanbulToday()) {
    await addOwnFollowUp(contactId, { dueOn: v.followUp.dueOn, note: v.followUp.task || null });
  }
  if (v.stage && isStage(v.stage) && v.stage !== contact.stage && (await getOwnPlan()).isPro) {
    await setOwnContactStage(contactId, v.stage);
  }

  revalidatePath(routes.contact(contactId));
  revalidatePath(routes.contacts);
  return success();
}
