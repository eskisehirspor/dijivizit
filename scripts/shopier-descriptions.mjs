// Applies the descriptions in scripts/shopier-catalog.json to the live Shopier
// products one by one, and stops if title, price, stock, type or photos changed.
// ONLY=<finish> limits it to one product. Run by shopier-descriptions.yml.
import fs from "node:fs";

const { SHOPIER_PAT, ONLY } = process.env;
if (!SHOPIER_PAT) {
  console.log("::error::SHOPIER_PAT is not set");
  process.exit(1);
}

async function api(path, init = {}) {
  const res = await fetch(`https://api.shopier.com/v1${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${SHOPIER_PAT}`,
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  });
  const text = await res.text();
  try {
    return { ok: res.ok, status: res.status, body: JSON.parse(text) };
  } catch {
    return { ok: res.ok, status: res.status, body: text };
  }
}

const facts = (p) =>
  JSON.stringify([p.title, p.priceData?.price, p.stockQuantity, p.type, p.media?.length]);

const catalog = JSON.parse(fs.readFileSync("scripts/shopier-catalog.json", "utf8"));
const items = catalog.filter((i) => i.type === "physical" && (!ONLY || i.finish === ONLY));
if (items.length === 0) {
  console.log("::error::No matching product");
  process.exit(1);
}
for (const item of items) {
  const before = await api(`/products/${item.id}`);
  if (!before.ok) {
    console.log(`::error::GET ${item.finish} ${before.status}`);
    process.exit(1);
  }
  const put = await api(`/products/${item.id}`, {
    method: "PUT",
    body: JSON.stringify({ description: item.description }),
  });
  const after = await api(`/products/${item.id}`);
  const same = after.ok && facts(before.body) === facts(after.body);
  console.log(`RESULT ${item.finish}: PUT ${put.status}, other fields unchanged: ${same}`);
  console.log(`RESULT   before ${facts(before.body)} after ${facts(after.body)}`);
  if (!put.ok || !same) {
    console.log(`::error::${JSON.stringify(put.body).slice(0, 400)}`);
    process.exit(1);
  }
}
