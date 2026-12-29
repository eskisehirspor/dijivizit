/** Card finishes offered on dijivizit.com, in display order. */
export const FINISHES = [
  {
    id: "black",
    label: "Siyah metal",
    note: "Mat siyah metal, açık renk UV baskı.",
    slug: "siyah-metal",
    name: "Siyah Metal NFC Kartvizit",
    material: "metal",
    price: 2999,
  },
  {
    id: "silver",
    label: "Gümüş",
    note: "Mat fırçalanmış gümüş, koyu UV baskı.",
    slug: "gumus-metal",
    name: "Gümüş Metal NFC Kartvizit",
    material: "metal",
    price: 2999,
  },
  {
    id: "gold",
    label: "Gold",
    note: "Mat fırçalanmış gold, koyu UV baskı.",
    slug: "gold-metal",
    name: "Gold Metal NFC Kartvizit",
    material: "metal",
    price: 2999,
  },
  {
    id: "wood",
    label: "Koyu ahşap",
    note: "Koyu ahşap, UV baskı logo.",
    slug: "koyu-ahsap",
    name: "Koyu Ahşap NFC Kartvizit",
    material: "wood",
    price: 1599,
  },
  {
    id: "wood-light",
    label: "Açık ahşap",
    note: "Açık ahşap, UV baskı logo.",
    slug: "acik-ahsap",
    name: "Açık Ahşap NFC Kartvizit",
    material: "wood",
    price: 1599,
  },
  {
    id: "pvc-black",
    label: "Siyah mat PVC",
    note: "Mat siyah PVC, kadife dokulu yüzey.",
    slug: "siyah-mat-pvc",
    name: "Siyah Mat PVC NFC Kartvizit",
    material: "pvc",
    price: 1399,
  },
  {
    id: "digital",
    label: "Dijital (kartsız)",
    note: "Fiziksel kart yok: profil linki ve QR kod. Mesajla, e-posta imzasında, sosyal medyada paylaşırsın.",
    slug: "dijital-kartvizit-qr",
    name: "Dijital Kartvizit (Link + QR)",
    material: "digital",
    price: 59.9,
  },
] as const;

export type FinishId = (typeof FINISHES)[number]["id"];
export type Finish = (typeof FINISHES)[number];

export const FINISH_IDS = FINISHES.map((f) => f.id) as [FinishId, ...FinishId[]];

export function isFinishId(value: unknown): value is FinishId {
  return typeof value === "string" && (FINISH_IDS as readonly string[]).includes(value);
}

/** True for the card-less product: a monthly profile with a link and QR code. */
export function isDigital(finish: Finish): boolean {
  return finish.material === "digital";
}

/** Physical cards only, for pickers and renders that show a card. */
export const CARD_FINISHES = FINISHES.filter((f) => f.material !== "digital");

/** "2.999 TL" for cards; the card-less profile is free ("Ücretsiz"), and an
 * explicit amount for it is the monthly Pro price ("59,90 TL/ay"). */
export function formatPrice(finish: Finish, amount?: number): string {
  if (isDigital(finish)) return amount === undefined ? "Ücretsiz" : `${formatTry(amount)}/ay`;
  return formatTry(amount ?? finish.price);
}

/** Amount actually charged for one unit: the card price, or a year up front for digital. */
export function chargePerUnit(finish: Finish): number {
  return isDigital(finish) ? PRICING.digitalYearlyFee : finish.price;
}

/** Order total in TRY, after the bulk discount. */
export function orderTotal(finish: Finish, quantity: number): number {
  const discount = quantity >= PRICING.bulkMinQuantity ? PRICING.bulkDiscountPercent / 100 : 0;
  return Math.round(chargePerUnit(finish) * (1 - discount) * quantity * 100) / 100;
}

/** Product shape for analytics events. */
export function analyticsItem(finish: Finish) {
  return { id: finish.id, name: finish.name, price: chargePerUnit(finish) };
}

/**
 * Year-end sale banner and struck-through prices. The previous prices are the
 * ones actually charged before the 30 Nov 2026 price cut, so the discount is
 * real; PVC is not on sale. Ended 31 Dec 2026. A new sale needs previous
 * prices that were really charged, so update PREVIOUS_PRICE before turning it on.
 */
export const SALE: { active: boolean; label: string; lastDay: string } = {
  active: false,
  label: "Büyük Yıl Sonu İndirimi",
  lastDay: "31 Aralık",
};

const PREVIOUS_PRICE: Partial<Record<Finish["material"], number>> = { metal: 4000, wood: 2500 };

/** The pre-sale price to show struck through, if this finish is on sale. */
export function previousPrice(finish: Finish): number | undefined {
  if (!SALE.active) return undefined;
  const prev = PREVIOUS_PRICE[finish.material];
  return prev && prev > finish.price ? prev : undefined;
}

/** Discount against the previous price, rounded down so it never overstates. */
export function saleDiscountPercent(finish: Finish): number | undefined {
  const prev = previousPrice(finish);
  return prev ? Math.floor((1 - finish.price / prev) * 100) : undefined;
}

/** Largest sale discount across finishes, for "%44'e varan" headlines. */
export function maxSaleDiscountPercent(): number | undefined {
  const all = FINISHES.map(saleDiscountPercent).filter((x): x is number => x !== undefined);
  return all.length ? Math.max(...all) : undefined;
}

/** Promises shown across the site. */
export const PROMISES = {
  /** From payment to the door; suffixes attach: `${delivery}nde`. */
  delivery: "3–5 iş günü",
  /** Card-less digital product: link and QR by e-mail. */
  digitalDeliveryHours: 2,
} as const;

/** Money-back window in days: the legal 14, extended to 30 for the PVC card. */
export function returnDays(finish: Finish): number {
  return finish.material === "pvc" ? 30 : 14;
}

export function finishLabel(id: FinishId): string {
  return FINISHES.find((f) => f.id === id)!.label;
}

export function getFinishBySlug(slug: string): Finish | undefined {
  return FINISHES.find((f) => f.slug === slug);
}

/** Pricing terms shown on the site. Prices are per card in TRY, VAT included. */
export const PRICING = {
  bulkMinQuantity: 10,
  bulkDiscountPercent: 20,
  freeShipping: true,
  profileFreeYears: 1,
  profileMonthlyFee: 59.9,
  /** The card-less digital product is billed a year up front. */
  digitalYearlyFee: 718.8,
} as const;

/** Unit price after the bulk discount for the given quantity. */
export function unitPrice(finish: Finish, quantity: number): number {
  const discount = quantity >= PRICING.bulkMinQuantity ? PRICING.bulkDiscountPercent / 100 : 0;
  return Math.round(finish.price * (1 - discount) * 100) / 100;
}

/** "2.999 TL", "59,90 TL". */
export function formatTry(amount: number): string {
  const decimals = Number.isInteger(amount) ? 0 : 2;
  return `${amount.toLocaleString("tr-TR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })} TL`;
}
