import Link from "next/link";
import type { ReactNode } from "react";

import { OfficePrice } from "@/components/marketing/office-price";
import { APP_ORIGIN, MARKETING_ORIGIN } from "@/lib/hosts";
import { GUIDES } from "@/lib/marketing/guides";
import { LANDINGS, type Landing } from "@/lib/marketing/landings";
import { SEGMENTS } from "@/lib/marketing/segments";
import { returnDays, CARD_FINISHES, PRICING } from "@/lib/orders/finishes";
import { routes } from "@/lib/routes";

/* The panels below restate real Dijivizit screens with a made-up viewing; names and numbers are fictional. */

function Panel({ children }: { children: ReactNode }) {
  return (
    <div className="w-full max-w-md rounded-3xl border border-neutral-200 bg-white p-5 text-left shadow-[0_30px_60px_-40px_rgba(0,0,0,0.35)] sm:p-6">
      {children}
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-neutral-600">{label}</p>
      <p className="mt-1 rounded-xl border border-neutral-200 px-3 py-2.5 text-[15px]">{value}</p>
    </div>
  );
}

function LeaveInfo() {
  return (
    <Panel>
      <p className="text-lg font-semibold tracking-tight">Bilgilerinizi bırakın</p>
      <p className="mt-1 text-sm text-neutral-600">
        Selin Aksoy sizi geri arasın ya da size yazsın.
      </p>
      <div className="mt-4 grid gap-3">
        <Field label="Ad soyad" value="Kerem Yalçın" />
        <Field label="Telefon" value="0532 000 00 14" />
        <Field label="Not (isteğe bağlı)" value="Balkonlu 3+1 arıyoruz" />
      </div>
      <p className="mt-4 rounded-xl bg-neutral-950 py-3 text-center text-[15px] font-medium text-white">
        Gönder
      </p>
    </Panel>
  );
}

function VoiceNote() {
  return (
    <Panel>
      <p className="text-sm text-neutral-600">Sizin söylediğiniz</p>
      <p className="mt-2 text-[17px] leading-snug">
        “Kerem Bey daireyi beğendi, eşiyle bir daha bakacak. Balkon şart, kredi çıkacak. Haftaya
        salı arayayım.”
      </p>
      <dl className="mt-5 grid gap-4 border-t border-neutral-200 pt-5 text-[15px]">
        <div>
          <dt className="text-sm text-neutral-600">Not</dt>
          <dd className="mt-1">
            Daireyi beğendi. Eşiyle ikinci gösterim istiyor. Balkon şart, kredili.
          </dd>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <dt className="text-sm text-neutral-600">Hatırlatma</dt>
            <dd className="mt-1 font-medium">Salı · tekrar ara</dd>
          </div>
          <div>
            <dt className="text-sm text-neutral-600">Aşama</dt>
            <dd className="mt-1 font-medium">Görüşme</dd>
          </div>
        </div>
      </dl>
      <p className="mt-5 rounded-xl bg-neutral-950 py-3 text-center text-[15px] font-medium text-white">
        Onayla ve kaydet
      </p>
    </Panel>
  );
}

function Reminder() {
  return (
    <Panel>
      <p className="text-sm text-neutral-600">E-posta · Dijivizit</p>
      <p className="mt-1 text-lg font-semibold tracking-tight">Bugün takip: Kerem Yalçın</p>
      <p className="mt-1 text-[15px] text-neutral-700">Tekrar ara, ikinci gösterim için gün sor.</p>
      <div className="mt-5 border-t border-neutral-200 pt-5">
        <p className="text-sm text-neutral-600">WhatsApp mesajı hazır</p>
        <p className="mt-2 rounded-2xl rounded-tl-md bg-neutral-100 px-4 py-3 text-[15px] leading-snug">
          Merhaba Kerem Bey, geçen hafta gezdiğimiz daire için eşinizle birlikte bu hafta uygun
          olduğunuz bir gün var mı?
        </p>
        <p className="mt-4 rounded-xl bg-neutral-950 py-3 text-center text-[15px] font-medium text-white">
          WhatsApp&apos;ta aç
        </p>
      </div>
    </Panel>
  );
}

function Stages() {
  const rows = [
    ["Kerem Yalçın", "3+1, balkonlu", "Kazanıldı"],
    ["Derya Şen", "Kiralık 2+1", "Görüşme"],
    ["Onur Tekin", "Satıcı, değerleme", "Teklif"],
    ["Pelin Acar", "Yatırımlık 1+1", "Yeni"],
  ];
  return (
    <Panel>
      <p className="text-lg font-semibold tracking-tight">Kişiler</p>
      <ul className="mt-3 divide-y divide-neutral-200">
        {rows.map(([name, note, stage]) => (
          <li key={name} className="flex items-center justify-between gap-4 py-3">
            <div className="min-w-0">
              <p className="truncate text-[15px] font-medium">{name}</p>
              <p className="truncate text-sm text-neutral-600">{note}</p>
            </div>
            <span
              className={
                stage === "Kazanıldı"
                  ? "shrink-0 rounded-full bg-neutral-950 px-3 py-1 text-sm text-white"
                  : "shrink-0 rounded-full border border-neutral-300 px-3 py-1 text-sm"
              }
            >
              {stage}
            </span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function Fold({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="group py-2">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
        <h3>{title}</h3>
        <span
          aria-hidden="true"
          className="text-2xl leading-none font-light text-muted-foreground transition-transform duration-300 group-open:rotate-45"
        >
          +
        </span>
      </summary>
      <div className="flex flex-col gap-4 pb-5 leading-relaxed text-pretty text-muted-foreground">
        {children}
      </div>
    </details>
  );
}

const MOMENTS: { time: string; day: string; title: string; body: string; panel: ReactNode }[] = [
  {
    time: "14.30",
    day: "Cumartesi, kapıda",
    title: "Kartı telefonuna dokundurun.",
    body: "Profiliniz açılır. Alıcı sizi ofis adınızla rehberine kaydeder, “Bilgilerimi bırak” ile adını ve numarasını size gönderir. Uygulama indirmez.",
    panel: <LeaveInfo />,
  },
  {
    time: "15.05",
    day: "Cumartesi, arabada",
    title: "Aklınızdakini söyleyin, yazmayın.",
    body: "Gösterimden çıkınca konuşarak anlatın. Not, hatırlatma günü, aşama ve WhatsApp mesajı hazırlanır; siz bakıp onaylarsınız. Alıcının sesi kaydedilmez, yalnızca sizin anlattığınız yazıya döner.",
    panel: <VoiceNote />,
  },
  {
    time: "09.00",
    day: "Salı, ofiste",
    title: "Kimi arayacağınız önünüzde.",
    body: "Günü gelen kişi sabah e-postanıza düşer. Mesajı, kişinin adıyla hazır bulursunuz; WhatsApp'ta açıp göndermek size kalır.",
    panel: <Reminder />,
  },
  {
    time: "Tapu",
    day: "Ve sonrası",
    title: "Kim hangi aşamada, tek listede.",
    body: "Alıcı, satıcı, kiracı: herkes yeni, görüşme, teklif ya da kazanıldı. Satışı biten müşteri de listede kalır; aylar sonra yeniden arayabilirsiniz.",
    panel: <Stages />,
  },
];

const SIGNS: [string, number, number][] = [
  ["Apartman tabelası", 64, 9],
  ["Vitrin ilanı", 41, 3],
  ["Broşür", 12, 1],
];

const primary =
  "inline-flex h-12 items-center rounded-full bg-neutral-950 px-7 text-base font-medium text-white transition-[transform,background-color] hover:bg-neutral-800 active:scale-[0.98]";
const secondary =
  "inline-flex h-12 items-center rounded-full border border-neutral-300 px-7 text-base font-medium transition-[transform,background-color] hover:bg-neutral-100 active:scale-[0.98]";

/** /dijital-kartvizit/emlakci: one property viewing, told hour by hour. */
export function EmlakPage({ landing: l }: { landing: Landing }) {
  const url = `${MARKETING_ORIGIN}/${l.slug}`;
  const pvc = CARD_FINISHES.find((f) => f.material === "pvc")!;
  const guides = l.guides.flatMap((slug) => GUIDES.find((g) => g.slug === slug) ?? []);
  const siblings = l.siblings.flatMap(
    (slug) => [...LANDINGS, ...SEGMENTS].find((x) => x.slug === slug) ?? [],
  );
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#page`,
        url,
        name: l.h1,
        description: l.description,
        inLanguage: "tr-TR",
        isPartOf: { "@id": `${MARKETING_ORIGIN}/#website` },
        about: l.term,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Dijivizit", item: `${MARKETING_ORIGIN}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Dijital kartvizit",
            item: `${MARKETING_ORIGIN}/dijital-kartvizit`,
          },
          { "@type": "ListItem", position: 3, name: l.term, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: l.faq.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <header className="mx-auto grid w-full max-w-6xl items-center gap-10 px-6 pt-28 pb-16 sm:pt-36 sm:pb-24 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div className="flex flex-col gap-6">
          <h1 className="flex flex-col gap-4">
            <span className="text-base font-medium text-muted-foreground">{l.h1}</span>
            <span className="text-[2.75rem] leading-[1.02] font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl">
              Daireyi gezen alıcı sizi unutmasın.
            </span>
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground sm:text-xl">
            Kartınızı telefonuna dokundurun. O sizi rehberine kaydetsin, numarasını size bıraksın.
            Ne zaman arayacağınızı Dijivizit hatırlatsın.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={`${APP_ORIGIN}${routes.register}`} className={primary}>
              Ücretsiz oluştur
            </a>
            <a href="#ofis" className={secondary}>
              Ofis fiyatını hesapla
            </a>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- static stills; no image optimizer on Workers */}
        <img
          src="/landing/lifestyle/handover.webp"
          alt="Emlak danışmanı masada siyah metal Dijivizit kartını müşterisine uzatıyor"
          width={928}
          height={1152}
          fetchPriority="high"
          className="aspect-[4/5] w-full rounded-3xl object-cover max-lg:aspect-[4/3]"
        />
      </header>

      <section className="border-t border-border/60 bg-neutral-50">
        <div className="mx-auto w-full max-w-6xl px-6 py-16 sm:py-28">
          <h2 className="max-w-2xl text-3xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl">
            Bir gösterim, baştan sona.
          </h2>
          <ol className="mt-12 sm:mt-20">
            {MOMENTS.map((m) => (
              <li
                key={m.time}
                className="grid gap-8 border-t border-neutral-300 py-10 sm:py-16 lg:grid-cols-[1fr_1fr] lg:gap-16"
              >
                <div className="lg:sticky lg:top-28 lg:self-start">
                  <p className="text-6xl leading-none font-semibold tracking-tighter tabular-nums sm:text-8xl">
                    {m.time}
                  </p>
                  <p className="mt-3 text-muted-foreground">{m.day}</p>
                  <h3 className="mt-6 max-w-md text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
                    {m.title}
                  </h3>
                  <p className="mt-3 max-w-md leading-relaxed text-pretty text-foreground/80 sm:text-lg">
                    {m.body}
                  </p>
                </div>
                <div className="flex lg:justify-end">{m.panel}</div>
              </li>
            ))}
          </ol>
          <p className="border-t border-neutral-300 pt-6 text-sm text-muted-foreground">
            Ekranlardaki isimler ve rakamlar örnektir. Sesli not, satış aşamaları ve tabela takibi
            Pro özelliğidir; kart alanlara 1 yıl Pro dahildir.
          </p>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 py-16 sm:py-28 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-5">
          <h2 className="text-3xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl">
            Hangi tabela müşteri getiriyor?
          </h2>
          <p className="max-w-lg leading-relaxed text-pretty text-foreground/80 sm:text-lg">
            Her tabelaya, vitrin ilanına ve broşüre ayrı QR kod koyun. Ofis kapalıyken önünden geçen
            biri de okutup numarasını bırakabilir. Kaç kişinin okuttuğunu, kaçının bilgisini
            bıraktığını yan yana görürsünüz.
          </p>
        </div>
        <div className="rounded-3xl border border-neutral-200 p-6 sm:p-8">
          <div className="flex justify-between gap-4 border-b border-neutral-200 pb-3 text-sm text-neutral-600">
            <span>Kaynak</span>
            <span>Bakan / bilgi bırakan</span>
          </div>
          <ul>
            {SIGNS.map(([name, seen, left]) => (
              <li key={name} className="border-b border-neutral-200 py-5 last:border-0 last:pb-0">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-medium">{name}</span>
                  <span className="tabular-nums">
                    {seen} / <strong className="font-semibold">{left}</strong>
                  </span>
                </div>
                <div className="mt-3 h-2 rounded-full bg-neutral-100">
                  <div
                    className="h-full rounded-full bg-neutral-950"
                    style={{ width: `${(seen / SIGNS[0]![1]) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="ofis" className="scroll-mt-16 bg-neutral-950 text-white">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-16 sm:py-28 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-5">
            <h2 className="text-3xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl">
              Danışman ayrılır, kart ofiste kalır.
            </h2>
            <p className="max-w-lg leading-relaxed text-pretty text-neutral-300 sm:text-lg">
              Kartları ofis panelinden danışmanlara atarsınız. Biri ayrılınca kart yeniden basılmaz;
              yeni danışmanın profiline geçirirsiniz. Ofis kartlarından gelen kişileri de tek
              listede görürsünüz.
            </p>
            <ul className="mt-2 grid gap-3 text-neutral-300">
              <li>
                {PRICING.bulkMinQuantity} ve üzeri kartta %{PRICING.bulkDiscountPercent} indirim ve
                ofisinizin logosu
              </li>
              <li>3–5 iş gününde teslim, kargo ücretsiz</li>
              <li>
                Denemek isteyene: PVC kartta {returnDays(pvc)} gün para iade (logolu kartlar hariç)
              </li>
            </ul>
          </div>
          <OfficePrice />
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl px-6 pb-28">
        <section className="grid gap-10 pt-16 sm:pt-28 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="text-3xl font-semibold tracking-tight text-balance">
            Emlakta dijital kartvizit nasıl kullanılır?
          </h2>
          <div className="divide-y divide-border/60 border-y border-border/60">
            {l.sections.map((s) => (
              <Fold key={s.heading} title={s.heading}>
                {s.list ? (
                  <ul className="flex list-disc flex-col gap-2 pl-5">
                    {s.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
                {s.paragraphs?.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
              </Fold>
            ))}
          </div>
        </section>

        <section className="mt-20 grid gap-10 border-t border-border/60 pt-16 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="text-3xl font-semibold tracking-tight text-balance">
            Emlakçıların sordukları
          </h2>
          <div className="divide-y divide-border/60 border-y border-border/60">
            {l.faq.map(({ q, a }) => (
              <Fold key={q} title={q}>
                <p>{a}</p>
              </Fold>
            ))}
          </div>
        </section>

        <nav
          aria-label="İlgili sayfalar"
          className="mt-16 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground"
        >
          {guides.map((g) => (
            <Link key={g.slug} href={`/rehber/${g.slug}`} className="hover:text-foreground">
              {g.title}
            </Link>
          ))}
          {siblings.map((s) => (
            <Link
              key={s.slug}
              href={s.slug === "nfc-kartvizit" ? "/kartvizit" : `/${s.slug}`}
              className="hover:text-foreground"
            >
              {s.term}
            </Link>
          ))}
        </nav>
      </div>
    </article>
  );
}
