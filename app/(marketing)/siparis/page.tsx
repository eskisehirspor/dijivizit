import type { Metadata } from "next";

import { ContactDetails } from "@/components/marketing/contact-details";
import { OrderForm } from "@/components/marketing/order-form";
import { PromiseStrip } from "@/components/marketing/why-dijivizit";
import { isFinishId } from "@/lib/orders/finishes";
import { issueFormToken } from "@/lib/security/form-token";

const TITLE = "NFC ve Dijital Kartvizit Sipariş | Dijivizit";
const DESCRIPTION =
  "NFC kartvizit sipariş talebi: mat siyah PVC, siyah, gümüş ya da gold metal, koyu veya açık ahşap ya da kartsız dijital kartvizit (link + QR). 3–5 iş gününde teslim.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/siparis" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/siparis" },
};

export default async function OrderPage({
  searchParams,
}: {
  searchParams: Promise<{ kaplama?: string }>;
}) {
  const { kaplama } = await searchParams;
  const initialFinish = isFinishId(kaplama) ? kaplama : "black";
  const formToken = await issueFormToken("order");

  return (
    <div className="mx-auto w-full max-w-6xl px-6 pt-24 pb-28 sm:pt-40">
      <div className="mb-8 flex max-w-2xl flex-col gap-4 sm:mb-16">
        <p className="text-sm font-medium tracking-wide text-muted-foreground">Sipariş</p>
        <h1 className="text-3xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl">
          Kartını seç. Gerisini biz halledelim.
        </h1>
        <p className="leading-relaxed text-pretty text-muted-foreground sm:text-lg">
          Kartını seç, kartla güvenle öde. Önce konuşmak istersen bilgilerini bırak, seni arayalım.
        </p>
        <PromiseStrip className="pt-2 max-sm:hidden" />
      </div>

      <OrderForm initialFinish={initialFinish} formToken={formToken} />

      <section className="mt-28 flex flex-col gap-8 border-t border-border/60 pt-16">
        <h2 className="text-2xl font-semibold tracking-tight">Formla uğraşmak istemiyor musun?</h2>
        <ContactDetails />
      </section>
    </div>
  );
}
