import { describe, expect, it } from "vitest";

import {
  CARD_FINISHES,
  FINISHES,
  formatPrice,
  formatTry,
  getFinishBySlug,
  isDigital,
  orderTotal,
  unitPrice,
} from "@/lib/orders/finishes";
import { productJsonLd } from "@/lib/marketing/products";

const black = FINISHES.find((f) => f.id === "black")!;
const wood = FINISHES.find((f) => f.id === "wood")!;

describe("finish pricing", () => {
  it("charges the list price below the bulk threshold", () => {
    expect(unitPrice(black, 1)).toBe(2799);
    expect(unitPrice(wood, 9)).toBe(1399);
  });

  it("applies the bulk discount from 10 cards", () => {
    expect(unitPrice(black, 10)).toBe(2239.2);
    expect(unitPrice(wood, 25)).toBe(1119.2);
  });

  it("formats Turkish lira", () => {
    expect(formatTry(2799)).toBe("2.799 TL");
    expect(formatTry(59.9)).toBe("59,90 TL");
  });

  it("finds finishes by product slug", () => {
    expect(getFinishBySlug("siyah-metal")?.id).toBe("black");
    expect(getFinishBySlug("yok")).toBeUndefined();
  });

  it("puts the list price in the product structured data", () => {
    const ld = productJsonLd(black);
    expect(ld.offers.price).toBe("2799.00");
    expect(ld.offers.priceCurrency).toBe("TRY");
  });
});

describe("digital product", () => {
  const digital = FINISHES.find((f) => f.id === "digital")!;

  it("is free, Pro is monthly, and it stays out of the card picker", () => {
    expect(formatPrice(digital)).toBe("Ücretsiz");
    expect(formatPrice(digital, digital.price)).toBe("59,90 TL/ay");
    expect(formatPrice(black)).toBe("2.799 TL");
    expect(isDigital(digital)).toBe(true);
    expect(CARD_FINISHES.some((f) => (f.id as string) === "digital")).toBe(false);
  });

  it("is a free offer with no shipping in the structured data", () => {
    const ld = productJsonLd(digital) as Record<string, unknown> & {
      offers: Record<string, unknown>;
    };
    expect(ld.offers.price).toBe("0.00");
    expect(ld.offers.priceSpecification).toBeUndefined();
    expect(ld.offers.shippingDetails).toBeUndefined();
    expect(ld.material).toBeUndefined();
  });
});

describe("order totals", () => {
  it("charges cards per piece and the digital card a year up front", () => {
    const digital = FINISHES.find((f) => f.id === "digital")!;
    expect(orderTotal(black, 2)).toBe(5598);
    expect(orderTotal(black, 10)).toBe(22392);
    expect(orderTotal(digital, 1)).toBe(718.8);
    expect(orderTotal(digital, 10)).toBe(5750.4);
  });
});
