import type { Metadata } from "next";
import Link from "next/link";

import { PlanCards } from "@/components/marketing/plan-cards";
import { APP_ORIGIN, MARKETING_ORIGIN } from "@/lib/hosts";
import { CONTENT_UPDATED } from "@/lib/marketing/content-updated";
import { FREE_CONTACT_LIMIT } from "@/lib/plan";
import { PRICING, formatTry } from "@/lib/orders/finishes";
import { routes } from "@/lib/routes";

const PATH = "/ozellikler";
const TITLE = "Dijivizit Özellikleri: Dijital Kartvizit + Satış Takibi (CRM) | Dijivizit";
const DESCRIPTION =
  "NFC ve QR dijital kartvizit, kişi listesi, satış aşamaları, AI sesli not, kartvizit tarama, fuar kampanyası QR takibi ve analitik. Gerçek ekranlarla tüm özellikler. Ücretsiz başlayın.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PATH,
    images: [`${MARKETING_ORIGIN}/ozellikler/kanban.webp`],
  },
};

type Shot = { src: string; alt: string; w: number; h: number; phone?: boolean };
type Section = {
  id: string;
  kicker: string;
  title: string;
  body: string;
  points: string[];
  shots: Shot[];
  pro?: boolean;
};

const s = (src: string, alt: string, w: number, h: number, phone = false): Shot => ({
  src: `/ozellikler/${src}.webp`,
  alt,
  w,
  h,
  phone,
});

const SECTIONS: Section[] = [
  {
    id: "dijital-profil",
    kicker: "Dijital profil",
    title: "Bütün iletişim bilgileriniz tek sayfada.",
    body: "NFC kartınız telefona dokunduğunda, QR kodunuz okutulduğunda ya da linkiniz açıldığında profiliniz tarayıcıda açılır. Karşınızdaki kişi uygulama indirmez.",
    points: [
      "“Rehberime Kaydet” ile tek dokunuşta telefon rehberine kayıt",
      "Telefon, WhatsApp, e-posta, web sitesi, adres ve sosyal hesaplar",
      "İsterseniz IBAN, fatura bilgileri, PDF belgeler ve ürün vitrini",
      "“Bilgilerimi bırak” formu: ziyaretçi adını ve numarasını size iletir",
      "Ziyaretçinin telefonu İngilizceyse profil İngilizce açılır",
    ],
    shots: [
      s("profil", "Telefonda açılmış Dijivizit dijital kartvizit profili", 780, 1600, true),
      s("bilgi-birak", "Ziyaretçinin bilgilerini bıraktığı form", 390, 800, true),
    ],
  },
  {
    id: "panel",
    kicker: "Panel",
    title: "Kimi bugün aramanız gerektiğini bilirsiniz.",
    body: "Panelin ilk ekranı profilinizin durumunu ve bugün takip etmeniz gereken kişileri gösterir. Takip günü sabahı e-postanıza da hatırlatma düşer.",
    points: [
      "Profili tek tıkla yayına alma ya da gizleme",
      "Bugün takip edilecek kişiler listesi",
      "Profil, görünüm, bağlantılar, belgeler ve ürünler tek yerden",
    ],
    shots: [s("panel", "Dijivizit paneli ana ekranı", 800, 530)],
  },
  {
    id: "kisiler",
    kicker: "Kişiler ve satış hattı",
    title: "Tanışmadan satışa, aşama aşama.",
    body: "Kartınızdan bilgi bırakan, elle eklediğiniz ya da içe aktardığınız herkes Kişiler listesinde. Her kişi bir aşamada: Yeni, İletişime geçildi, Nitelikli, Görüşme, Teklif, Kazanıldı, Kaybedildi.",
    points: [
      "Liste ve kanban görünümü; her sütunda toplam tutar",
      "Açık fırsatlar, kazanılan tutar ve kazanma oranı her zaman üstte",
      "Etiket, aşama ve metinle arama; Excel’e (CSV) aktarma",
      `Ücretsiz planda ${FREE_CONTACT_LIMIT} kişi, Pro’da sınırsız`,
    ],
    shots: [
      s("kanban", "Satış aşamalarına göre kanban görünümü", 800, 330),
      s("kisi-listesi", "Aşama ve tutarlarla kişi listesi", 800, 700),
    ],
    pro: true,
  },
  {
    id: "kisi-sayfasi",
    kicker: "Kişi sayfası",
    title: "Her tanışmanın tam hikâyesi.",
    body: "Kişinin aşaması, beklenen tutarı, notları, hatırlatmaları ve geçmişi tek sayfada. Geçmiş yalnızca gerçekten kaydedilen olayları gösterir.",
    points: [
      "Tek tıkla arama ve WhatsApp",
      "WhatsApp şablonları: {ad}, {sirket} ve kart linkiniz otomatik dolar",
      "Mesaj WhatsApp’ta açılır; göndermeden önce değiştirirsiniz",
      "Hatırlatma: yarın, 1 hafta, 1 ay ya da istediğiniz gün",
    ],
    shots: [
      s("kisi-sayfasi", "Kişi sayfasında aşama, tutar ve WhatsApp mesajı", 800, 740),
      s("gecmis", "Kişinin kayıtlı geçmişi", 800, 555),
    ],
  },
  {
    id: "yapay-zeka",
    kicker: "Yapay zekâ",
    title: "Anlatın, not düşsün.",
    body: "Görüşmeden sonra konuşarak ya da yazarak anlatırsınız. Yapay zekâ notu düzenler; etiket, hatırlatma tarihi, aşama ve WhatsApp mesajı önerir. Siz onaylamadan hiçbir şey kaydedilmez.",
    points: [
      "AI sesli not: “salı arayacağım” gibi tarihler bugüne göre hesaplanır",
      "AI özet: notlardan kısa özet, sonraki adım ve eksik bilgiler",
      "Ses kaydedilmez; telefon ve e-posta yapay zekâya gönderilmez",
    ],
    shots: [
      s("sesli-not", "Sesli nottan çıkan not, etiket, hatırlatma ve WhatsApp önerisi", 800, 760),
      s("ai-ozet", "Kişinin kayıtlarından AI özeti", 800, 375),
    ],
    pro: true,
  },
  {
    id: "kisi-ekleme",
    kicker: "Hızlı kişi ekleme",
    title: "Kâğıt kartvizit, saniyede kişi.",
    body: "Size verilen kâğıt kartvizitin fotoğrafını çekersiniz; ad, unvan, şirket, telefon ve e-posta doldurulur. Eski kişilerinizi de tek seferde aktarırsınız.",
    points: [
      "Kartvizit tarama; fotoğraf saklanmaz",
      "Telefon rehberinden (.vcf), Google Kişiler, Outlook ve Excel’den (.csv) içe aktarma",
      "Sütunlar otomatik eşleşir, listede olan kişiler atlanır",
    ],
    shots: [
      s("kartvizit-tarama", "Fotoğraftan okunan kartvizit bilgileri", 800, 790),
      s("ice-aktarma", "CSV dosyasından kişi içe aktarma", 800, 680),
    ],
  },
  {
    id: "kampanyalar",
    kicker: "Kampanyalar ve QR",
    title: "Hangi fuar, hangi broşür satış getirdi?",
    body: "Her stand, broşür ve reklam için ayrı QR kod oluşturursunuz. Kampanya sayfası açılıştan kazanılan satışa kadar huniyi gösterir; yalnızca gerçekten kaydedilen rakamlar.",
    points: [
      "Kaynak başına açılış, tekil ziyaretçi ve kişi sayısı",
      "Kaynaktan gelen kişilerin aşamaları ve kazanılan tutar",
      "Logolu, renkli, noktalı QR kod; PNG ya da SVG indirme",
    ],
    shots: [
      s("kampanya", "Fuar kampanyasının sonuç hunisi ve QR kaynakları", 800, 575),
      s("logolu-qr", "Renk, nokta stili ve logo seçilen QR kod", 800, 405),
    ],
    pro: true,
  },
  {
    id: "analitik",
    kicker: "Analitik",
    title: "Kartınız işe yarıyor mu? Rakamla görün.",
    body: "Profilinizin kaç kez açıldığını, kaç kişinin rehberine kaydettiğini, hangi şehirden ve hangi telefonla açıldığını görürsünüz.",
    points: [
      "Görüntülenme, tekil ziyaretçi, rehbere kaydeden, bilgi bırakan",
      "Günlük grafik, saat ve gün ısı haritası",
      "Konum IP’den yaklaşık bulunur; IP adresi saklanmaz",
    ],
    shots: [
      s("analitik", "Analitik özet ve günlük görüntülenme grafiği", 800, 690),
      s("analitik-sehir", "Şehir, cihaz ve dönüşüm dağılımı", 800, 500),
    ],
  },
];

const TEAM = [
  {
    title: "Kart şirkette kalır",
    body: "Şirket kartlarını çalışanlara atarsınız; biri ayrılınca kart yeni kişiye devredilir, fiziksel kart aynı kalır.",
  },
  {
    title: "Ekip satış raporu",
    body: "Üye bazında toplanan kişi, açık, kazanılan ve kaybedilen tutar ve kazanma oranı; son 30, 90 gün ya da tümü.",
  },
  {
    title: "Kişi atama ve departman",
    body: "Ekip kartından gelen kişiyi temsilciye atarsınız; notları, hatırlatmaları ve geçmişi de onunla gider.",
  },
  {
    title: "Profilde “Ekibimiz”",
    body: "Açarsanız her üyenin profilinde ekipteki diğer kişiler görünür; ziyaretçi doğru kişiye ulaşır.",
  },
];

const FAQ = [
  {
    q: "Dijivizit’i kullanmak için uygulama indirmek gerekir mi?",
    a: "Hayır. Profiliniz tarayıcıda açılır; karşınızdaki kişi de siz de uygulama indirmezsiniz. Panel telefonda ve bilgisayarda çalışır.",
  },
  {
    q: "Hangi özellikler ücretsiz?",
    a: `Ücretsiz planda dijital profil, link, QR kod, bilgi bırakma formu, analitik ve ${FREE_CONTACT_LIMIT} kişiye kadar kişi listesi süresizdir. Satış aşamaları, kampanyalar, AI sesli not, AI özet ve kartvizit tarama Pro’dadır (yıllık ${formatTry(PRICING.digitalYearlyFee)}). NFC kart alanlara 1 yıl Pro dahildir.`,
  },
  {
    q: "Yapay zekâ kişilerimin bilgilerini görüyor mu?",
    a: "Sesli notta yalnızca sizin anlattığınız metin ve kişinin adı, AI özette ise notlar ve geçmiş gönderilir. Telefon numarası ve e-posta gönderilmez, ses kaydedilmez ve sonuç siz onaylamadan kaydedilmez.",
  },
  {
    q: "WhatsApp mesajlarını Dijivizit mi gönderiyor?",
    a: "Hayır. Şablondan hazırlanan mesaj kendi WhatsApp’ınızda açılır, göndermeden önce değiştirebilirsiniz. Dijivizit sizin adınıza mesaj göndermez ve “iletildi” bilgisi göstermez.",
  },
];

function ShotFrame({ shot }: { shot: Shot }) {
  if (shot.phone) {
    return (
      <div className="w-[46%] max-w-[15rem] shrink-0 rounded-[1.9rem] bg-neutral-950 p-1.5 shadow-[0_30px_50px_-28px_rgba(0,0,0,0.55)]">
        {/* eslint-disable-next-line @next/next/no-img-element -- static stills; no image optimizer on Workers */}
        <img
          src={shot.src}
          alt={shot.alt}
          width={shot.w}
          height={shot.h}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full rounded-[1.5rem]"
        />
      </div>
    );
  }
  return (
    <figure className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-[0_30px_50px_-34px_rgba(0,0,0,0.4)]">
      <div
        className="flex h-7 items-center gap-1.5 border-b border-neutral-200 bg-neutral-50 px-3"
        aria-hidden="true"
      >
        <span className="size-2 rounded-full bg-neutral-300" />
        <span className="size-2 rounded-full bg-neutral-300" />
        <span className="size-2 rounded-full bg-neutral-300" />
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- static stills; no image optimizer on Workers */}
      <img
        src={shot.src}
        alt={shot.alt}
        width={shot.w}
        height={shot.h}
        loading="lazy"
        decoding="async"
        className="block h-auto w-full"
      />
    </figure>
  );
}

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${MARKETING_ORIGIN}${PATH}#webpage`,
      url: `${MARKETING_ORIGIN}${PATH}`,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "tr-TR",
      isPartOf: { "@id": `${MARKETING_ORIGIN}/#website` },
      dateModified: CONTENT_UPDATED,
    },
    {
      "@type": "SoftwareApplication",
      name: "Dijivizit",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, iOS, Android",
      url: `${MARKETING_ORIGIN}${PATH}`,
      publisher: { "@id": `${MARKETING_ORIGIN}/#organization` },
      offers: [
        { "@type": "Offer", name: "Ücretsiz", price: "0", priceCurrency: "TRY" },
        {
          "@type": "Offer",
          name: "Pro (yıllık)",
          price: PRICING.digitalYearlyFee.toFixed(2),
          priceCurrency: "TRY",
        },
      ],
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

export default function FeaturesPage() {
  const registerHref = `${APP_ORIGIN}${routes.register}`;
  return (
    <>
      <script
        type="application/ld+json"
        // JSON.stringify output is safe here: all values are static strings.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }}
      />
      <section className="mx-auto w-full max-w-6xl px-6 pt-32 sm:pt-40">
        <div className="flex max-w-3xl flex-col gap-6">
          <p className="text-sm font-medium tracking-wide text-muted-foreground">Özellikler</p>
          <h1 className="text-5xl leading-[1.02] font-semibold tracking-tight text-balance sm:text-6xl">
            Dijital kartvizit ve satış takibi, tek yerde.
          </h1>
          <p className="text-lg leading-relaxed text-pretty text-muted-foreground sm:text-xl">
            Kartınız tanışmayı başlatır; Dijivizit sonrasını yönetir: kim bilgisini bıraktı, kimi ne
            zaman arayacaksınız, hangi fuar müşteri getirdi. Aşağıdaki ekranların hepsi gerçek
            paneldendir.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={registerHref}
              className="inline-flex h-11 items-center rounded-full bg-neutral-950 px-6 text-sm font-medium text-white transition-transform hover:bg-neutral-800 active:scale-[0.98]"
            >
              Ücretsiz başla
            </a>
            <Link
              href="/dijital-kartvizit-fiyatlari"
              className="inline-flex h-11 items-center rounded-full border border-neutral-300 bg-white px-6 text-sm font-medium transition-transform hover:bg-neutral-50 active:scale-[0.98]"
            >
              Fiyatlar
            </Link>
          </div>
        </div>
        <nav aria-label="Bölümler" className="mt-12 flex flex-wrap gap-2">
          {SECTIONS.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className="rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-sm hover:bg-neutral-50"
            >
              {sec.kicker}
            </a>
          ))}
          <a
            href="#ekip"
            className="rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-sm hover:bg-neutral-50"
          >
            Ekip
          </a>
        </nav>
      </section>

      {SECTIONS.map((sec, i) => (
        <section
          key={sec.id}
          id={sec.id}
          className="mx-auto grid w-full max-w-6xl scroll-mt-24 gap-10 px-6 pt-24 sm:pt-32 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16"
        >
          <div className={`flex flex-col gap-4 ${i % 2 ? "lg:order-2" : ""}`}>
            <p className="flex items-center gap-2 text-sm font-medium tracking-wide text-muted-foreground">
              <span className="font-mono text-xs">{String(i + 1).padStart(2, "0")}</span>
              {sec.kicker}
              {sec.pro ? (
                <span className="rounded-full bg-neutral-950 px-2 py-0.5 text-[11px] font-medium text-white">
                  Pro
                </span>
              ) : null}
            </p>
            <h2 className="text-3xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-4xl">
              {sec.title}
            </h2>
            <p className="text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
              {sec.body}
            </p>
            <ul className="mt-2 flex flex-col gap-2.5">
              {sec.points.map((p) => (
                <li
                  key={p}
                  className="flex gap-3 text-sm leading-relaxed text-neutral-700 sm:text-base"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.7em] h-px w-4 shrink-0 bg-neutral-400"
                  />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div
            className={`flex gap-4 ${sec.shots.every((x) => x.phone) ? "items-start justify-center" : "flex-col"} ${i % 2 ? "lg:order-1" : ""}`}
          >
            {sec.shots.map((shot) => (
              <ShotFrame key={shot.src} shot={shot} />
            ))}
          </div>
        </section>
      ))}

      <section id="ekip" className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 pt-24 sm:pt-32">
        <div className="flex max-w-2xl flex-col gap-4">
          <p className="text-sm font-medium tracking-wide text-muted-foreground">Ekip</p>
          <h2 className="text-3xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-4xl">
            Şirket kartları ve satış ekibi için.
          </h2>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((t) => (
            <li key={t.title} className="flex flex-col gap-2 rounded-2xl bg-neutral-100 p-6">
              <h3 className="font-semibold">{t.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{t.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pt-12">
        <PlanCards registerHref={registerHref} />
      </section>

      <section className="mx-auto w-full max-w-3xl px-6 py-24 sm:py-32">
        <h2 className="text-3xl font-semibold tracking-tight">Sık sorulanlar</h2>
        <div className="mt-8 flex flex-col divide-y divide-neutral-200">
          {FAQ.map((f) => (
            <div key={f.q} className="flex flex-col gap-2 py-5">
              <h3 className="font-semibold">{f.q}</h3>
              <p className="leading-relaxed text-muted-foreground">{f.a}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-xs text-muted-foreground">
          Panel ekran görüntülerindeki kişi ve firma adları örnektir; gerçek kişilere ait değildir.
        </p>
      </section>
    </>
  );
}
