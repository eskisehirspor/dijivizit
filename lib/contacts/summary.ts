import { z } from "zod";

/** What goes to the model: no phone, e-mail or full name, only the CRM context. */
export type SummaryInput = {
  firstName: string;
  company: string | null;
  title: string | null;
  stage: string;
  dealValue: number | null;
  metWhere: string | null;
  today: string;
  notes: { date: string; body: string }[];
  followUps: { dueOn: string; note: string | null; done: boolean }[];
  events: { date: string; kind: string }[];
};

const STAGE_TR: Record<string, string> = {
  new: "Yeni",
  contacted: "İletişime geçildi",
  qualified: "Nitelikli",
  meeting: "Görüşme",
  proposal: "Teklif",
  won: "Kazanıldı",
  lost: "Kaybedildi",
};

export function summaryPrompt(input: SummaryInput): string {
  const notes = input.notes
    .slice(0, 20)
    .map((n) => `- ${n.date}: ${n.body.slice(0, 600)}`)
    .join("\n");
  const followUps = input.followUps
    .slice(0, 10)
    .map((f) => `- ${f.dueOn}${f.done ? " (tamamlandı)" : ""}${f.note ? `: ${f.note}` : ""}`)
    .join("\n");
  const events = input.events
    .slice(0, 30)
    .map((e) => `- ${e.date}: ${e.kind}`)
    .join("\n");
  return `Sen bir satış asistanısın. Aşağıda bir kişiyle ilgili CRM kayıtları var. Bugün ${input.today}.
Yalnızca bu kayıtlara dayan; kayıtlarda olmayan hiçbir bilgi, tarih ya da söz uydurma.

Kişi: ${input.firstName}${input.title ? `, ${input.title}` : ""}${input.company ? ` (${input.company})` : ""}
Aşama: ${STAGE_TR[input.stage] ?? input.stage}${input.dealValue ? ` · beklenen tutar ${input.dealValue} TL` : ""}${input.metWhere ? ` · tanışılan yer: ${input.metWhere}` : ""}

Notlar (yeniden eskiye):
${notes || "- yok"}

Hatırlatmalar:
${followUps || "- yok"}

Olaylar (yeniden eskiye; sistem kodlarıdır, özette Türkçe ifade et):
${events || "- yok"}

Yalnızca şu JSON'u döndür, başka metin yazma:
{"summary": "2-3 kısa cümlelik Türkçe özet: ne konuşuldu, şu an nerede (İngilizce kod kullanma)", "nextStep": "tek cümle: kayıtlara göre mantıklı bir sonraki adım", "openQuestions": ["kayıtlarda eksik olan, sorulması gereken en fazla 2 şey"]}`;
}

const clip = (max: number) =>
  z
    .string()
    .trim()
    .min(1)
    .transform((v) => (v.length > max ? `${v.slice(0, max - 1)}…` : v));

/** Lenient: long answers are clipped rather than thrown away. */
const schema = z.object({
  summary: clip(900),
  nextStep: clip(400),
  openQuestions: z
    .array(z.string())
    .default([])
    .transform((list) =>
      list
        .map((q) => q.trim())
        .filter(Boolean)
        .slice(0, 3)
        .map((q) => q.slice(0, 240)),
    ),
});

export type ContactSummary = z.output<typeof schema>;

export function parseSummary(text: string): ContactSummary | null {
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) return null;
  try {
    const parsed = schema.safeParse(JSON.parse(match[0]));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}
