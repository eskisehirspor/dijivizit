"use server";

import { z } from "zod";

import { type ActionResult, failure, success } from "@/lib/action-result";
import { istanbulToday } from "@/lib/contacts/format";
import { type ContactSummary, parseSummary, summaryPrompt } from "@/lib/contacts/summary";
import { firstName } from "@/lib/contacts/templates";
import { requireUser } from "@/lib/dal/auth";
import { getOwnContact, listOwnInteractions } from "@/lib/dal/contacts";
import { getOwnPlan } from "@/lib/dal/plan";
import { serverEnv } from "@/lib/env/server";
import { allowRequest } from "@/lib/security/rate-limit";

const MODEL = "claude-haiku-5-5";

/** On-demand summary of a contact's own CRM records. Sends no phone, e-mail or
 * surname; stores nothing. */
export async function summarizeContactAction(
  contactId: string,
): Promise<ActionResult<ContactSummary>> {
  const user = await requireUser();
  if (!z.uuid().safeParse(contactId).success) return failure("summary.errors.failed");
  if (!(await getOwnPlan()).isPro) return failure("plan.errors.proRequired");
  if (!serverEnv.ANTHROPIC_API_KEY) return failure("summary.errors.unavailable");
  if (!(await allowRequest("FORM_LIMITER", `summary:${user.id}`))) {
    return failure("summary.errors.rateLimited");
  }
  const [contact, events] = await Promise.all([
    getOwnContact(contactId),
    listOwnInteractions(contactId),
  ]);
  if (!contact) return failure("summary.errors.failed");
  if (contact.notes.length === 0 && events.length <= 1) return failure("summary.errors.empty");

  const prompt = summaryPrompt({
    firstName: firstName(contact.full_name),
    company: contact.company,
    title: contact.title,
    stage: contact.stage,
    dealValue: contact.deal_value,
    metWhere: contact.met_where,
    today: istanbulToday(),
    notes: contact.notes.map((n) => ({ date: n.created_at.slice(0, 10), body: n.body })),
    followUps: contact.followUps.map((f) => ({
      dueOn: f.due_on,
      note: f.note,
      done: Boolean(f.done_at),
    })),
    events: events.map((e) => ({ date: e.created_at.slice(0, 10), kind: e.kind })),
  });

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
        messages: [{ role: "user", content: prompt }],
      }),
    }).finally(() => clearTimeout(timer));
    if (!res.ok) {
      console.error("Contact summary failed:", res.status);
      return failure("summary.errors.failed");
    }
    const body = (await res.json()) as { content?: { type: string; text?: string }[] };
    const text = body.content?.find((c) => c.type === "text")?.text ?? "";
    const summary = parseSummary(text);
    if (!summary) console.error("Contact summary unparsable, length:", text.length);
    return summary ? success(summary) : failure("summary.errors.failed");
  } catch (error) {
    console.error("Contact summary failed:", error instanceof Error ? error.name : "unknown");
    return failure("summary.errors.failed");
  }
}
