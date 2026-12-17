/**
 * Voice-to-note: the owner dictates after a meeting; the model turns the
 * transcript into a clean note, tags, a follow-up and a WhatsApp draft.
 * Nothing is saved until the owner confirms each suggestion.
 */
import { z } from "zod";

export type VoiceNoteSuggestion = {
  summary: string;
  details: string[];
  tags: string[];
  followUp: { dueOn: string; task: string } | null;
  stage: string | null;
  whatsappDraft: string;
};

export const VOICE_STAGES = [
  "contacted",
  "qualified",
  "meeting",
  "proposal",
  "won",
  "lost",
] as const;

export function voiceNotePrompt(input: {
  transcript: string;
  contactFirstName: string;
  today: string;
  weekday: string;
}): string {
  return `You help a Turkish salesperson file a note after meeting someone. The note below was dictated (speech-to-text, may contain recognition errors). The contact's first name is "${input.contactFirstName}". Today is ${input.today} (${input.weekday}), Europe/Istanbul.

Dictated note:
"""
${input.transcript}
"""

Return ONLY this JSON object:
{"summary":"","details":[],"tags":[],"followUp":null,"stage":null,"whatsappDraft":""}

Rules (write all text in Turkish):
- summary: one or two clean sentences of what happened, fixing obvious speech-recognition errors. No invented facts.
- details: up to 5 short facts that were actually said (needs, promises, products, budget, dates).
- tags: up to 4 short lowercase single-word or hyphenated tags (e.g. "mobilya", "katalog", "fuar"). Only from what was said.
- followUp: if a next action or a time was said, {"dueOn":"YYYY-MM-DD","task":"short task"}; resolve relative days ("cuma", "yarın", "haftaya") from today; if nothing was said, null.
- stage: if the note clearly says where things stand, one of ${VOICE_STAGES.join(", ")}; otherwise null.
- whatsappDraft: a short, warm, professional WhatsApp message from the salesperson to ${input.contactFirstName}, using "siz" form, referencing what was promised. No placeholders, no emojis, max 400 characters.
- Never add phone numbers, emails, prices or promises that were not said.`;
}

const schema = z.object({
  summary: z
    .string()
    .trim()
    .min(1)
    .transform((v) => (v.length > 600 ? `${v.slice(0, 599)}…` : v)),
  details: z
    .array(z.string())
    .catch([])
    .transform((l) =>
      l
        .map((d) => d.trim())
        .filter(Boolean)
        .slice(0, 5)
        .map((d) => d.slice(0, 160)),
    ),
  tags: z
    .array(
      z
        .string()
        .transform((t) =>
          t.trim().toLocaleLowerCase("tr-TR").replace(/^#/, "").replace(/\s+/g, "-"),
        )
        .pipe(z.string().min(1).max(30)),
    )
    .catch([])
    .transform((l) => l.slice(0, 4)),
  followUp: z
    .object({
      dueOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      task: z.string().trim().min(1).max(200),
    })
    .nullable()
    .catch(null),
  stage: z.enum(VOICE_STAGES).nullable().catch(null),
  whatsappDraft: z
    .string()
    .trim()
    .catch("")
    .transform((v) => v.slice(0, 600)),
});

/** Parses the model's answer; null when it is not usable. Follow-ups in the past are dropped. */
export function parseVoiceNote(text: string, today: string): VoiceNoteSuggestion | null {
  const match = /\{[\s\S]*\}/.exec(text);
  if (!match) return null;
  let raw: unknown;
  try {
    raw = JSON.parse(match[0]);
  } catch {
    return null;
  }
  const parsed = schema.safeParse(raw);
  if (!parsed.success) return null;
  const v = parsed.data;
  return {
    ...v,
    followUp: v.followUp && v.followUp.dueOn >= today ? v.followUp : null,
  };
}
