"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { type ActionResult, failure, success } from "@/lib/action-result";
import { isStage, parseMoney } from "@/lib/contacts/pipeline";
import { contactSchema, followUpSchema, noteSchema } from "@/lib/contacts/validation";
import {
  addOwnFollowUp,
  addOwnNote,
  createOwnContact,
  createOwnTemplate,
  deleteOwnTemplate,
  recordOwnOpened,
  setOwnContactStage,
  setOwnDealValue,
  deleteOwnContact,
  deleteOwnFollowUp,
  deleteOwnNote,
  setOwnFollowUpDone,
  updateOwnContact,
} from "@/lib/dal/contacts";
import { getOwnPlan, setOwnWeeklyDigest } from "@/lib/dal/plan";
import { routes } from "@/lib/routes";

async function proOnly(): Promise<ActionResult | null> {
  const plan = await getOwnPlan();
  return plan.isPro ? null : failure("plan.errors.proRequired");
}

const id = z.uuid();

function fieldErrorsOf(error: z.ZodError): Record<string, string> {
  const result: Record<string, string> = {};
  for (const issue of error.issues) {
    const field = issue.path[0];
    if (typeof field === "string" && !(field in result)) result[field] = issue.message;
  }
  return result;
}

function readContact(formData: FormData) {
  return contactSchema.safeParse({
    fullName: formData.get("fullName") ?? "",
    phone: formData.get("phone") ?? "",
    email: formData.get("email") ?? "",
    company: formData.get("company") ?? "",
    title: formData.get("title") ?? "",
    metWhere: formData.get("metWhere") ?? "",
    tags: formData.get("tags") ?? "",
  });
}

export async function createContactAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const parsed = readContact(formData);
  if (!parsed.success) return failure("contacts.errors.form", fieldErrorsOf(parsed.error));

  const plan = await getOwnPlan();
  if (plan.contactLimit !== null && plan.contactCount >= plan.contactLimit) {
    return failure("plan.errors.contactLimit");
  }

  const newId = await createOwnContact(parsed.data);
  if (!newId) return failure("contacts.errors.saveFailed");

  revalidatePath(routes.contacts);
  redirect(routes.contact(newId));
}

export async function updateContactAction(
  contactId: string,
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  if (!id.safeParse(contactId).success) return failure("contacts.errors.saveFailed");
  const parsed = readContact(formData);
  if (!parsed.success) return failure("contacts.errors.form", fieldErrorsOf(parsed.error));

  const ok = await updateOwnContact(contactId, parsed.data);
  if (!ok) return failure("contacts.errors.saveFailed");

  revalidatePath(routes.contact(contactId));
  revalidatePath(routes.contacts);
  return success();
}

export async function deleteContactAction(contactId: string): Promise<ActionResult> {
  if (!id.safeParse(contactId).success) return failure("contacts.errors.saveFailed");
  const ok = await deleteOwnContact(contactId);
  if (!ok) return failure("contacts.errors.saveFailed");
  revalidatePath(routes.contacts);
  redirect(routes.contacts);
}

export async function addNoteAction(contactId: string, body: string): Promise<ActionResult> {
  if (!id.safeParse(contactId).success) return failure("contacts.errors.saveFailed");
  const parsed = noteSchema.safeParse({ body });
  if (!parsed.success) return failure(parsed.error.issues[0]?.message ?? "contacts.errors.form");
  const ok = await addOwnNote(contactId, parsed.data.body);
  if (!ok) return failure("contacts.errors.saveFailed");
  revalidatePath(routes.contact(contactId));
  return success();
}

export async function deleteNoteAction(contactId: string, noteId: string): Promise<ActionResult> {
  if (!id.safeParse(noteId).success) return failure("contacts.errors.saveFailed");
  const ok = await deleteOwnNote(noteId);
  if (!ok) return failure("contacts.errors.saveFailed");
  revalidatePath(routes.contact(contactId));
  return success();
}

export async function addFollowUpAction(
  contactId: string,
  dueOn: string,
  note: string,
): Promise<ActionResult> {
  if (!id.safeParse(contactId).success) return failure("contacts.errors.saveFailed");
  const parsed = followUpSchema.safeParse({ dueOn, note });
  if (!parsed.success) return failure(parsed.error.issues[0]?.message ?? "contacts.errors.form");
  const ok = await addOwnFollowUp(contactId, parsed.data);
  if (!ok) return failure("contacts.errors.saveFailed");
  revalidatePath(routes.contact(contactId));
  revalidatePath(routes.contacts);
  revalidatePath(routes.dashboard);
  return success();
}

export async function setFollowUpDoneAction(
  contactId: string,
  followUpId: string,
  done: boolean,
): Promise<ActionResult> {
  if (!id.safeParse(followUpId).success || typeof done !== "boolean") {
    return failure("contacts.errors.saveFailed");
  }
  const ok = await setOwnFollowUpDone(followUpId, done);
  if (!ok) return failure("contacts.errors.saveFailed");
  revalidatePath(routes.contact(contactId));
  revalidatePath(routes.contacts);
  revalidatePath(routes.dashboard);
  return success();
}

export async function deleteFollowUpAction(
  contactId: string,
  followUpId: string,
): Promise<ActionResult> {
  if (!id.safeParse(followUpId).success) return failure("contacts.errors.saveFailed");
  const ok = await deleteOwnFollowUp(followUpId);
  if (!ok) return failure("contacts.errors.saveFailed");
  revalidatePath(routes.contact(contactId));
  revalidatePath(routes.contacts);
  return success();
}

export async function setStageAction(contactId: string, stage: string): Promise<ActionResult> {
  if (!id.safeParse(contactId).success || !isStage(stage)) {
    return failure("contacts.errors.saveFailed");
  }
  const locked = await proOnly();
  if (locked) return locked;
  const ok = await setOwnContactStage(contactId, stage);
  if (!ok) return failure("contacts.errors.saveFailed");
  revalidatePath(routes.contact(contactId));
  revalidatePath(routes.contacts);
  return success();
}

export async function setDealValueAction(contactId: string, raw: string): Promise<ActionResult> {
  if (!id.safeParse(contactId).success) return failure("contacts.errors.saveFailed");
  const value = parseMoney(String(raw ?? ""));
  if (value === "invalid") return failure("contacts.errors.money");
  const locked = await proOnly();
  if (locked) return locked;
  const ok = await setOwnDealValue(contactId, value);
  if (!ok) return failure("contacts.errors.saveFailed");
  revalidatePath(routes.contact(contactId));
  revalidatePath(routes.contacts);
  return success();
}

const openedSchema = z.object({
  kind: z.enum(["whatsapp_opened", "phone_opened", "email_opened"]),
  template: z.string().trim().max(60).optional(),
});

/** Records that the owner opened a WhatsApp/phone/email link. Best effort, never blocks the link. */
export async function recordOpenedAction(
  contactId: string,
  kind: string,
  template?: string,
): Promise<ActionResult> {
  const parsed = openedSchema.safeParse({ kind, template });
  if (!id.safeParse(contactId).success || !parsed.success) {
    return failure("contacts.errors.saveFailed");
  }
  const ok = await recordOwnOpened(
    contactId,
    parsed.data.kind,
    parsed.data.template ? { template: parsed.data.template } : {},
  );
  if (!ok) return failure("contacts.errors.saveFailed");
  revalidatePath(routes.contact(contactId));
  return success();
}

const templateSchema = z.object({
  name: z.string().trim().min(1, "contacts.errors.templateName").max(60, "contacts.errors.tooLong"),
  body: z
    .string()
    .trim()
    .min(1, "contacts.errors.templateBody")
    .max(1000, "contacts.errors.tooLong"),
});

export async function createTemplateAction(name: string, body: string): Promise<ActionResult> {
  const parsed = templateSchema.safeParse({ name, body });
  if (!parsed.success) return failure(parsed.error.issues[0]?.message ?? "contacts.errors.form");
  const locked = await proOnly();
  if (locked) return locked;
  const ok = await createOwnTemplate(parsed.data);
  if (!ok) return failure("contacts.errors.templateLimit");
  revalidatePath(routes.messageTemplates);
  return success();
}

export async function deleteTemplateAction(templateId: string): Promise<ActionResult> {
  if (!id.safeParse(templateId).success) return failure("contacts.errors.saveFailed");
  const ok = await deleteOwnTemplate(templateId);
  if (!ok) return failure("contacts.errors.saveFailed");
  revalidatePath(routes.messageTemplates);
  return success();
}

export async function setWeeklyDigestAction(on: boolean): Promise<ActionResult> {
  const ok = await setOwnWeeklyDigest(on === true);
  if (!ok) return failure("contacts.digest.failed");
  revalidatePath(routes.contacts);
  return success();
}
