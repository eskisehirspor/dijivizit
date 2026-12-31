import { ProductGallery } from "@/components/marketing/product-gallery";
import type { Metadata } from "next";
import Link from "next/link";

import { APP_ORIGIN } from "@/lib/hosts";
import { routes } from "@/lib/routes";
import { notFound } from "next/navigation";

import { MARKETING_ORIGIN } from "@/lib/hosts";
import {
  pricingTerms,
  productMetaDescription,
  productFeatures,
  productGallery,
  productImage,
  productJsonLd,
  productUrl,
} from "@/lib/marketing/products";
import { AppScreens } from "@/components/marketing/app-screens";
import { MobileBuyBar, WhatsAppQuestion } from "@/components/marketing/buy-actions";
import { BuyButton } from "@/components/marketing/buy-button";
import { TrackViewItem } from "@/components/marketing/track-view-item";
import { shopierUrl } from "@/lib/shopier/products";
import { WhyDijivizit } from "@/components/marketing/why-dijivizit";
import {
  FINISHES,
  PRICING,
  PROMISES,
  analyticsItem,
  chargePerUnit,
  returnDays,
  formatPrice,
  formatTry,
  getFinishBySlug,
  isDigital,
  previousPrice,
  unitPrice,
} from "@/lib/orders/finishes";
import { SaleBanner, SalePrice } from "@/components/marketing/sale";

/** What happens after paying, for visitors who land here straight from an ad. */
const AFTER_ORDER = [
  {
    title: "Kartla öde",
    body: "Ödeme Shopier'in güvenli sayfasında alınır. Onay e-postan hemen gelir.",
  },
  {
    title: "Profilini kur",
    body: "Telefon, WhatsApp, IBAN, belgeler. Birkaç dakika sürer; sonra dilediğin an değiştirirsin.",
  },
  {
    title: "Kartın gelsin, dokundur",
    body: `Kartın profiline bağlı olarak ${PROMISES.delivery}nde ücretsiz kargoyla gelir. Kullanıma hazırdır.`,
  },
] as const;

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return FINISHES.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const finish = getFinishBySlug((await params).slug);
  if (!finish) return {};
  const url = `/kartvizit/${finish.slug}`;
  const title = `${finish.name} | ${formatPrice(finish)} | Dijivizit`;
  const description = productMetaDescription(finish);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      images: productGallery(finish).map((g) => ({
        url: g.src,
        width: 1600,
        height: 2000,
        alt: g.alt,
      })),
    },
  };
}

export default async function ProductPage({ params }: Params) {
  const finish = getFinishBySlug((await params).slug);
  if (!finish) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      productJsonLd(finish),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Dijivizit", item: `${MARKETING_ORIGIN}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Kartvizitler",
            item: `${MARKETING_ORIGIN}/kartvizit`,
          },
          { "@type": "ListItem", position: 3, name: finish.name, item: productUrl(finish) },
        ],
      },
    ],
  };
  const others = FINISHES.filter((f) => f.id !== finish.id);
  const bulkPrice = unitPrice(finish, PRICING.bulkMinQuantity);
  const digital = isDigital(finish);
  const buyUrl = shopierUrl(finish.id);

  return (
    <article className="mx-auto w-full max-w-6xl px-6 pt-24 pb-28 sm:pt-40">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <TrackViewItem {...analyticsItem(finish)} />
      <nav aria-label="Konum" className="mb-4 text-sm text-muted-foreground sm:mb-8">
        <Link href="/" className="hover:text-foreground">
          Dijivizit
        </Link>
        {" / "}
        <Link href="/kartvizit" className="hover:text-foreground">
          Kartvizitler
        </Link>
      </nav>

      <div className="grid items-center gap-6 sm:gap-12 lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)] lg:gap-16">
        <ProductGallery images={productGallery(finish)} />

        <div className="flex flex-col gap-4 sm:gap-6">
          <h1 className="text-3xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl">
            {finish.name}
          </h1>
          {digital ? null : (
            <p className="text-lg leading-snug text-pretty">
              Telefona dokundur, profilin açılsın. Numaran tek dokunuşla rehbere kaydolsun.
            </p>
          )}
          {digital ? (
            <>
              <p className="text-3xl font-semibold tracking-tight">
                Ücretsiz{" "}
                <span className="text-base font-normal text-muted-foreground">
                  süresiz, kart gerekmez
                </span>
              </p>
              <p className="leading-relaxed text-foreground/85">{finish.note}</p>
              <div className="flex flex-col gap-3">
                <a
                  href={`${APP_ORIGIN}${routes.register}`}
                  className="inline-flex h-12 w-fit items-center rounded-full bg-neutral-950 px-8 text-base font-medium text-white transition-transform hover:bg-neutral-800 active:scale-[0.98]"
                >
                  Ücretsiz başla
                </a>
                <p className="text-sm text-muted-foreground">
                  Hesabını aç, profilini kur; linkin ve QR kodun hemen hazır.
                </p>
              </div>
              <div className="flex flex-col gap-3 rounded-2xl border border-border/60 p-5">
                <p className="font-medium">
                  Dijivizit Pro · {formatTry(PRICING.digitalYearlyFee)}/yıl{" "}
                  <span className="font-normal text-muted-foreground">
                    (aylık {formatTry(finish.price)} karşılığı)
                  </span>
                </p>
                <p className="text-sm text-muted-foreground">
                  Sınırsız kişi, satış aşamaları, fuar ve kampanya QR takibi, AI sesli not ve
                  kartvizit tarama. Otomatik yenileme yok; NFC kart alanlara 1 yıl Pro dahil.
                </p>
                {buyUrl ? (
                  <BuyButton
                    href={buyUrl}
                    item={analyticsItem(finish)}
                    label={`Pro satın al · ${formatTry(chargePerUnit(finish))}/yıl`}
                  />
                ) : null}
              </div>
            </>
          ) : (
            <>
              {previousPrice(finish) ? <SaleBanner /> : null}
              <p className="text-3xl font-semibold tracking-tight">
                <SalePrice finish={finish} />{" "}
                <span className="text-base font-normal text-muted-foreground">KDV dahil</span>
              </p>
              <p className="text-muted-foreground">
                {PRICING.bulkMinQuantity} ve üzeri{" "}
                {digital ? "kişilik ekipte kişi başı" : "adette tanesi"}{" "}
                {formatPrice(finish, bulkPrice)} (%{PRICING.bulkDiscountPercent} indirim).{" "}
                {digital
                  ? `Ödeme yıllık ${formatTry(PRICING.digitalYearlyFee)} olarak peşin alınır. Kart yok, kargo yok; hemen teslim: link ve QR kodunuz ${PROMISES.digitalDeliveryHours} saat içinde e-postanızda.`
                  : `Kargo ücretsiz, ${PROMISES.delivery}nde teslim. Kart okunmazsa ücretsiz değişim.`}
              </p>
              <p>
                <strong className="font-semibold">Tek seferlik ödeme, zorunlu abonelik yok.</strong>{" "}
                <span className="text-muted-foreground">
                  {PRICING.profileFreeYears} yıl Pro dahil; sonra kartın ücretsiz planda çalışmaya
                  devam eder.
                </span>
              </p>
              {finish.material === "pvc" ? (
                <p className="w-fit rounded-xl border border-border px-4 py-3 text-sm">
                  <strong className="font-semibold">{returnDays(finish)} gün para iade.</strong>{" "}
                  Memnun kalmazsan kartı geri gönder, paranı iade edelim.{" "}
                  <Link href="/yasal/teslimat-ve-iade" className="underline underline-offset-4">
                    Koşullar
                  </Link>
                </p>
              ) : null}
              <p className="leading-relaxed text-foreground/85">{finish.note}</p>
              {buyUrl ? (
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap gap-3">
                    <BuyButton
                      href={buyUrl}
                      item={analyticsItem(finish)}
                      label={`Satın al · ${formatTry(chargePerUnit(finish))}`}
                    />
                    <WhatsAppQuestion item={analyticsItem(finish)} />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Güvenli kartla ödeme Shopier üzerinden.{" "}
                    <Link
                      href={`/siparis?kaplama=${finish.id}`}
                      className="text-foreground underline underline-offset-4"
                    >
                      10 ve üzeri adet ya da kurumsal talep
                    </Link>
                  </p>
                </div>
              ) : (
                <>
                  <Link
                    href={`/siparis?kaplama=${finish.id}`}
                    className="inline-flex h-12 w-fit items-center rounded-full bg-neutral-950 px-8 text-base font-medium text-white transition-colors hover:bg-neutral-800"
                  >
                    Sipariş talebi oluştur
                  </Link>
                  <p className="text-sm text-muted-foreground">
                    Talebini aldıktan sonra seni arayıp {digital ? "profilini" : "kart tasarımını"}{" "}
                    birlikte netleştiririz.
                  </p>
                </>
              )}
            </>
          )}
        </div>
      </div>

      {digital ? null : (
        <>
          <section className="mt-16 sm:mt-24">
            <h2 className="text-2xl font-semibold tracking-tight text-balance sm:text-4xl">
              Kartı dokundurunca bu açılır.
            </h2>
            <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
              Karşındaki uygulama indirmez. Numaran değişse de kartın aynı kalır.
            </p>
            <AppScreens className="mt-8 sm:mt-12" />
          </section>
          <section className="mt-16 flex flex-col gap-6 sm:mt-24">
            <h2 className="text-2xl font-semibold tracking-tight">Sipariş verince ne olur?</h2>
            <ol className="grid gap-6 sm:grid-cols-3 sm:gap-10">
              {AFTER_ORDER.map((step, i) => (
                <li key={step.title} className="flex flex-col gap-2 border-t border-border/60 pt-4">
                  <span className="font-mono text-sm text-muted-foreground">{i + 1}</span>
                  <h3 className="text-lg font-semibold tracking-tight">{step.title}</h3>
                  <p className="leading-relaxed text-pretty text-muted-foreground">{step.body}</p>
                </li>
              ))}
            </ol>
          </section>
        </>
      )}

      <div className="mt-20 grid gap-12 lg:grid-cols-2">
        <section className="flex flex-col gap-4">
          <h2 className="text-2xl font-semibold tracking-tight">
            {digital ? "Neler dahil?" : "Kartta neler var?"}
          </h2>
          <ul className="flex list-disc flex-col gap-2 pl-5 leading-relaxed text-foreground/85">
            {productFeatures(finish).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section className="flex flex-col gap-4">
          <h2 className="text-2xl font-semibold tracking-tight">Fiyat ve koşullar</h2>
          <ul className="flex list-disc flex-col gap-2 pl-5 leading-relaxed text-foreground/85">
            {pricingTerms(finish).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className="mt-20 flex flex-col gap-6 border-t border-border/60 pt-16">
        <h2 className="text-2xl font-semibold tracking-tight">Diğer ürünler</h2>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {others.map((f) => (
            <li key={f.id}>
              <Link href={`/kartvizit/${f.slug}`} className="group flex flex-col gap-3">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#d9d6d1]">
                  {/* eslint-disable-next-line @next/next/no-img-element -- static stills; no image optimizer on Workers */}
                  <img
                    src={productImage(f)}
                    alt={f.name}
                    width={1600}
                    height={2000}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <span className="font-medium group-hover:underline">{f.name}</span>
                <span className="text-sm text-muted-foreground">{formatPrice(f)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <WhyDijivizit className="mt-20 border-t border-border/60 pt-16" />

      {buyUrl && !digital ? (
        <MobileBuyBar
          href={buyUrl}
          item={analyticsItem(finish)}
          price={formatTry(finish.price)}
          note="KDV dahil, kargo ücretsiz"
        />
      ) : null}
    </article>
  );
}
