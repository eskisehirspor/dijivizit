import { cn } from "@/lib/utils";
import {
  SALE,
  formatPrice,
  formatTry,
  maxSaleDiscountPercent,
  previousPrice,
  saleDiscountPercent,
  type Finish,
} from "@/lib/orders/finishes";

/** One-line year-end sale notice; renders nothing when the sale is off. */
export function SaleBanner({ className }: { className?: string }) {
  const max = maxSaleDiscountPercent();
  if (!SALE.active || !max) return null;
  return (
    <p
      className={cn(
        "inline-flex w-fit flex-wrap items-center gap-x-2 gap-y-1 rounded-full bg-red-600 px-3.5 py-1.5 text-[13px] font-semibold text-white sm:px-4 sm:text-sm",
        className,
      )}
    >
      <span>{SALE.label}</span>
      <span aria-hidden="true" className="max-sm:hidden">
        ·
      </span>
      <span className="font-normal max-sm:hidden">
        Metal ve ahşap kartlarda %{max}&apos;e varan indirim
      </span>
      <span aria-hidden="true">·</span>
      <span>Son gün {SALE.lastDay}</span>
    </p>
  );
}

/** Price with the struck-through previous price and discount badge when on sale. */
export function SalePrice({ finish, className }: { finish: Finish; className?: string }) {
  const prev = previousPrice(finish);
  const pct = saleDiscountPercent(finish);
  return (
    <span className={cn("inline-flex flex-wrap items-baseline gap-x-2", className)}>
      {prev ? (
        <s className="font-normal text-muted-foreground">
          <span className="sr-only">Önceki fiyat </span>
          {formatTry(prev)}
        </s>
      ) : null}
      <span>{formatPrice(finish)}</span>
      {pct ? (
        <span className="rounded bg-red-600 px-1.5 py-0.5 text-[0.7em] leading-none font-semibold text-white">
          %{pct}
        </span>
      ) : null}
    </span>
  );
}
