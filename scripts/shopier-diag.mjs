// Read-only Shopier check: lists webhook subscriptions and the latest orders
// (ids, dates, items, totals; no customer details). Run by shopier-diag.yml.
const { SHOPIER_PAT } = process.env;
if (!SHOPIER_PAT) {
  console.log("::error::SHOPIER_PAT is not set");
  process.exit(1);
}
const API = "https://api.shopier.com/v1";
async function get(path) {
  const res = await fetch(`${API}${path}`, {
    headers: { Authorization: `Bearer ${SHOPIER_PAT}`, Accept: "application/json" },
  });
  const text = await res.text();
  try {
    return { status: res.status, body: JSON.parse(text) };
  } catch {
    return { status: res.status, body: text.slice(0, 300) };
  }
}

const hooks = await get("/webhooks");
console.log("webhooks", hooks.status);
for (const h of Array.isArray(hooks.body) ? hooks.body : (hooks.body?.data ?? [])) {
  console.log(" -", h.id, h.event, h.url, h.status ?? h.active ?? "");
}
if (!Array.isArray(hooks.body) && !hooks.body?.data)
  console.log(JSON.stringify(hooks.body).slice(0, 400));

const orders = await get("/orders?limit=5&sort=dateCreated&order=desc");
console.log("orders", orders.status);
const list = Array.isArray(orders.body) ? orders.body : (orders.body?.data ?? []);
for (const o of list) {
  const items = (o.lineItems ?? o.items ?? []).map(
    (i) => `${i.quantity}x ${i.title ?? i.productId}`,
  );
  console.log(
    " -",
    o.id,
    o.dateCreated ?? o.createdAt,
    o.status,
    o.paymentStatus ?? "",
    o.totals?.total ?? o.total,
    items.join(", "),
  );
}
if (!list.length) console.log(JSON.stringify(orders.body).slice(0, 400));
