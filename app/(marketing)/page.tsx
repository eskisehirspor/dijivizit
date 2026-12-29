import type { Metadata } from "next";
import Link from "next/link";

import { AppScreens } from "@/components/marketing/app-screens";
import { FeatureShowcase } from "@/components/marketing/feature-showcase";
import { ContactDetails } from "@/components/marketing/contact-details";
import { FinishPicker } from "@/components/marketing/finish-picker";
import { MobileMore } from "@/components/marketing/mobile-more";
import { PlanCards } from "@/components/marketing/plan-cards";
import { WhyDijivizit } from "@/components/marketing/why-dijivizit";
import { LifestyleImage } from "@/components/marketing/lifestyle-image";
import { ScrollSequence, type SequenceCaption } from "@/components/marketing/scroll-sequence";
import {
  CARD_SPECS,
  COMPARISON,
  COMPARISON_COLUMNS,
  FAQ,
  GUIDE_BLOCKS,
  KEYWORDS,
  USE_CASES,
} from "@/components/marketing/seo-content";
import { APP_ORIGIN, MARKETING_ORIGIN } from "@/lib/hosts";
import { CONTENT_UPDATED, formatContentUpdated } from "@/lib/marketing/content-updated";
import { routes } from "@/lib/routes";

const TITLE = "Dijital Kartvizit ve NFC Kartvizit | Dijivizit";
const DESCRIPTION =
  "Dijital kartvizit ve NFC kartvizit: telefona dokundur, profilin açılsın; tanıştığın kişileri satış hattında takip et. Ücretsiz başla. Metal, ahşap ve PVC kart, 3–5 iş gününde teslim.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [...KEYWORDS],
  alternates: { canonical: "/" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/" },
  twitter: { title: TITLE, description: DESCRIPTION },
  // Google Business Profile website verification (Dec 2026).
  other: { "business-profile-verification": "oADFPsJPIwOO-tmlXYBo-lPBRMCiquUCWu_euEirDec" },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${MARKETING_ORIGIN}/#website`,
      url: MARKETING_ORIGIN,
      name: "Dijivizit",
      alternateName: ["Dijivizit NFC Kartvizit", "dijivizit.com"],
      inLanguage: "tr-TR",
      publisher: { "@id": `${MARKETING_ORIGIN}/#organization` },
    },
    {
      "@type": "WebPage",
      "@id": `${MARKETING_ORIGIN}/#webpage`,
      url: `${MARKETING_ORIGIN}/`,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "tr-TR",
      isPartOf: { "@id": `${MARKETING_ORIGIN}/#website` },
      about: { "@id": `${MARKETING_ORIGIN}/#organization` },
      dateModified: CONTENT_UPDATED,
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

const CAPTIONS: SequenceCaption[] = [
  {
    start: 0,
    end: 0.14,
    kicker: "Dijital kartvizit · NFC kartvizit",
    title: "Kartını ver, müşteriyi kaçırma.",
    heading: "h1",
    body: "Dokundur, profilin açılsın. Karşındaki numarasını bıraksın, ne zaman arayacağını Dijivizit hatırlatsın.",
    place: "hero",
    actions: [
      { label: "Ücretsiz başla", href: `${APP_ORIGIN}/register`, primary: true },
      { label: "Kartları gör", href: "#kaplamalar" },
    ],
  },
  {
    start: 0.3,
    end: 0.42,
    kicker: "Kart",
    desktopOnly: true,
    title: "Metal. Ahşap. NFC.",
    body: "Siyah metal, gümüş, gold, ahşap ya da mat PVC. İçinde NFC çip, önünde logo ve NFC işareti.",
    place: "left",
  },
  {
    start: 0.52,
    end: 0.64,
    kicker: "Paylaş",
    desktopOnly: true,
    title: "Dokun. O kadar.",
    body: "Kartı telefona yaklaştır, profilin açılır. Karşı taraf uygulama indirmez.",
    place: "left",
  },
  {
    start: 0.72,
    end: 0.84,
    kicker: "Profil",
    desktopOnly: true,
    title: "Her şey tek sayfada.",
    body: "Telefon, WhatsApp, LinkedIn, IBAN, belgeler. Sen güncelledikçe kartın da güncellenir.",
    place: "left",
  },
  {
    start: 0.9,
    end: 1.02,
    kicker: "Kaydet",
    desktopOnly: true,
    title: "Tek dokunuşla rehberde.",
    body: "Tanıştığın kişi seni bir dokunuşla rehberine ekler. Kaybolan kartvizit yok.",
    place: "left",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Ücretsiz profilini kur",
    body: "Ad, unvan, iletişim, sosyal hesaplar, IBAN ve belgeler. Birkaç dakikada hazır; link ve QR kodun hemen elinde.",
  },
  {
    n: "02",
    title: "Dokun ya da okut",
    body: "NFC kartı telefona dokundur ya da QR'ı okut. Profilin açılır, karşındaki seni tek dokunuşla rehberine kaydeder.",
  },
  {
    n: "03",
    title: "Panelde takip et",
    body: "Bilgisini bırakan kişi listene düşer. Not al, aşamasını değiştir, hatırlatma kur; hangi fuarın müşteri getirdiğini gör.",
  },
];

/** The rest wait behind "Tüm sorular" on phones. */
const FAQ_ON_PHONES = 3;

function FaqItem({ q, a }: { q: string; a: string }) {
  return (
    <details className="group sm:py-2">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-base font-medium sm:text-lg [&::-webkit-details-marker]:hidden">
        <h3>{q}</h3>
        <span
          aria-hidden="true"
          className="text-2xl leading-none font-light text-muted-foreground transition-transform duration-300 group-open:rotate-45"
        >
          +
        </span>
      </summary>
      <p className="pb-5 text-base leading-relaxed text-pretty text-muted-foreground">{a}</p>
    </details>
  );
}

export default function HomePage() {
  const registerHref = `${APP_ORIGIN}${routes.register}`;

  return (
    <>
      <script
        type="application/ld+json"
        // JSON.stringify output is safe here: all values are static strings.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }}
      />

      <ScrollSequence
        desktop={{ base: "/landing/desktop", count: 192, width: 2560, height: 1440 }}
        mobile={{ base: "/landing/mobile", count: 192, width: 1170, height: 2080 }}
        captions={CAPTIONS}
        staticOnPhones
      />

      <section
        aria-label="Dijital kartvizit nedir?"
        className="mx-auto hidden w-full max-w-6xl px-6 sm:block sm:pt-36"
      >
        <p className="max-w-3xl text-lg leading-relaxed text-pretty text-muted-foreground sm:text-2xl">
          <strong className="font-semibold text-foreground">Dijital kartvizit</strong>, adınızı,
          unvanınızı, telefonunuzu, WhatsApp&rsquo;ınızı, e-postanızı ve sosyal medya hesaplarınızı
          tek bir web sayfasında toplayan, her zaman güncel kalan kartvizittir. NFC kartla telefona
          dokundurularak, QR kodla ya da linkle paylaşılır; karşınızdaki kişi uygulama indirmeden
          açar ve sizi tek dokunuşla rehberine kaydeder.
        </p>
      </section>

      <div className="mx-auto w-full max-w-6xl px-6 pt-14 sm:pt-24">
        <WhyDijivizit />
      </div>

      <section
        id="kaplamalar"
        className="mx-auto w-full max-w-6xl scroll-mt-20 px-6 pt-14 sm:scroll-mt-24 sm:pt-36"
      >
        <div className="mb-8 flex max-w-2xl flex-col gap-4 sm:mb-12">
          <p className="text-sm font-medium tracking-wide text-muted-foreground">Kaplamalar</p>
          <h2 className="text-3xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl">
            Dijital kartvizit modelleri: altı kaplama.
          </h2>
        </div>
        <FinishPicker />
        <PlanCards registerHref={registerHref} />
      </section>

      <section className="mx-auto hidden w-full max-w-6xl gap-14 px-6 py-16 sm:grid sm:py-36 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-20">
        <div>
          <div className="flex max-w-2xl flex-col gap-4">
            <p className="text-sm font-medium tracking-wide text-muted-foreground">Nasıl çalışır</p>
            <h2 className="text-3xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl">
              Dijital kartvizit nasıl yapılır? Üç adım.
            </h2>
          </div>
          <ol className="mt-10 grid gap-6 sm:mt-16 sm:gap-10">
            {STEPS.map((step) => (
              <li key={step.n} className="flex flex-col gap-3 border-t border-border/60 pt-6">
                <span className="font-mono text-sm text-muted-foreground">{step.n}</span>
                <h3 className="text-xl font-semibold tracking-tight">{step.title}</h3>
                <p className="text-base leading-relaxed text-pretty text-muted-foreground">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
        <LifestyleImage
          src="/landing/lifestyle/tap.webp"
          className="hidden lg:block"
          alt="Siyah Dijivizit NFC kartvizit telefona dokunduruluyor, ekranda dijital profil açılmış"
        />
      </section>

      <section className="border-t border-border/60 bg-neutral-50 max-sm:mt-14">
        <div className="mx-auto w-full max-w-6xl px-6 py-14 sm:py-36">
          <div className="flex max-w-2xl flex-col gap-4">
            <p className="text-sm font-medium tracking-wide text-muted-foreground">Arayüz</p>
            <h2 className="text-3xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl">
              Kartınız telefonda böyle açılır.
            </h2>
            <p className="hidden text-lg leading-relaxed text-pretty text-muted-foreground sm:block">
              Karşınızdaki kişi uygulama indirmez. Kartı telefonuna yaklaştırır, profiliniz
              tarayıcıda açılır; sizi tek dokunuşla arar, yazar ya da rehberine kaydeder.
            </p>
          </div>
          <AppScreens className="mt-8 sm:mt-16" />
        </div>
      </section>

      <section id="ozellikler" className="hidden scroll-mt-20 border-t border-border/60 sm:block">
        <div className="mx-auto w-full max-w-6xl px-6 py-16 sm:py-36">
          <div className="flex max-w-2xl flex-col gap-4">
            <p className="text-sm font-medium tracking-wide text-muted-foreground">
              Dahili CRM · kart verildikten sonra
            </p>
            <h2 className="text-3xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl">
              Tanışma kartla bitmez. Satışla biter.
            </h2>
            <p className="text-lg leading-relaxed text-pretty text-muted-foreground">
              Dijivizit yalnızca bilginizi vermez. Karşınızdakinin bilgisini alır, satış hattına
              koyar, ne zaman arayacağınızı hatırlatır ve hangi fuarın müşteri getirdiğini gösterir.
              Ayrı bir CRM programına gerek kalmaz.
            </p>
          </div>
          <FeatureShowcase />
          <p className="mt-10">
            <Link
              href="/ozellikler"
              className="inline-flex h-11 items-center rounded-full border border-neutral-300 bg-white px-6 text-sm font-medium transition-transform hover:bg-neutral-50 active:scale-[0.98]"
            >
              Tüm özellikler, gerçek ekranlarla
            </Link>
          </p>
        </div>
      </section>

      <section className="border-t border-border/60">
        <MobileMore label="Kimler için?" buttonClassName="px-6 py-5">
          <div className="mx-auto grid w-full max-w-6xl gap-14 px-6 py-14 sm:py-36 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-20">
            <LifestyleImage
              src="/landing/lifestyle/handover.webp"
              className="hidden lg:block"
              alt="Toplantı masasında Dijivizit metal kartvizit karşı tarafa uzatılıyor"
            />
            <div className="order-first min-w-0">
              <div className="flex max-w-2xl flex-col gap-4">
                <p className="text-sm font-medium tracking-wide text-muted-foreground">
                  Kimler için
                </p>
                <h2 className="text-3xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl">
                  Her tanışma bir fırsat.
                </h2>
              </div>
              <ul className="-mx-6 mt-8 flex snap-x snap-mandatory [scrollbar-width:none] gap-4 overflow-x-auto px-6 pb-2 sm:mx-0 sm:mt-16 sm:grid sm:grid-cols-2 sm:gap-x-10 sm:gap-y-10 sm:overflow-visible sm:px-0 sm:pb-0">
                {USE_CASES.map((item) => (
                  <li
                    key={item.title}
                    className="flex w-[78%] shrink-0 snap-start flex-col gap-3 rounded-3xl bg-neutral-100 p-6 sm:w-auto sm:rounded-none sm:border-t sm:border-border/60 sm:bg-transparent sm:p-0 sm:pt-6"
                  >
                    <h3 className="text-xl font-semibold tracking-tight">{item.title}</h3>
                    <p className="text-base leading-relaxed text-pretty text-muted-foreground">
                      {item.body}
                    </p>
                    {"href" in item ? (
                      <Link
                        href={item.href}
                        className="w-fit text-sm font-medium underline underline-offset-4"
                      >
                        {item.linkLabel}
                      </Link>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </MobileMore>
      </section>

      <section id="karsilastirma" className="scroll-mt-20 border-t border-border/60">
        <MobileMore label="Karşılaştırma ve teknik özellikler" buttonClassName="px-6 py-5">
          <div className="mx-auto w-full max-w-6xl px-6 py-10 sm:py-36">
            <div className="flex max-w-3xl flex-col gap-4">
              <p className="text-sm font-medium tracking-wide text-muted-foreground">
                Karşılaştırma
              </p>
              <h2 className="text-3xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl">
                Dijital kartvizit, kâğıt kartvizit ve NFC kartvizit karşılaştırması
              </h2>
              <p className="text-lg leading-relaxed text-pretty text-muted-foreground">
                Kâğıt kartvizit her değişiklikte yeniden basılır. Dijital kartvizit bir kez kurulur,
                panelden güncellenir; NFC kart buna telefona dokundurarak paylaşmayı ekler.
              </p>
            </div>
            <div className="mt-8 divide-y divide-border/60 border-y border-border/60 sm:hidden">
              {COMPARISON.map(([label, paper, digital, nfc]) => (
                <details key={label} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium [&::-webkit-details-marker]:hidden">
                    {label}
                    <span
                      aria-hidden="true"
                      className="text-xl leading-none font-light text-muted-foreground transition-transform duration-300 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <dl className="grid gap-3 pb-5 text-sm leading-relaxed">
                    {[paper, digital, nfc].map((v, i) => (
                      <div key={COMPARISON_COLUMNS[i]}>
                        <dt
                          className={i === 2 ? "font-medium" : "font-medium text-muted-foreground"}
                        >
                          {COMPARISON_COLUMNS[i]}
                        </dt>
                        <dd className={i === 2 ? "" : "text-muted-foreground"}>{v}</dd>
                      </div>
                    ))}
                  </dl>
                </details>
              ))}
            </div>
            <div className="mt-16 hidden overflow-x-auto sm:block">
              <table className="w-full min-w-[46rem] text-left text-base">
                <caption className="sr-only">
                  Kâğıt kartvizit, kartsız dijital kartvizit ve Dijivizit NFC kartvizit
                  karşılaştırması
                </caption>
                <thead>
                  <tr className="border-b border-border text-sm text-muted-foreground">
                    <th scope="col" className="py-4 pr-6 font-medium">
                      <span className="sr-only">Özellik</span>
                    </th>
                    {COMPARISON_COLUMNS.map((col, i) => (
                      <th
                        key={col}
                        scope="col"
                        className={
                          i === COMPARISON_COLUMNS.length - 1
                            ? "py-4 font-medium text-foreground"
                            : "py-4 pr-6 font-medium"
                        }
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON.map(([label, paper, digital, nfc]) => (
                    <tr key={label} className="border-b border-border/60 align-top">
                      <th scope="row" className="w-[18%] py-5 pr-6 font-medium">
                        {label}
                      </th>
                      <td className="py-5 pr-6 text-muted-foreground">{paper}</td>
                      <td className="py-5 pr-6 text-muted-foreground">{digital}</td>
                      <td className="py-5">{nfc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              Fiyatlara KDV dahildir.{" "}
              <Link
                href="/dijital-kartvizit-fiyatlari"
                className="font-medium text-foreground underline underline-offset-4"
              >
                Tüm dijital kartvizit fiyatları
              </Link>
              . Son güncelleme: <time dateTime={CONTENT_UPDATED}>{formatContentUpdated()}</time>
            </p>
          </div>
          <div className="mx-auto grid w-full max-w-6xl gap-14 px-6 pb-16 sm:pb-36 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-20">
            <div className="min-w-0">
              <div className="flex max-w-2xl flex-col gap-4">
                <p className="text-sm font-medium tracking-wide text-muted-foreground">
                  Teknik özellikler
                </p>
                <h3 className="text-3xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-4xl">
                  NFC kartvizit, kısaca.
                </h3>
              </div>
              <dl className="mt-8 grid gap-0 sm:mt-12">
                {CARD_SPECS.map(([term, detail]) => (
                  <div
                    key={term}
                    className="grid gap-1 border-t border-border/60 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6 sm:py-5"
                  >
                    <dt className="font-medium">{term}</dt>
                    <dd className="text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base">
                      {detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <LifestyleImage
              src="/landing/lifestyle/collection.webp"
              className="hidden lg:block"
              alt="Dijivizit NFC kartvizit kaplamaları: açık ve koyu ahşap, gold, gümüş ve siyah metal"
            />
          </div>
        </MobileMore>
      </section>

      <section className="hidden border-t border-border/60 sm:block">
        <div className="mx-auto w-full max-w-6xl px-6 py-16 sm:py-36">
          <div className="flex max-w-2xl flex-col gap-4">
            <p className="text-sm font-medium tracking-wide text-muted-foreground">Rehber</p>
            <h2 className="text-3xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl">
              Dijital kartvizit, kısaca.
            </h2>
          </div>
          <div className="-mx-6 mt-10 flex snap-x snap-mandatory [scrollbar-width:none] gap-4 overflow-x-auto px-6 pb-2 sm:mx-0 sm:mt-16 sm:grid sm:grid-cols-2 sm:gap-x-12 sm:gap-y-12 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
            {GUIDE_BLOCKS.map((b) => (
              <article
                key={b.title}
                className="flex w-[78%] shrink-0 snap-start flex-col gap-3 rounded-3xl bg-neutral-100 p-6 sm:w-auto sm:rounded-none sm:border-t sm:border-border/60 sm:bg-transparent sm:p-0 sm:pt-6"
              >
                <h3 className="text-xl font-semibold tracking-tight">{b.title}</h3>
                <p className="text-base leading-relaxed text-pretty text-muted-foreground">
                  {b.body}
                </p>
                <Link href={b.href} className="text-sm font-medium underline underline-offset-4">
                  Devamını oku
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/60">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-14 sm:gap-12 sm:py-36 lg:grid-cols-[1fr_1.4fr]">
          <div className="flex flex-col gap-4">
            <p className="text-sm font-medium tracking-wide text-muted-foreground">
              Sık sorulan sorular
            </p>
            <h2 className="text-3xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl">
              Dijital kartvizit hakkında.
            </h2>
            <p className="hidden max-w-sm text-base leading-relaxed text-pretty text-muted-foreground lg:block">
              Ayrıntılar için{" "}
              <Link href="/kartvizit" className="text-foreground underline underline-offset-4">
                NFC kartvizit
              </Link>
              ,{" "}
              <Link
                href="/dijital-kartvizit"
                className="text-foreground underline underline-offset-4"
              >
                dijital kartvizit
              </Link>{" "}
              ve{" "}
              <Link
                href="/akilli-kartvizit"
                className="text-foreground underline underline-offset-4"
              >
                akıllı kartvizit
              </Link>{" "}
              sayfalarına,{" "}
              <Link href="/kartvizit" className="text-foreground underline underline-offset-4">
                kartvizit fiyatlarına
              </Link>{" "}
              ve{" "}
              <Link
                href="/rehber/telefonda-nfc-nasil-acilir"
                className="text-foreground underline underline-offset-4"
              >
                telefonda NFC açma rehberine
              </Link>{" "}
              bakabilirsin.
            </p>
          </div>
          <div className="divide-y divide-border/60 border-y border-border/60">
            {FAQ.slice(0, FAQ_ON_PHONES).map(({ q, a }) => (
              <FaqItem key={q} q={q} a={a} />
            ))}
            <MobileMore label="Tüm sorular" className="divide-y divide-border/60">
              {FAQ.slice(FAQ_ON_PHONES).map(({ q, a }) => (
                <FaqItem key={q} q={q} a={a} />
              ))}
            </MobileMore>
          </div>
        </div>
      </section>

      <section className="border-t border-border/60">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 py-14 sm:py-36 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-20">
          <div className="flex flex-col items-start gap-6 sm:gap-8">
            <h2 className="max-w-3xl text-4xl leading-[1.02] font-semibold tracking-tight text-balance sm:text-7xl">
              Kartvizit bitti.
            </h2>
            <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
              Ücretsiz profilini hemen aç. NFC kartı istediğin zaman ekle; linkin aynı kalır.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={registerHref}
                className="inline-flex h-12 items-center rounded-full bg-neutral-950 px-6 text-base font-medium text-white transition-colors hover:bg-neutral-800 active:scale-[0.98]"
              >
                Ücretsiz başla
              </a>
              <a
                href="#kaplamalar"
                className="inline-flex h-12 items-center rounded-full border border-border px-6 text-base font-medium transition-colors hover:bg-muted active:scale-[0.98]"
              >
                Kartları gör
              </a>
            </div>
          </div>
          <LifestyleImage
            src="/landing/lifestyle/hand.webp"
            className="hidden sm:block"
            alt="Elde tutulan mat siyah metal Dijivizit NFC kartvizit"
          />
        </div>
      </section>
      <section id="iletisim" className="scroll-mt-20 border-t border-border/60">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-14 sm:gap-12 sm:py-36 lg:grid-cols-[1fr_1.4fr]">
          <div className="flex flex-col gap-4">
            <p className="text-sm font-medium tracking-wide text-muted-foreground">İletişim</p>
            <h2 className="text-3xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl">
              Bize ulaş.
            </h2>
            <p className="hidden text-lg leading-relaxed text-pretty text-muted-foreground sm:block">
              Kurumsal siparişler, numune kart ya da aklına takılan her şey için ara, yaz ya da
              Eskişehir&rsquo;deki atölyemize uğra.
            </p>
          </div>
          <ContactDetails />
        </div>
      </section>
    </>
  );
}
