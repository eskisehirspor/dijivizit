import type { ShopierOrder } from "@/lib/shopier/order";

/** An order as GET /orders returns it: the webhook payload plus its date and status. */
export type ShopierListedOrder = ShopierOrder & {
  dateCreated?: string;
  status?: string;
};

/** The first real sale (25 Dec 2026) is already recorded; older orders were tests. */
const SINCE = Date.parse("2026-12-25T00:00:00+03:00");
const WINDOW_DAYS = 14;

/** Paid orders of the last two weeks that were not cancelled or refunded. */
export function selectReconcilable(
  orders: ShopierListedOrder[],
  now = new Date(),
): ShopierListedOrder[] {
  const from = Math.max(SINCE, now.getTime() - WINDOW_DAYS * 86_400_000);
  return orders.filter((o) => {
    const at = Date.parse(o.dateCreated ?? "");
    return (
      o.id !== undefined &&
      Number.isFinite(at) &&
      at >= from &&
      o.paymentStatus === "paid" &&
      !/cancel|refund/i.test(o.status ?? "")
    );
  });
}
