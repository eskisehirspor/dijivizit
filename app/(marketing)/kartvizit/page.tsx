import type { Metadata } from "next";
import Link from "next/link";

import { MARKETING_ORIGIN } from "@/lib/hosts";
import { NO_SUBSCRIPTION, pricingTerms, productImage, productUrl } from "@/lib/marketing/products";
import { AppScreens } from "@/components/marketing/app-screens";
import { SaleBanner, SalePrice } from "@/components/marketing/sale";
import { PromiseStrip, WhyDijivizit } from "@/components/marketing/why-dijivizit";
import { CARD_FINISHES, FINISHES, PRICING, formatTry, unitPrice } from "@/lib/orders/finishes";
import { GUIDES } from "@/lib/marketing/guides";
import { getLanding } from "@/lib/marketing/landings";
import { LISTED_SEGMENTS } from "@/lib/marketing/segments";

/** The NFC kartvizit explainer lives here too: Google ranks this page for the term. */
const nfc = getLanding("nfc-kartvizit");
const nfcGuides = nfc.guides.flatMap((slug) => GUIDES.find((g) => g.slug === slug) ?? []);
const cities = LISTED_SEGMENTS.filter((s) => s.kind === "sehir");

/** The material pages go deeper on one card each. */
const MATERIALS = [
  { href: "/metal-kartvizit", label: "Metal kartvizit" },
  { href: "/ahsap-kartvizit", label: "Ahşap kartvizit" },
  { href: "/pvc-kartvizit", label: "PVC kartvizit" },
  { href: "/kurumsal-kartvizit", label: "Kurumsal kartvizit" },
];

const metalPrice = FINISHES.find((f) => f.material === "metal")!.price;
const woodPrice = FINISHES.find((f) => f.material === "wood")!.price;
const pvcPrice = FINISHES.find((f) => f.material === "pvc")!.price;

const TITLE = "NFC Kartvizit: Fiyatlar, Metal, Ahşap ve PVC (2026) | Dijivizit";
const DESCRIPTION = `NFC kartvizit fiyatları: metal ${formatTry(metalPrice)}, ahşap ${formatTry(woodPrice)}, PVC ${formatTry(pvcPrice)}, kartsız dijital ücretsiz. KDV dahil, kargo ücretsiz, 3–5 iş gününde teslim.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/kartvizit" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/kartvizit" },
};

export default function ProductsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        name: "Dijivizit NFC kartvizitler",
        itemListElement: FINISHES.map((f, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: productUrl(f),
          name: f.name,
        })),
      },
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
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: nfc.faq.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-6 pt-32 pb-28 sm:pt-40">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="mb-14 flex max-w-2xl flex-col gap-4">
        <SaleBanner />
        <p className="text-sm font-medium tracking-wide text-muted-foreground">Kartvizitler</p>
        <h1 className="text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl">
          NFC kartvizit modelleri ve fiyatları
        </h1>
        <p className="text-lg text-muted-foreground">
          NFC kartvizit, telefona dokundurunca dijital profilinizi açan karttır; karşınızdaki sizi
          tek dokunuşla rehberine kaydeder. Metal, ahşap ya da mat siyah PVC seçin. Kart
          istemiyorsanız dijital kartvizit (link + QR) ücretsizdir.
        </p>
        <PromiseStrip className="pt-2" />
      </div>

      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-8 lg:grid-cols-3">
        {FINISHES.map((f) => (
          <li key={f.id}>
            <Link href={`/kartvizit/${f.slug}`} className="group flex flex-col gap-4">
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
              <div className="flex flex-col gap-1.5">
                <h2 className="text-base font-semibold tracking-tight group-hover:underline sm:text-xl">
                  {f.name}
                </h2>
                <p className="text-base font-medium sm:text-lg">
                  <SalePrice finish={f} />
                </p>
                <p className="text-sm text-muted-foreground">{f.note}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <nav aria-label="Malzemeye göre" className="mt-12 flex flex-wrap gap-2">
        {MATERIALS.map((m) => (
          <Link
            key={m.href}
            href={m.href}
            className="inline-flex h-10 items-center rounded-full border border-border px-4 text-sm font-medium transition-colors hover:bg-muted"
          >
            {m.label}
          </Link>
        ))}
      </nav>

      <section id="nasil-calisir" className="mt-20 scroll-mt-24 border-t border-border/60 pt-16">
        <div className="flex max-w-2xl flex-col gap-3">
          <h2 className="text-3xl font-semibold tracking-tight text-balance">
            Kartı dokundurunca bu açılır
          </h2>
          <p className="text-lg leading-relaxed text-pretty text-muted-foreground">
            Karşınızdaki uygulama indirmez. iPhone’da kartı ön kameranın olduğu üst kısma, NFC’si
            açık Android’de arka kameranın yakınına 2 saniye tutmanız yeterli.
          </p>
        </div>
        <AppScreens className="mt-10" />
      </section>

      <section className="mt-20 flex max-w-3xl flex-col gap-4 border-t border-border/60 pt-16">
        <h2 className="text-2xl font-semibold tracking-tight">NFC kartvizit fiyat tablosu</h2>
        <p className="leading-relaxed text-pretty text-foreground/85">
          Fiyatlar kart başınadır; KDV ve kargo dahildir. {NO_SUBSCRIPTION}{" "}
          {PRICING.bulkMinQuantity} ve üzeri adette kart başına %{PRICING.bulkDiscountPercent}{" "}
          indirim uygulanır.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[28rem] border-collapse text-left">
            <thead>
              <tr className="border-b border-border/60 text-sm text-muted-foreground">
                <th scope="col" className="py-3 pr-4 font-medium">
                  Kart
                </th>
                <th scope="col" className="py-3 pr-4 font-medium">
                  1–{PRICING.bulkMinQuantity - 1} adet
                </th>
                <th scope="col" className="py-3 font-medium">
                  {PRICING.bulkMinQuantity}+ adet
                </th>
              </tr>
            </thead>
            <tbody>
              {CARD_FINISHES.map((f) => (
                <tr key={f.id} className="border-b border-border/60">
                  <th scope="row" className="py-3 pr-4 font-medium">
                    <Link href={`/kartvizit/${f.slug}`} className="hover:underline">
                      {f.name}
                    </Link>
                  </th>
                  <td className="py-3 pr-4">{formatTry(f.price)}</td>
                  <td className="py-3">{formatTry(unitPrice(f, PRICING.bulkMinQuantity))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="leading-relaxed text-pretty text-foreground/85">
          Kâğıt kartvizitle yıllık maliyeti karşılaştırmak için{" "}
          <Link href="/kartvizit-maliyet-hesaplama" className="underline">
            kartvizit maliyet hesaplama
          </Link>{" "}
          aracını kullanabilirsiniz.
        </p>
      </section>

      <section className="mt-20 flex max-w-2xl flex-col gap-4 border-t border-border/60 pt-16">
        <h2 className="text-2xl font-semibold tracking-tight">Fiyat ve koşullar</h2>
        <ul className="flex list-disc flex-col gap-2 pl-5 leading-relaxed text-foreground/85">
          {pricingTerms().map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <WhyDijivizit className="mt-20 border-t border-border/60 pt-16" />

      <div className="mt-20 grid gap-x-16 gap-y-14 border-t border-border/60 pt-16 lg:grid-cols-2">
        {nfc.sections.map((sec) => (
          <section key={sec.heading} className="flex flex-col gap-4">
            <h2 className="text-2xl font-semibold tracking-tight text-balance">{sec.heading}</h2>
            {sec.paragraphs?.map((p) => (
              <p key={p.slice(0, 40)} className="leading-relaxed text-pretty text-foreground/85">
                {p}
              </p>
            ))}
            {sec.list ? (
              <ul className="flex list-disc flex-col gap-2 pl-5 leading-relaxed text-foreground/85">
                {sec.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
            {sec.link ? (
              <Link
                href={sec.link.href}
                className="w-fit text-sm font-medium underline underline-offset-4"
              >
                {sec.link.label} →
              </Link>
            ) : null}
          </section>
        ))}
      </div>

      <section className="mt-20 flex max-w-3xl flex-col gap-2 border-t border-border/60 pt-16">
        <h2 className="mb-4 text-3xl font-semibold tracking-tight">
          NFC kartvizit hakkında sık sorulanlar
        </h2>
        <div className="divide-y divide-border/60 border-y border-border/60">
          {nfc.faq.map(({ q, a }) => (
            <details key={q} className="group py-2">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
                <h3>{q}</h3>
                <span
                  aria-hidden="true"
                  className="text-2xl leading-none font-light text-muted-foreground transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="pb-5 leading-relaxed text-pretty text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-20 grid gap-10 border-t border-border/60 pt-16 sm:grid-cols-2">
        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold tracking-tight">Rehberden</h2>
          <ul className="flex flex-col gap-2">
            {nfcGuides.map((g) => (
              <li key={g.slug}>
                <Link href={`/rehber/${g.slug}`} className="underline-offset-4 hover:underline">
                  {g.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold tracking-tight">Şehrinize göre NFC kartvizit</h2>
          <ul className="flex flex-wrap gap-2">
            {cities.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/${c.slug}`}
                  className="inline-flex h-9 items-center rounded-full border border-border px-4 text-sm transition-colors hover:bg-muted"
                >
                  {c.term}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
