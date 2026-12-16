/** Message templates with {ad}-style variables, filled in before WhatsApp opens. */

export const TEMPLATE_VARIABLES = ["ad", "adsoyad", "sirket", "benim_adim", "kartim"] as const;

export type TemplateContext = {
  contactName: string;
  company: string | null;
  ownerName: string | null;
  cardUrl: string;
};

export type DefaultTemplate = { key: string; name: string; body: string };

/** Shown when the owner has not written templates of their own. */
export const DEFAULT_TEMPLATES: DefaultTemplate[] = [
  {
    key: "met",
    name: "Tanıştıktan sonra",
    body: "Merhaba {ad}, bugün tanıştığımıza memnun oldum. Ben {benim_adim}. Bilgilerim burada, rehberine kaydedebilirsin: {kartim}",
  },
  {
    key: "catalog",
    name: "Katalog / bilgi",
    body: "Merhaba {ad}, konuştuğumuz katalog ve fiyat bilgisini iletiyorum. Sorun olursa buradan yazabilirsin. {benim_adim}",
  },
  {
    key: "meeting",
    name: "Görüşme ayarlama",
    body: "Merhaba {ad}, {sirket} için konuştuğumuz konuyu görüşmek isterim. Bu hafta hangi gün uygun?",
  },
  {
    key: "proposal",
    name: "Teklif takibi",
    body: "Merhaba {ad}, gönderdiğim teklifi inceleme fırsatın oldu mu? Sorularını memnuniyetle yanıtlarım.",
  },
];

export function firstName(fullName: string): string {
  return fullName.trim().split(/\s+/)[0] ?? fullName.trim();
}

/** Replaces known variables; unknown {words} stay as typed. Empty company reads "firmanız". */
export function fillTemplate(body: string, ctx: TemplateContext): string {
  const values: Record<(typeof TEMPLATE_VARIABLES)[number], string> = {
    ad: firstName(ctx.contactName),
    adsoyad: ctx.contactName.trim(),
    sirket: ctx.company?.trim() || "firmanız",
    benim_adim: ctx.ownerName?.trim() || "",
    kartim: ctx.cardUrl,
  };
  return body
    .replace(/\{(\w+)\}/g, (match, key: string) =>
      key in values ? values[key as keyof typeof values] : match,
    )
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\s+([.,!?])/g, "$1")
    .trim();
}
