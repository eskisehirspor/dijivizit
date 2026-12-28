import { formatDate } from "@/lib/i18n/format";

/** Free vs Pro. The database enforces the same rules (is_pro, contacts_free_limit). */
export const FREE_CONTACT_LIMIT = 25;

/** "Kartsız dijital kartvizit, 1 yıl" on Shopier: buying it makes the account Pro for a year. */
export const PRO_PURCHASE_URL = "https://www.shopier.com/dijivizitcom/52522609";
export const PRO_YEARLY_PRICE_TL = 718.8;

export function isProActive(
  plan: string | null | undefined,
  proUntil: string | null | undefined,
  now = new Date(),
): boolean {
  if (plan !== "pro") return false;
  return proUntil === null || proUntil === undefined || new Date(proUntil) > now;
}

/** End date (Istanbul) and days left of a Pro period; renewal is offered in the last 30 days. */
export function proPeriod(until: string, now = new Date()) {
  const end = new Date(until);
  const days = Math.max(0, Math.ceil((end.getTime() - now.getTime()) / 86_400_000));
  const date = formatDate(end, undefined, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Istanbul",
  });
  return { date, days, renew: days <= 30 };
}
