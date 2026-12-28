import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { APP_ORIGIN, MARKETING_ORIGIN } from "@/lib/hosts";
import { GUIDES, getGuide } from "@/lib/marketing/guides";
import { FINISHES, formatTry } from "@/lib/orders/finishes";

const CHEAPEST_CARD = Math.min(
  ...FINISHES.filter((f) => f.material !== "digital").map((f) => f.price),
);

/** Phone how-to guides bring readers who just learned what NFC does; show them the card. */
const isNfcHowTo = (slug: string) =>
  /nfc-(acma|nasil-acilir)|nfc-etiket|nfc-kart-programlama/.test(slug);

function NfcCardPromo() {
  return (
    <aside className="flex flex-col gap-3 overflow-hidden rounded-2xl bg-neutral-950 p-7 text-white">
      {/* eslint-disable-next-line @next/next/no-img-element -- static rendered still */}
      <img
        src="/landing/finishes/black.webp"
        alt="Siyah metal NFC kartvizit"
        width={1600}
        height={900}
        loading="lazy"
        decoding="async"
        className="-mx-7 -mt-7 mb-4 aspect-[16/9] w-[calc(100%+3.5rem)] max-w-none object-cover"
      />
      <p className="text-sm font-medium text-white/60">NFC açıldı mı?</p>
      <p className="text-xl font-semibold tracking-tight text-balance">
        Telefonuna dokununca kartvizitin açılsın.
      </p>
      <p className="leading-relaxed text-white/70">
        NFC kartvizit karşındakinin telefonuna dokunur, profilin uygulama olmadan açılır; seni tek
        dokunuşla rehberine kaydeder. Mat siyah PVC, ahşap ve metal; {formatTry(CHEAPEST_CARD)}
        &apos;den başlayan fiyatlarla, kargo ücretsiz.
      </p>
      <div className="flex flex-wrap gap-2.5 pt-1">
        <Link
          href="/kartvizit"
          className="inline-flex h-11 items-center rounded-full bg-white px-5 text-sm font-medium text-neutral-950 transition-transform active:scale-[0.98]"
        >
          Kartları ve fiyatları gör
        </Link>
        <Link
          href="/kartvizit#nasil-calisir"
          className="inline-flex h-11 items-center rounded-full border border-white/25 px-5 text-sm font-medium transition-transform active:scale-[0.98]"
        >
          Nasıl çalışır?
        </Link>
      </div>
    </aside>
  );
}

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const guide = getGuide((await params).slug);
  if (!guide) return {};
  const url = `/rehber/${guide.slug}`;
  return {
    // Google shows ~60 characters; drop the brand suffix rather than cut the title.
    title: {
      absolute: guide.title.length > 50 ? guide.title : `${guide.title} | Dijivizit`,
    },
    description: guide.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: guide.title,
      description: guide.description,
      url,
      images: [{ url: guide.image, width: 1080, height: 1350, alt: guide.imageAlt }],
    },
  };
}

/** The money pages every guide points at, with their exact search terms as anchors. */
const HUBS = [
  { label: "Dijital kartvizit", href: "/dijital-kartvizit" },
  { label: "NFC kartvizit", href: "/kartvizit" },
  { label: "Akıllı kartvizit", href: "/akilli-kartvizit" },
  { label: "Metal kartvizit", href: "/metal-kartvizit" },
  { label: "Dijital kartvizit fiyatları", href: "/dijital-kartvizit-fiyatlari" },
];

export default async function GuidePage({ params }: Params) {
  const guide = getGuide((await params).slug);
  if (!guide) notFound();

  const url = `${MARKETING_ORIGIN}/rehber/${guide.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: guide.title,
        description: guide.description,
        image: `${MARKETING_ORIGIN}${guide.image}`,
        datePublished: guide.published,
        dateModified: guide.updated ?? guide.published,
        inLanguage: "tr-TR",
        mainEntityOfPage: url,
        author: { "@id": `${MARKETING_ORIGIN}/#organization` },
        publisher: { "@id": `${MARKETING_ORIGIN}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Dijivizit", item: `${MARKETING_ORIGIN}/` },
          { "@type": "ListItem", position: 2, name: "Rehber", item: `${MARKETING_ORIGIN}/rehber` },
          { "@type": "ListItem", position: 3, name: guide.label, item: url },
        ],
      },
      ...(guide.faq
        ? [
            {
              "@type": "FAQPage",
              mainEntity: guide.faq.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
    ],
  };
  // The next three guides (wrapping), so internal links spread over every guide.
  const at = GUIDES.findIndex((g) => g.slug === guide.slug);
  const others = [1, 2, 3].map((i) => GUIDES[(at + i) % GUIDES.length]!);

  return (
    <article className="mx-auto w-full max-w-6xl px-6 pt-32 pb-28 sm:pt-40">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <nav aria-label="Konum" className="mb-8 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">
          Dijivizit
        </Link>
        {" / "}
        <Link href="/rehber" className="hover:text-foreground">
          Rehber
        </Link>
      </nav>

      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-16">
        <div className="flex max-w-2xl flex-col gap-10">
          <header className="flex flex-col gap-5">
            <h1 className="text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl">
              {guide.title}
            </h1>
            <p className="text-lg text-muted-foreground">{guide.description}</p>
            <p className="text-sm text-muted-foreground">
              Dijivizit ·{" "}
              <time dateTime={guide.updated ?? guide.published}>
                {new Date(guide.updated ?? guide.published).toLocaleDateString("tr-TR", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </time>
              {guide.updated ? " tarihinde güncellendi" : ""}
            </p>
          </header>

          {guide.sections.map((s, i) => (
            <section key={s.heading} className="flex flex-col gap-4">
              {i === 1 && isNfcHowTo(guide.slug) ? <NfcCardPromo /> : null}
              <h2 className="text-2xl font-semibold tracking-tight">{s.heading}</h2>
              {s.paragraphs.map((p) => (
                <p key={p} className="leading-relaxed text-foreground/85">
                  {p}
                </p>
              ))}
              {s.list && (
                <ul className="flex list-disc flex-col gap-2 pl-5 leading-relaxed text-foreground/85">
                  {s.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {s.link && (
                <p>
                  <a
                    href={s.link.href}
                    className="font-medium underline underline-offset-4 hover:text-foreground"
                    {...(s.link.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener" }
                      : {})}
                  >
                    {s.link.label}
                  </a>
                </p>
              )}
            </section>
          ))}

          {guide.faq && (
            <section className="flex flex-col gap-5">
              <h2 className="text-2xl font-semibold tracking-tight">Sık sorulanlar</h2>
              {guide.faq.map((f) => (
                <div key={f.q} className="flex flex-col gap-1.5">
                  <h3 className="font-semibold">{f.q}</h3>
                  <p className="leading-relaxed text-foreground/85">{f.a}</p>
                </div>
              ))}
            </section>
          )}

          <div className="flex flex-col items-start gap-4 rounded-2xl border border-border/60 p-8">
            <p className="text-xl font-semibold tracking-tight">
              Dijital kartvizitini ücretsiz oluştur.
            </p>
            <p className="text-muted-foreground">
              Profil, link, QR kod ve bilgi bırakma formu ücretsiz planda süresiz. Tanıştığın
              kişileri satış aşamalarıyla takip et; istediğinde metal, ahşap ya da PVC NFC kart al.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={`${APP_ORIGIN}/register`}
                className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85"
              >
                Ücretsiz başla
              </a>
              <Link
                href="/kartvizit"
                className="rounded-full border border-border px-6 py-3 text-sm font-medium hover:bg-muted"
              >
                NFC kartları gör
              </Link>
            </div>
          </div>
        </div>

        <aside className="flex flex-col gap-10">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
            {/* eslint-disable-next-line @next/next/no-img-element -- static stills; no image optimizer on Workers */}
            <img
              src={guide.image}
              alt={guide.imageAlt}
              width={1080}
              height={1350}
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <nav aria-label="Konular" className="flex flex-col gap-3">
            <p className="text-sm font-medium tracking-wide text-muted-foreground">Konular</p>
            <div className="flex flex-wrap gap-2">
              {HUBS.map((h) => (
                <Link
                  key={h.href}
                  href={h.href}
                  className="rounded-full border border-border px-3 py-1.5 text-sm hover:bg-muted"
                >
                  {h.label}
                </Link>
              ))}
            </div>
          </nav>
          <div className="flex flex-col gap-4">
            <p className="text-sm font-medium tracking-wide text-muted-foreground">
              Diğer rehberler
            </p>
            {others.map((g) => (
              <Link key={g.slug} href={`/rehber/${g.slug}`} className="font-medium hover:underline">
                {g.title}
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </article>
  );
}
