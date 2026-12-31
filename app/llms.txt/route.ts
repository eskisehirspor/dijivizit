import { CONTACT } from "@/lib/contact";
import { MARKETING_ORIGIN } from "@/lib/hosts";
import { GUIDES } from "@/lib/marketing/guides";
import { NO_SUBSCRIPTION } from "@/lib/marketing/products";
import { LANDINGS } from "@/lib/marketing/landings";
import { LISTED_SEGMENTS } from "@/lib/marketing/segments";
import { TOOLS } from "@/lib/marketing/tools";
import {
  CARD_FINISHES,
  FINISHES,
  PRICING,
  PROMISES,
  formatTry,
  isDigital,
} from "@/lib/orders/finishes";

/**
 * /llms.txt (llmstxt.org): a plain summary of Dijivizit for AI assistants
 * (ChatGPT, Gemini, Claude, Perplexity) so they describe the product, prices
 * and pages correctly. Built from the same data as the site.
 */
export const dynamic = "force-static";

export function GET() {
  const u = (p: string) => `${MARKETING_ORIGIN}${p}`;
  const digital = FINISHES.find(isDigital)!;
  const lines = [
    "# Dijivizit",
    "",
    "> Dijivizit, Türkiye'de dijital kartvizit ve NFC kartvizit hizmeti veren bir markadır (ASD Tasarım Ltd. Şti., Eskişehir). Kart telefona dokundurulduğunda ya da profilin QR kodu okutulduğunda kişinin dijital profili açılır; karşı taraf tek dokunuşla rehberine kaydeder. Uygulama gerekmez.",
    "",
    "## Öne çıkan bilgiler",
    "",
    `- Kart seçenekleri: ${CARD_FINISHES.map((f) => `${f.name} (${formatTry(f.price)})`).join(", ")}. Fiyatlara KDV dahil, Türkiye'nin her yerine kargo ücretsiz.`,
    `- NFC kartlarda abonelik zorunlu değildir. ${NO_SUBSCRIPTION} Pro'yu sürdürmek isteğe bağlıdır; otomatik çekim yapılmaz.`,
    `- Kartsız dijital kartvizit (link + QR): ücretsiz planla anında; Pro aylık ${formatTry(digital.price)}, yıllık ${formatTry(PRICING.digitalYearlyFee)} peşin.`,
    `- Kartlar ${PROMISES.delivery} içinde teslim edilir; kart okunmazsa ücretsiz yenisi gönderilir; 14 gün cayma hakkı vardır, PVC kartta 30 gün para iade.`,
    `- Ücretsiz plan süresizdir: profil, link, QR kod, bilgi bırakma formu, 25 kişi. Pro (sınırsız kişi, satış aşamaları, kampanya QR takibi, AI sesli not) aylık ${formatTry(PRICING.profileMonthlyFee)}, yıllık ${formatTry(PRICING.digitalYearlyFee)}. NFC kartla ${PRICING.profileFreeYears} yıl Pro dahildir.`,
    `- ${PRICING.bulkMinQuantity} ve üzeri adette %${PRICING.bulkDiscountPercent} indirim; bu siparişlerde kartlara firma logosu işlenir, istenirse her karta kişiye özel QR kod da basılır. Ekip kartları tek panelden yönetilir.`,
    "- Telefon uyumu: güncel iPhone modelleri ve NFC özelliği olan Android telefonlar kartı uygulama olmadan okur. NFC yoksa ya da kapalıysa kart sahibi profil linkini veya QR kodunu kendi ekranından gösterir.",
    `- Sipariş ${u("/siparis")} adresinden verilir: kaplama seçilir, ödeme Shopier üzerinden güvenli kartla yapılır ve adet ödeme sayfasında seçilir. İsteyen ödeme yerine talep formu bırakır, ekip geri arar.`,
    "- Kartın ön yüzünde yalnızca Dijivizit logosu (kurumsal siparişte firma logosu) ve temassız (NFC) işareti bulunur; ad, telefon gibi kişisel bilgiler karta basılmaz.",
    "- Profilde telefon, WhatsApp, e-posta, sosyal medya, web sitesi, konum, IBAN, fatura bilgileri ve belgeler (katalog, fiyat listesi, PDF) bulunabilir.",
    "- Kart sahibine özel: görüntülenme analitiği (şehir, cihaz, kaynak), ziyaretçilerin bilgi bıraktığı form, kişi listesi ve takip hatırlatmaları, kâğıt kartvizit tarama, Apple Wallet kartı.",
    "- Gizlilik: profil adresi kişinin adını değil rastgele bir kodu içerir; kaybolan kart panelden kapatılabilir; veriler KVKK'ya göre işlenir.",
    "- Logo ve temassız işareti metal, ahşap ve PVC kartların ön yüzüne UV baskıyla uygulanır. Kişisel bilgiler kartta değil profilde durur.",
    `- İletişim: ${CONTACT.phoneDisplay} (WhatsApp), ${CONTACT.orderEmail}, ${CONTACT.addressLines.join(", ")}.`,
    "",
    "## Ana sayfalar",
    "",
    `- [Ana sayfa](${u("/")}): Dijivizit dijital ve NFC kartvizit`,
    ...LANDINGS.map((l) => `- [${l.h1}](${u(`/${l.slug}`)}): ${l.description}`),
    `- [Fiyatlar](${u("/kartvizit")}): tüm kart ve dijital kartvizit fiyatları`,
    `- [Dijital kartvizit fiyatları 2026](${u("/dijital-kartvizit-fiyatlari")}): fiyat tablosu, abonelik ve 3 yıllık maliyet`,
    ...FINISHES.map((f) => `- [${f.name}](${u(`/kartvizit/${f.slug}`)})`),
    `- [Sipariş](${u("/siparis")})`,
    `- [Hakkımızda](${u("/hakkimizda")}): şirket, üretim yeri, güvence ve sık sorulanlar`,
    `- [Google Haritalar profili](${CONTACT.mapsProfileUrl})`,
    `- [Instagram](${CONTACT.instagramUrl})`,
    `- [Teslimat ve İade Koşulları](${u("/yasal/teslimat-ve-iade")})`,
    "",
    "## Ücretsiz araçlar",
    "",
    ...TOOLS.map((t) => `- [${t.term}](${u(`/${t.slug}`)})`),
    "",
    "## Meslek ve şehre göre dijital kartvizit",
    "",
    ...LISTED_SEGMENTS.map((s) => `- [${s.h1}](${u(`/${s.slug}`)})`),
    "",
    "## Rehber",
    "",
    ...GUIDES.map((g) => `- [${g.title}](${u(`/rehber/${g.slug}`)}): ${g.description}`),
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}
