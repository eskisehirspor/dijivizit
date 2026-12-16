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
