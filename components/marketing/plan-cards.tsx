import { Check } from "lucide-react";
import Link from "next/link";

import { FINISHES, formatTry, PRICING } from "@/lib/orders/finishes";
import { FREE_CONTACT_LIMIT } from "@/lib/plan";

const cardPrices = FINISHES.filter((f) => f.material !== "digital").map((f) => f.price);
const cheapestCard = Math.min(...cardPrices);

type Plan = {
  name: string;
  price: string;
  note: string;
  items: string[];
  cta: { label: string; href: string };
  featured?: boolean;
};

/** Free, Pro and the NFC card side by side. Prices come from finishes.ts / plan.ts. */
export function PlanCards({ registerHref }: { registerHref: string }) {
  const plans: Plan[] = [
    {
      name: "Ücretsiz",
      price: "0 TL",
      note: "Süresiz · kart gerekmez",
      items: [
        "Dijital profil, link ve QR kod",
        "Ziyaretçinin bilgi bırakma formu",
        `${FREE_CONTACT_LIMIT} kişiye kadar kişi listesi`,
        "Temel istatistik",
      ],
      cta: { label: "Ücretsiz başla", href: registerHref },
    },
    {
      name: "Pro",
      price: `${formatTry(PRICING.digitalYearlyFee)} / yıl`,
      note: `Aylık ${formatTry(PRICING.profileMonthlyFee)} karşılığı`,
      items: [
        "Sınırsız kişi, satış aşamaları ve kanban",
        "Fuar ve kampanya QR takibi",
        "AI sesli not ve WhatsApp şablonları",
        "AI kartvizit tarama",
      ],
      cta: { label: "Ücretsiz başla", href: registerHref },
      featured: true,
    },
    {
      name: "NFC kart",
      price: `${formatTry(cheapestCard)}'den`,
      note: "Tek seferlik · 1 yıl Pro dahil",
      items: [
        "Metal, ahşap ya da mat siyah PVC",
        "Telefona dokun, profil açılsın",
        "KDV dahil, kargo ücretsiz",
        "Okunmazsa ücretsiz değişim",
      ],
      cta: { label: "Kart seç", href: "/kartvizit" },
    },
  ];

  return (
    <div className="mt-12 flex flex-col gap-6 sm:mt-16">
      <div className="flex max-w-2xl flex-col gap-3">
        <p className="text-sm font-medium tracking-wide text-muted-foreground">Planlar</p>
        <h2 className="text-3xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-4xl">
          Ücretsiz başla. Kartı istediğinde al.
        </h2>
      </div>
      <ul className="grid gap-3 sm:gap-4 md:grid-cols-3">
        {plans.map((p) => (
          <li
            key={p.name}
            className={`flex items-center justify-between gap-4 rounded-3xl p-5 sm:flex-col sm:items-stretch sm:justify-start sm:gap-5 sm:p-7 ${
              p.featured ? "bg-neutral-950 text-white" : "bg-neutral-100"
            }`}
          >
            <div className="flex flex-col gap-1">
              <p
                className={`text-sm font-medium ${p.featured ? "text-white/60" : "text-muted-foreground"}`}
              >
                {p.name}
              </p>
              <p className="text-xl font-semibold tracking-tight sm:text-3xl">{p.price}</p>
              <p className={`text-sm ${p.featured ? "text-white/60" : "text-muted-foreground"}`}>
                {p.note}
              </p>
            </div>
            <ul className="hidden flex-1 flex-col gap-2.5 text-sm sm:flex">
              {p.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <Check
                    aria-hidden="true"
                    className={`mt-0.5 size-4 shrink-0 ${p.featured ? "text-white/70" : "text-neutral-500"}`}
                  />
                  <span className={p.featured ? "text-white/85" : "text-neutral-700"}>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href={p.cta.href}
              className={`inline-flex h-11 shrink-0 items-center justify-center rounded-full px-5 text-sm font-medium transition-transform active:scale-[0.98] ${
                p.featured
                  ? "bg-white text-neutral-950 hover:bg-white/90"
                  : "border border-neutral-300 bg-white hover:bg-neutral-50"
              }`}
            >
              {p.cta.label}
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href="/dijital-kartvizit-fiyatlari"
        className="self-start text-sm font-medium underline underline-offset-4"
      >
        Tüm dijital kartvizit fiyatları ve 3 yıllık maliyet karşılaştırması
      </Link>
    </div>
  );
}
