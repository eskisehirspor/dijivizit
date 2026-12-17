"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { type ActionResult, failure, success } from "@/lib/action-result";
import { dedupeKeys, IMPORT_MAX_ROWS } from "@/lib/contacts/import";
import { normalizeContactPhone } from "@/lib/contacts/validation";
import { requireUser } from "@/lib/dal/auth";
import { importOwnContacts, listOwnContactKeys } from "@/lib/dal/contacts";
import { getOwnPlan } from "@/lib/dal/plan";
import { routes } from "@/lib/routes";
import { allowRequest } from "@/lib/security/rate-limit";

const rowSchema = z.object({
  fullName: z.string().max(300),
  phone: z.string().max(80),
  email: z.string().max(300),
  company: z.string().max(300),
  title: z.string().max(300),
});

const inputSchema = z.object({
  rows: z.array(rowSchema).min(1).max(IMPORT_MAX_ROWS),
  tag: z
    .string()
    .trim()
    .max(32)
    .transform((v) => v.toLocaleLowerCase("tr-TR").replace(/[^\p{L}\p{N}-]+/gu, "-")),
});

export type ImportSummary = {
  added: number;
  duplicates: number;
  invalid: number;
  overLimit: number;
};

const clip = (v: string, max: number) => {
  const t = v.trim();
  return t ? t.slice(0, max) : null;
};

/** Imports rows parsed in the browser. Every row is re-validated here; bad
 * phones or e-mails are dropped rather than failing the whole row. */
export async function importContactsAction(
  input: z.input<typeof inputSchema>,
): Promise<ActionResult<ImportSummary>> {
  const user = await requireUser();
  const parsed = inputSchema.safeParse(input);
  if (!parsed.success) return failure("contacts.import.errors.invalid");
  if (!(await allowRequest("FORM_LIMITER", `import:${user.id}`))) {
    return failure("contacts.import.errors.rateLimited");
  }

  const seen = await listOwnContactKeys();
  const plan = await getOwnPlan();
  let room =
    plan.contactLimit === null ? Infinity : Math.max(0, plan.contactLimit - plan.contactCount);

  const summary: ImportSummary = { added: 0, duplicates: 0, invalid: 0, overLimit: 0 };
  const toInsert: {
    full_name: string;
    phone: string | null;
    email: string | null;
    company: string | null;
    title: string | null;
    tags: string[];
  }[] = [];

  for (const r of parsed.data.rows) {
    const emailParsed = z.email().max(254).safeParse(r.email.trim().toLowerCase());
    const email = emailParsed.success ? emailParsed.data : null;
    const phone = normalizeContactPhone(r.phone);
    const name = r.fullName.trim().replace(/\s+/g, " ").slice(0, 120);
    if (name.length < 2 || (!email && !phone)) {
      summary.invalid++;
      continue;
    }
    const keys = dedupeKeys({ email, phone });
    if (keys.some((k) => seen.has(k))) {
      summary.duplicates++;
      continue;
    }
    if (room <= 0) {
      summary.overLimit++;
      continue;
    }
    keys.forEach((k) => seen.add(k));
    room--;
    toInsert.push({
      full_name: name,
      phone,
      email,
      company: clip(r.company, 120),
      title: clip(r.title, 120),
      tags: parsed.data.tag ? [parsed.data.tag] : [],
    });
  }

  if (toInsert.length) {
    const added = await importOwnContacts(toInsert);
    if (added === null) return failure("contacts.import.errors.saveFailed");
    summary.added = added;
  }

  revalidatePath(routes.contacts);
  return success(summary);
}
