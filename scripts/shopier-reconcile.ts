/**
 * Hourly safety net for Shopier's order.created webhook: reads the latest paid
 * orders and records the ones the site never heard about, through the same
 * handler the webhook uses (order row, a year of Pro or an invitation, e-mails).
 * Idempotent on the Shopier order id. Run by shopier-reconcile.yml.
 *
 * The repository and its Actions logs are public: log counts only, never
 * names, contact details, order numbers or amounts.
 */
import { getShopierConfig, handleShopierOrder } from "@/lib/shopier/handle";
import { parseShopierOrder } from "@/lib/shopier/order";
import { selectReconcilable, type ShopierListedOrder } from "@/lib/shopier/reconcile";
import { createAdminClient } from "@/lib/supabase/admin";

const { SHOPIER_PAT, DRY_RUN } = process.env;

async function main() {
  if (!SHOPIER_PAT) throw new Error("SHOPIER_PAT is not set");
  const res = await fetch("https://api.shopier.com/v1/orders?limit=50&sort=dateDesc", {
    headers: { Authorization: `Bearer ${SHOPIER_PAT}`, Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`Shopier orders: HTTP ${res.status}`);
  const body = (await res.json()) as ShopierListedOrder[] | { data?: ShopierListedOrder[] };
  const listed = Array.isArray(body) ? body : body.data;
  if (!Array.isArray(listed)) throw new Error("Shopier orders: unexpected response");

  const orders = selectReconcilable(listed);
  const { data: known, error } = await createAdminClient()
    .from("order_requests")
    .select("shopier_order_id")
    .in(
      "shopier_order_id",
      orders.map((o) => String(o.id)),
    );
  if (error) throw new Error("order_requests could not be read");
  const have = new Set((known ?? []).map((r) => r.shopier_order_id));
  const missing = orders.filter((o) => !have.has(String(o.id)));
  console.log(
    `listed ${listed.length}, recent and paid ${orders.length}, missing ${missing.length}`,
  );

  const { products } = await getShopierConfig();
  if (DRY_RUN) {
    for (const o of orders) {
      const p = parseShopierOrder(o, products);
      console.log(
        "parse check:",
        p
          ? `email ${!!p.email}, phone ${!!p.phone}, address ${!!p.address}, total ${p.total > 0}, products matched ${p.items.length > 0 && p.items.every((i) => i.finish)}`
          : "failed",
      );
    }
    return;
  }

  let failed = 0;
  for (const o of missing) {
    try {
      const result = await handleShopierOrder(o, products);
      console.log(`missing order: ${result}`);
      if (result === "invalid") failed++;
    } catch {
      failed++;
      console.log("missing order: failed");
    }
  }
  if (failed) throw new Error(`${failed} order(s) could not be recorded`);
}

main().catch((e: unknown) => {
  console.log(`::error::${e instanceof Error ? e.message : "failed"}`);
  process.exit(1);
});
