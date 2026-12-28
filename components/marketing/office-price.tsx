"use client";

import { MessageCircle, Minus, Plus } from "lucide-react";
import { useState } from "react";

import { CONTACT } from "@/lib/contact";
import {
  CARD_FINISHES,
  PRICING,
  formatTry,
  orderTotal,
  unitPrice,
  type FinishId,
} from "@/lib/orders/finishes";
import { cn } from "@/lib/utils";

const MAX = 100;

/** Card count × finish → total, with the bulk discount; the quote request opens in WhatsApp. */
export function OfficePrice() {
  const [count, setCount] = useState<number>(PRICING.bulkMinQuantity);
  const [id, setId] = useState<FinishId>("black");
  const finish = CARD_FINISHES.find((f) => f.id === id)!;
  const total = orderTotal(finish, count);
  const saved = finish.price * count - total;
  const missing = PRICING.bulkMinQuantity - count;
  const text = `Merhaba, emlak ofisimiz için ${count} adet ${finish.name} istiyoruz.`;
  const step = (d: number) => setCount((c) => Math.min(MAX, Math.max(1, c + d)));

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between gap-6 border-b border-white/15 pb-8">
        <p id="danisman-sayisi" className="text-lg">
          Danışman sayısı
        </p>
        <div className="flex items-center gap-2" role="group" aria-labelledby="danisman-sayisi">
          <button
            type="button"
            aria-label="Bir azalt"
            disabled={count <= 1}
            onClick={() => step(-1)}
            className="flex size-11 items-center justify-center rounded-full border border-white/25 transition-transform active:scale-[0.96] disabled:opacity-30"
          >
            <Minus className="size-4" />
          </button>
          <output className="w-16 text-center text-4xl font-semibold tracking-tight tabular-nums">
            {count}
          </output>
          <button
            type="button"
            aria-label="Bir artır"
            disabled={count >= MAX}
            onClick={() => step(1)}
            className="flex size-11 items-center justify-center rounded-full border border-white/25 transition-transform active:scale-[0.96] disabled:opacity-30"
          >
            <Plus className="size-4" />
          </button>
        </div>
      </div>

      <div role="radiogroup" aria-label="Kart" className="flex flex-wrap gap-2">
        {CARD_FINISHES.map((f) => (
          <button
            key={f.id}
            type="button"
            role="radio"
            aria-checked={f.id === id}
            onClick={() => setId(f.id)}
            className={cn(
              "h-11 rounded-full border px-4 text-sm font-medium transition-[transform,background-color,color] active:scale-[0.98]",
              f.id === id
                ? "border-white bg-white text-neutral-950"
                : "border-white/25 text-white hover:bg-white/10",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div aria-live="polite">
        <p className="text-5xl font-semibold tracking-tight tabular-nums sm:text-6xl">
          {formatTry(total)}
        </p>
        <p className="mt-3 text-neutral-400">
          Kart başına {formatTry(unitPrice(finish, count))}. KDV, kargo ve 1 yıl Pro dahil.
        </p>
        <p className="mt-1 text-neutral-400">
          {saved > 0
            ? `%${PRICING.bulkDiscountPercent} indirimle ${formatTry(saved)} daha az ödersiniz.`
            : `${missing} kart daha eklerseniz %${PRICING.bulkDiscountPercent} indirim başlar.`}
        </p>
      </div>

      <a
        href={`${CONTACT.whatsappUrl}?text=${encodeURIComponent(text)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-12 w-fit items-center gap-2 rounded-full bg-white px-7 text-base font-medium text-neutral-950 transition-transform active:scale-[0.98]"
      >
        <MessageCircle className="size-4" aria-hidden="true" />
        WhatsApp&apos;tan ofis teklifi iste
      </a>
    </div>
  );
}
