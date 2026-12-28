"use client";

import { MessageCircle } from "lucide-react";

import { trackBeginCheckout, trackWhatsApp } from "@/lib/analytics";
import { CONTACT } from "@/lib/contact";

type Item = { id: string; name: string; price: number };

function questionUrl(item: Item): string {
  const text = `Merhaba, ${item.name} hakkında bir sorum var.`;
  return `${CONTACT.whatsappUrl}?text=${encodeURIComponent(text)}`;
}

/** Opens WhatsApp with the product already named in the message. */
export function WhatsAppQuestion({ item }: { item: Item }) {
  return (
    <a
      href={questionUrl(item)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsApp(item)}
      className="inline-flex h-12 w-fit items-center gap-2 rounded-full border border-border px-6 text-base font-medium transition-colors hover:bg-muted"
    >
      <MessageCircle className="size-4" aria-hidden="true" />
      WhatsApp&apos;tan sor
    </a>
  );
}

/**
 * Phones only: price and "Satın al" stay in reach while the page scrolls.
 * globals.css lifts the Diji AI button above it and hides it while typing.
 */
export function MobileBuyBar({
  href,
  item,
  price,
  note,
  label = "Satın al",
}: {
  href: string;
  item: Item;
  price: string;
  note: string;
  label?: string;
}) {
  return (
    <div
      data-buy-bar=""
      className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-border/60 bg-background px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:hidden"
    >
      <div className="min-w-0 flex-1">
        <p className="text-lg leading-tight font-semibold tracking-tight">{price}</p>
        <p className="truncate text-xs text-muted-foreground">{note}</p>
      </div>
      <a
        href={questionUrl(item)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsApp(item)}
        aria-label="WhatsApp'tan sor"
        className="flex size-12 shrink-0 items-center justify-center rounded-full border border-border transition-transform active:scale-[0.97]"
      >
        <MessageCircle className="size-5" aria-hidden="true" />
      </a>
      <a
        href={href}
        onClick={() => trackBeginCheckout(item)}
        className="flex h-12 shrink-0 items-center rounded-full bg-neutral-950 px-6 text-base font-medium text-white transition-transform active:scale-[0.98]"
      >
        {label}
      </a>
    </div>
  );
}
