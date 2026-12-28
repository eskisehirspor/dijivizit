/**
 * Category landing pages at dijivizit.com/<slug>: one page per head term
 * ("nfc kartvizit", "dijital kartvizit", "akıllı kartvizit"), each with its own
 * angle so they do not compete with each other, with /kartvizit (prices) or
 * with the /rehber guides, which they link to.
 *
 * Every claim here must match what the product actually does (see the app and
 * docs/kilavuz); prices come from lib/orders/finishes.ts.
 */
import { FINISHES, PRICING, formatTry } from "@/lib/orders/finishes";

const PVC_PRICE = FINISHES.find((f) => f.material === "pvc")!.price;
const WOOD_PRICE = FINISHES.find((f) => f.material === "wood")!.price;
const METAL_PRICE = FINISHES.find((f) => f.material === "metal")!.price;
const PRO_MONTHLY = formatTry(PRICING.profileMonthlyFee);
const PRO_YEARLY = formatTry(PRICING.digitalYearlyFee);
/** "PVC 1.600 TL, ahşap ..., metal ..." for running text. */
const CARD_PRICES = `ahşapta ${formatTry(WOOD_PRICE)}, mat siyah PVC'de ${formatTry(PVC_PRICE)}, siyah, gümüş ve gold metalde ${formatTry(METAL_PRICE)}`;

export type LandingSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  /** A contextual link to the page that goes deeper on this section. */
  link?: { href: string; label: string };
};

export type Landing = {
  slug: string;
  /** The search term the page is built around, used as the breadcrumb label. */
  term: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  sections: LandingSection[];
  /** Rows for the comparison table: [feature, paper card, Dijivizit]. */
  compare?: [string, string, string][];
  faq: { q: string; a: string }[];
  guides: string[];
  /** The other landing pages to link to (slugs of LANDINGS or SEGMENTS). */
  siblings: string[];
  /** Parent page for nested pages (/dijital-kartvizit/<meslek|şehir>). */
  parent?: { name: string; href: string };
  /** Grouping for nested pages, used for the index list on the parent page. */
  kind?: "meslek" | "sehir";
  /** Only these products in the grid and the ItemList (material pages). */
  finishes?: string[];
  /** "free": visitors come to create a profile, so signing up is the first button. */
  intent?: "free" | "card";
  /** Real profile screens under the product grid, with this heading. */
  screens?: { heading: string; body: string };
  /** A short comparison of the options on this page. */
  choices?: { heading: string; head: string[]; rows: string[][] };
};

export const LANDINGS: Landing[] = [
  {
    slug: "nfc-kartvizit",
    term: "NFC kartvizit",
    title: "NFC Kartvizit | PVC, Metal ve Ahşap, Dokundur Paylaş | Dijivizit",
    description:
      "NFC kartvizit: telefona dokundur, profilin açılsın, rehbere tek dokunuşla kaydedilsin. Metal, ahşap ve PVC; link ve QR kod da sizde. Kargo ücretsiz.",
    h1: "NFC kartvizit",
    lead: "İçinde NFC çipi olan, telefona dokundurunca dijital profilinizi açan kartvizit. Metal, ahşap ya da mat siyah PVC; profil linki ve QR kod da sizde, karşı tarafta uygulama gerekmez.",
    sections: [
      {
        heading: "NFC kartvizit nasıl çalışır?",
        paragraphs: [
          "NFC (yakın alan iletişimi), temassız ödemede kullanılan teknolojinin aynısıdır. Kartın içine yerleştirilen küçük çip, telefon yaklaştırıldığında kartınıza özel bağlantıyı telefona iletir. Telefon bu bağlantıyı tarayıcıda açar ve karşınızdaki kişi profilinizi görür.",
          "Çipin pili yoktur, şarj edilmez; enerjisini telefonun NFC alanından alır. Bu yüzden kart yıllarca aynı şekilde çalışır.",
        ],
        list: [
          "Karşınızdakinin telefonunun kilidi açık olsun.",
          "Kartı iPhone'da ön kameranın olduğu üst kısma, Android'de telefonun arkasında kameranın yakınına tutup 2 saniye bekleyin.",
          "Ekranda çıkan bildirime dokunun; profiliniz açılır.",
          "“Rehberime Kaydet” ile tüm bilgileriniz tek seferde telefon rehberine eklenir.",
        ],
      },
      {
        heading: "Hangi telefonlarda çalışır?",
        paragraphs: [
          "iPhone XS, XR ve sonraki tüm modeller NFC kartvizitleri ek bir ayar gerekmeden okur. Android telefonların büyük çoğunluğunda NFC vardır; ayarlarda açık olması yeterlidir.",
          "NFC'si olmayan ya da kapalı olan telefonlar için profilinizin QR kodu ve linki de sizde. QR kodu kendi telefonunuzun ekranından okutursunuz, aynı profil açılır. Yani profiliniz her telefonda açılır.",
        ],
      },
      {
        heading: "Malzemeler: metal, ahşap ve PVC",
        paragraphs: [
          "Logo ve temassız işareti kartların ön yüzüne UV baskıyla uygulanır. Altı kaplama var: koyu ahşap, açık ahşap, mat siyah PVC, siyah metal, gümüş ve gold. En uygun fiyatlısı ahşap, en ince ve hafifi PVC, en ağır ve gösterişlisi metaldir.",
          "İletişim bilgileriniz dijital profilinizde durur; numaranız ya da unvanınız değiştiğinde kartı yeniden bastırmanız gerekmez, profili güncellemeniz yeter.",
        ],
      },
      {
        heading: "Kâğıt kartvizitten farkı",
        paragraphs: [
          "Kâğıt kartvizit verildikten sonra çoğu zaman bir çekmeceye girer ve bilgileri elle yazılmayı bekler. NFC kartvizitte bilgileriniz karşınızdakinin telefonuna bir dokunuşla geçer; tek kart yıllarca yeter.",
        ],
      },
    ],
    compare: [
      ["Bilgileri paylaşmak", "Elden verilir, elle yazılır", "Dokundur, rehbere kaydet"],
      ["Numara ya da unvan değişince", "Yeniden baskı", "Profili güncellemek yeter"],
      ["Sosyal medya, web, IBAN, katalog", "Sığmaz", "Tek profilde"],
      ["Kaç kez açıldığını görmek", "Mümkün değil", "Analitik panelinde"],
      ["Ömrü", "Bir dağıtımlık", "Yıllarca aynı kart"],
    ],
    faq: [
      {
        q: "Temassız kartvizit ve çipli kartvizit NFC kartvizitle aynı mı?",
        a: "Evet. Temassız, çipli ve akıllı kartvizit, içinde NFC çipi olan ve telefona dokundurunca profil açan kartın farklı adlarıdır.",
      },
      {
        q: "NFC karta bilgi nasıl yüklenir?",
        a: "Dijivizit kartlarına bir şey yüklemeniz gerekmez: kart, profilinizin bağlantısıyla hazır gelir. Bilgilerinizi panelden değiştirirsiniz; kart aynı kalır, yeni bilgileri gösterir. Boş bir NFC kartı kendiniz programlamak isterseniz NFC Tools gibi bir uygulamayla karta link yazarsınız.",
      },
      {
        q: "NFC kartvizit için karşı tarafın uygulama indirmesi gerekir mi?",
        a: "Hayır. Profil telefonun tarayıcısında açılır; iPhone ve Android'de ek bir uygulama gerekmez.",
      },
      {
        q: "Telefonda NFC yoksa ne olur?",
        a: "Profilinizin QR kodunu kendi telefonunuzdan okutabilir ya da linki paylaşabilirsiniz. İki yolla da aynı profil açılır.",
      },
      {
        q: "Kartı kaybedersem ne olur?",
        a: "Panelde Kartlarım sayfasından o kartı kapatırsınız; kart artık açılmaz, diğer kartlarınız çalışmaya devam eder.",
      },
      {
        q: "Telefonda NFC nasıl açılır?",
        a: "iPhone'da NFC her zaman açıktır. Android'de Ayarlar > Bağlantılar (Samsung) ya da Bağlantı ve paylaşım (Xiaomi) içinden NFC'yi açarsınız; hızlı ayarlar panelinde de NFC düğmesi bulunur.",
      },
      {
        q: "NFC kartvizit nereden alınır?",
        a: "Kartı ve dijital profili birlikte sunan markalardan alabilirsiniz. Dijivizit'te kartı bu siteden seçersiniz, ödeme Shopier'in güvenli sayfasında kartla alınır. KDV, kargo ve 1 yıl Pro fiyata dahildir; kart 3–5 iş gününde gelir.",
      },
      {
        q: "NFC kartvizitin aylık ücreti var mı?",
        a: `Kart tek seferlik ödenir ve 1 yıl Pro dahildir. Süre dolunca kartınız ve profiliniz ücretsiz planda çalışmaya devam eder; Pro'yu sürdürmek isterseniz aylık ${PRO_MONTHLY} karşılığıdır, otomatik çekim yapılmaz.`,
      },
      {
        q: "NFC kartvizitin üzerinde adım yazar mı?",
        a: "Standart kartlarda Dijivizit logosu ve temassız işareti bulunur; adınız, unvanınız ve iletişim bilgileriniz profilinizde görünür. Bu sayede unvanınız değişince kart eskimez. 10 ve üzeri kurumsal siparişte firma logonuz basılır.",
      },
      {
        q: "NFC kartvizit fiyatları ne kadar?",
        a: `Mat siyah PVC NFC kartvizit ${formatTry(PVC_PRICE)}, koyu ve açık ahşap ${formatTry(WOOD_PRICE)}, siyah, gümüş ve gold metal NFC kartvizit ${formatTry(METAL_PRICE)}'dir. Fiyatlara KDV, kargo ve 1 yıl Dijivizit Pro dahildir. ${PRICING.bulkMinQuantity} ve üzeri adette %${PRICING.bulkDiscountPercent} indirim uygulanır.`,
      },
    ],
    guides: [
      "nfc-kartvizit-hangi-telefonlarda-calisir",
      "telefonda-nfc-nasil-acilir",
      "metal-kartvizit",
      "ahsap-kartvizit",
      "nfc-kartvizit-mi-kagit-kartvizit-mi",
      "kartvizit-nasil-verilir",
      "nfc-etiket-nedir",
    ],
    siblings: ["dijital-kartvizit", "akilli-kartvizit"],
  },
  {
    slug: "dijital-kartvizit",
    term: "Dijital kartvizit",
    title: "Dijital Kartvizit: Ücretsiz Oluştur, NFC Kart ve QR (2026) | Dijivizit",
    description:
      "Dijital kartvizit nedir, nasıl oluşturulur, fiyatı ne kadar? Telefon, WhatsApp, sosyal medya ve IBAN tek sayfada; NFC kart, QR ya da linkle paylaşın; ücretsiz başlayın.",
    h1: "Dijital kartvizit",
    lead: "Bütün iletişim bilgileriniz, sosyal hesaplarınız, IBAN'ınız ve belgeleriniz tek bir sayfada. Bağlantıyla, QR kodla ya da NFC kartla paylaşılır; bilgileriniz değiştiğinde siz güncellersiniz, herkes yenisini görür.",
    intent: "free",
    screens: {
      heading: "Dijital kartvizit örneği",
      body: "Karşınızdakinin telefonunda açılan sayfa budur. Uygulama indirmez; sizi tek dokunuşla arar, yazar ya da rehberine kaydeder.",
    },
    sections: [
      {
        heading: "Dijital kartvizit nedir?",
        paragraphs: [
          "Dijital kartvizit, kâğıt kartvizitin telefonda açılan hâlidir: adınız, unvanınız, telefonunuz, WhatsApp'ınız, e-postanız, adresiniz ve sosyal hesaplarınız tek bir web sayfasında durur. Bu sayfa bir bağlantıyla, QR kodla ya da NFC kartla paylaşılır; karşı tarafın uygulama indirmesi gerekmez.",
          "Kâğıttan farkı, bilgilerin her zaman güncel kalmasıdır. Numaranız ya da unvanınız değişince panelden düzeltirsiniz; daha önce kartınızı alan herkes yeni bilgiyi görür. Sanal kartvizit, mobil kartvizit, elektronik kartvizit, cep kartviziti ve e-kartvizit aynı şeyin farklı adlarıdır; NFC çipli bir kartla paylaşılınca buna akıllı, temassız ya da çipli kartvizit de denir.",
        ],
      },
      {
        heading: "Dijital kartvizitte neler olur?",
        paragraphs: [
          "Dijivizit profiliniz, karşınızdakinin telefonunda açılan sade bir sayfadır. Üstte fotoğrafınız, adınız, unvanınız ve şirketiniz; altında dokunulabilir iletişim satırları yer alır.",
        ],
        list: [
          "Telefon, WhatsApp, e-posta, web sitesi, LinkedIn, Instagram ve X",
          "Adres; dokununca harita açılır",
          "IBAN ve fatura bilgileri, tek dokunuşla kopyalanır",
          "Katalog, fiyat listesi, özgeçmiş gibi PDF belgeler",
          "Uzmanlık alanlarınız ve kısa bir tanıtım yazısı",
        ],
      },
      {
        heading: "Tek dokunuşla rehbere kaydedilir",
        paragraphs: [
          "Profilinizdeki “Rehberime Kaydet” düğmesi; adınızı, şirketinizi, unvanınızı, bütün telefonlarınızı ve e-postalarınızı, adresinizi ve web bağlantılarınızı tek seferde karşı tarafın rehberine ekler. Kimsenin numaranızı elle yazması gerekmez.",
        ],
      },
      {
        heading: "Size geri dönüş: kişiler, notlar, hatırlatmalar",
        paragraphs: [
          "Dijital kartvizit yalnızca bilgi vermez, bilgi de toplar. Profilinizi açan kişi “Bilgilerimi bırak” ile adını ve numarasını size iletebilir; bu kişiler panelinizdeki Kişiler listesine düşer.",
          "Her kişiye not ekleyebilir, “1 hafta sonra ara” gibi takip hatırlatmaları kurabilirsiniz; o gün sabah e-postanıza hatırlatma gelir. Aldığınız kâğıt kartvizitlerin fotoğrafını çektiğinizde bilgiler otomatik okunur.",
        ],
      },
      {
        heading: "Kim, ne zaman, nereden açtı?",
        paragraphs: [
          "Analitik panelinde kartınızın kaç kez açıldığını, hangi şehirlerden ve hangi telefonlarla açıldığını, ziyaretçilerin neye dokunduğunu ve kaçının sizi rehberine kaydettiğini görürsünüz.",
        ],
      },
      {
        heading: "Dijital kartvizit nasıl oluşturulur?",
        paragraphs: [
          "Dijivizit'te dijital kartvizit oluşturmak birkaç dakika sürer ve teknik bilgi gerektirmez:",
        ],
        list: [
          "1. Hesabınızı açın ve adınızı, unvanınızı, şirketinizi yazın",
          "2. Fotoğrafınızı ya da logonuzu yükleyin",
          "3. Telefon, WhatsApp, e-posta, web sitesi ve sosyal hesaplarınızı ekleyin",
          "4. Profilinizi yayınlayın; bağlantınız ve QR kodunuz hemen hazırdır",
          "5. İsterseniz NFC kart sipariş edin; kart 3–5 iş günü içinde teslim edilir ve profilinize bağlı gelir",
        ],
        link: { href: "/dijital-kartvizit-olustur", label: "Kendi bilgilerinizle canlı önizleyin" },
      },
      {
        heading: "NFC kart mı, QR kod mu, uygulama mı?",
        paragraphs: [
          "NFC kart yüz yüze tanışmada en hızlı yoldur: kartı telefona dokundurursunuz, profil açılır. QR kod her telefonda kamerayla okunur; broşür, sunum ve fuar standı için idealdir. Bağlantı ise WhatsApp, e-posta imzası ve sosyal medya biyografisinde işe yarar.",
          "Uygulama tabanlı dijital kartvizitlerde karşı tarafın da çoğu zaman aynı uygulamayı indirmesi gerekir. Dijivizit'te üç yol da aynı profili açar ve karşı tarafın hiçbir şey indirmesi gerekmez.",
        ],
      },
      {
        heading: "Dijital kartvizit fiyatları",
        paragraphs: [
          `Kartsız dijital kartvizit ücretsizdir: profil, link, QR kod, bilgi bırakma formu ve 25 kişiye kadar kişi listesi için süre sınırı yoktur. Sınırsız kişi, satış aşamaları ve AI sesli not isteyenler için Pro aylık ${PRO_MONTHLY} karşılığıdır (yıllık ${PRO_YEARLY}).`,
          `NFC kart isterseniz fiyat ${CARD_PRICES}'dir; KDV, kargo ve 1 yıl Pro dahildir. ${PRICING.bulkMinQuantity} ve üzeri adette %${PRICING.bulkDiscountPercent} indirim uygulanır.`,
        ],
        link: { href: "/dijital-kartvizit-fiyatlari", label: "Dijital kartvizit fiyatları" },
      },
      {
        heading: "Dijital kartvizit güvenilir mi?",
        paragraphs: [
          "Profilinizde yalnızca sizin eklediğiniz bilgiler görünür; IBAN ve fatura bilgileri siz açmadıkça gizli kalır. Kartınız kaybolursa panelden tek tıkla kapatırsınız ve kart artık hiçbir şey açmaz. Ödemeler Shopier güvencesiyle alınır, okunmayan kart ücretsiz değiştirilir ve 14 gün cayma hakkınız vardır.",
        ],
      },
      {
        heading: "Nasıl paylaşılır?",
        list: [
          "Bağlantı: WhatsApp'tan, e-postayla, e-posta imzanızda ya da sosyal medya biyografinizde",
          "QR kod: broşürde, sunumda, fuar standında, ürün ambalajında",
          "NFC kart: yüz yüze tanıştığınız anda, telefona dokundurarak",
        ],
      },
      {
        heading: "Şirketler için",
        paragraphs: [
          "Ekip panelinde bütün çalışan kartlarını tek yerden yönetirsiniz. Bir çalışan ayrıldığında fiziksel kart aynı kalır; kartın kimin profilini açacağını değiştirmeniz yeter. Şirket kartlarından gelen kişileri ve görüntülenmeleri de buradan görürsünüz.",
        ],
      },
    ],
    compare: [
      ["Bilgi değişince", "Yeniden basım gerekir", "Panelden güncellenir, kart aynı kalır"],
      ["Rehbere kayıt", "Numara elle yazılır", "Tek dokunuşla tüm bilgiler kaydedilir"],
      ["İçerik", "Ad, telefon, e-posta", "WhatsApp, konum, sosyal hesaplar, IBAN, PDF"],
      ["Paylaşım", "Yalnızca yüz yüze", "Link, QR kod ve NFC kart"],
      ["Ölçüm", "Yok", "Kaç kez, nereden açıldığı görünür"],
    ],
    faq: [
      {
        q: "Ücretsiz dijital kartvizit var mı?",
        a: "Evet. Dijivizit'te profil, link, QR kod ve bilgi bırakma formu ücretsizdir ve süre sınırı yoktur; kredi kartı istenmez. Kişi listeniz ücretsiz planda 25 kişiyle sınırlıdır.",
      },
      {
        q: "Dijital kartvizit fiyatları ne kadar?",
        a: `Kartsız dijital kartvizit ücretsizdir; Pro aylık ${PRO_MONTHLY} karşılığıdır (yıllık ${PRO_YEARLY}). NFC kart isterseniz fiyat ${CARD_PRICES}'dir; KDV, kargo ve 1 yıl Pro dahildir.`,
      },
      {
        q: "Sanal kartvizit, mobil kartvizit ve dijital kartvizit aynı şey mi?",
        a: "Evet. Hepsi telefonda açılan, bağlantı, QR kod ya da NFC kartla paylaşılan kartviziti anlatır. Dijivizit'te dijital profiliniz ücretsizdir; isterseniz NFC kart eklersiniz.",
      },
      {
        q: "Dijital kartvizit hangi telefonlarda açılır?",
        a: "Link ve QR kod her akıllı telefonda açılır. NFC kart iPhone XS ve sonrası ile NFC'si olan Android telefonlarda dokundurunca açılır; uygulama gerekmez.",
      },
      {
        q: "Bilgilerimi değiştirince yeni kart gerekir mi?",
        a: "Hayır. Panelden profilinizi güncellersiniz; aynı kart, QR ve bağlantı yeni bilgileri gösterir.",
      },
      {
        q: "Dijital kartvizit nasıl oluşturulur?",
        a: "Hesabınızı açar, adınızı, fotoğrafınızı ve iletişim bağlantılarınızı eklersiniz, sonra profili yayınlarsınız. Bütün adımlar birkaç dakika sürer.",
      },
      {
        q: "En iyi dijital kartvizit hangisi?",
        a: "Karşı tarafta uygulama istemeyen, tek dokunuşla rehbere kaydeden, NFC'nin yanında QR kodu olan, analitik sunan ve kayıp kartı kapatmaya izin veren bir hizmet seçin. Rehberde 7 kriteri tek tek anlattık.",
      },
      {
        q: "Kişisel verilerim güvende mi?",
        a: "Banka ve fatura bilgileri siz açmadıkça profilde görünmez. Ziyaretçilerin IP adresi saklanmaz; ayrıntılar KVKK aydınlatma metnindedir.",
      },
    ],
    guides: [
      "en-iyi-dijital-kartvizit-nasil-secilir",
      "qr-kod-kartvizit",
      "kurumsal-dijital-kartvizit",
      "yeni-isletme-kontrol-listesi",
      "dijital-kartvizit-uygulamasi",
      "dijital-kartvizit-apple-cuzdan",
      "kartvizit-telefona-kaydetme",
      "qr-kod-nasil-okutulur",
    ],
    siblings: ["nfc-kartvizit", "akilli-kartvizit"],
  },
  {
    slug: "akilli-kartvizit",
    term: "Akıllı kartvizit",
    title: "Akıllı Kartvizit Nedir? NFC Kart, QR ve Fiyatlar (2026) | Dijivizit",
    description:
      "Akıllı kartvizit: NFC çipli metal, ahşap ya da PVC kart, link, QR kod ve güncel dijital profil. Rehbere tek dokunuşla kayıt, analitik ve ekip yönetimi.",
    h1: "Akıllı kartvizit",
    lead: "Akıllı kartvizit üç şeyin birleşimidir: telefona dokundurulan NFC kart, her telefonda çalışan QR kod ve bilgilerinizi taşıyan dijital profil. Dijivizit üçünü birlikte verir.",
    screens: {
      heading: "Kartı dokundurunca bu açılır",
      body: "Akıllı kartvizitin akıllı kısmı profildir: güncel bilgileriniz, IBAN'ınız ve belgeleriniz tek sayfada.",
    },
    sections: [
      {
        heading: "Akıllı kartvizit ne işe yarar?",
        paragraphs: [
          "Tanıştığınız kişi, bilgilerinizi saniyeler içinde telefonuna kaydeder; siz de onun bilgilerini alırsınız. Kartınız bir kez basılır, içerik ise her zaman güncel kalır.",
        ],
        list: [
          "Dokundurunca profil açılır, uygulama gerekmez",
          "Rehbere tek dokunuşla kayıt",
          "Telefon, WhatsApp, sosyal medya, IBAN, katalog tek sayfada",
          "Karşı tarafın bilgisini bırakabildiği form",
          "Görüntülenme, şehir ve cihaz istatistikleri",
          "Kaybolan kartı tek tıkla kapatma",
        ],
      },
      {
        heading: "Üç parça: NFC, QR ve dijital profil",
        paragraphs: [],
        list: [
          "NFC çip: Kartın içindedir, telefona dokundurulunca profilinizi açar. Pili yoktur, şarj edilmez; enerjisini telefondan alır.",
          "QR kod: Profilinize aittir ve telefonunuzda durur. NFC'si olmayan ya da kapalı olan telefonlar onu ekranınızdan okutarak aynı profili açar.",
          "Dijital profil: Fotoğrafınız, iletişim bilgileriniz, sosyal medya hesaplarınız, adresiniz ve belgeleriniz bu sayfada durur. Bilgileriniz değişince yalnızca profili güncellersiniz.",
        ],
        link: { href: "/kartvizit", label: "NFC kartvizit nasıl çalışır?" },
      },
      {
        heading: "Kâğıt kartvizitten ne farkı var?",
        paragraphs: [
          "Kâğıt kartvizit verildiği anda işini bitirir; bilgilerin rehbere girmesi, karşı tarafın onları elle yazmasına bağlıdır. Akıllı kartvizitte iş, kart verildikten sonra devam eder:",
        ],
        list: [
          "Karşı taraf sizi yazım hatası olmadan, tek dokunuşla rehberine kaydeder.",
          'Ziyaretçi "Bilgilerimi bırak" ile kendi bilgisini size iletir.',
          "Kartınızın kaç kez, hangi şehirlerden ve cihazlardan açıldığını görürsünüz.",
          "Numaranız ya da unvanınız değişince yeniden baskı gerekmez.",
          "Kart kaybolursa panelden tek tıkla kapatırsınız.",
        ],
        link: {
          href: "/rehber/nfc-kartvizit-mi-kagit-kartvizit-mi",
          label: "NFC mi kâğıt mı? Karşılaştırma",
        },
      },
      {
        heading: "Uygulama gerekir mi?",
        paragraphs: [
          "Hayır. Profil telefonun tarayıcısında açılır. Güncel iPhone'lar NFC'yi kendiliğinden okur; Android telefonlarda NFC'nin açık olması yeterlidir. Kart yanınızda değilken profilinizi Apple Cüzdan'a ekleyip telefonunuzdaki QR'ı da gösterebilirsiniz.",
        ],
        link: { href: "/rehber/telefonda-nfc-nasil-acilir", label: "Telefonda NFC nasıl açılır?" },
      },
      {
        heading: "Gizlilik ve güvenlik",
        paragraphs: [
          "Dijivizit profil adresi adınızı değil rastgele bir kodu içerir; linki bilmeyen biri profilinizi tahmin edemez. IBAN ve fatura bilgileri siz açmadıkça profilde görünmez. Kartı okutmak, okutan kişinin telefonundaki bilgileri paylaşmaz; yalnızca karttaki bağlantı okunur.",
        ],
      },
      {
        heading: "Şirketler için akıllı kartvizit",
        paragraphs: [
          "Ekip panelinde tüm çalışan kartlarını tek yerden yönetirsiniz. Bir çalışan ayrıldığında fiziksel kart yeniden basılmaz; kartın kimin profilini açacağını değiştirirsiniz. 10 ve üzeri adette %20 indirim uygulanır.",
        ],
        link: { href: "/rehber/kurumsal-dijital-kartvizit", label: "Kurumsal dijital kartvizit" },
      },
      {
        heading: "Kimler kullanıyor?",
        list: [
          "Satış ve iş geliştirme ekipleri: fuarda, toplantıda, sahada",
          "Emlak danışmanları ve sigortacılar: müşteri adayını hemen rehbere kaydettirmek için",
          "Mimarlar, tasarımcılar, ajanslar: kataloğu ve projeleri kartta göstermek için",
          "Doktorlar, avukatlar, danışmanlar: randevu ve iletişim bilgilerini tek yerde toplamak için",
          "Restoran, kafe ve mağazalar: QR ile menü, konum ve sosyal medya",
          "Şirketler: bütün çalışan kartlarını tek panelden yönetmek için",
        ],
      },
      {
        heading: "Neden Dijivizit?",
        list: [
          "Ön yüzde UV baskı logo ve temassız işareti",
          "Her siparişte profil linki ve QR kod; NFC'si olmayan telefonlarda ekrandan okutulur",
          "Türkçe panel, Türkçe destek; Eskişehir'de üretim",
          "Ekip paneli ve kart devri: çalışan değişince kart yeniden basılmaz",
          "KDV dahil fiyat, ücretsiz kargo, 10 ve üzeri adette indirim",
        ],
      },
    ],
    compare: [
      ["Paylaşım", "Elden kâğıt", "NFC + QR + bağlantı"],
      ["Güncelleme", "Yeniden baskı", "Anında, panelden"],
      ["Rehbere kayıt", "Elle", "Tek dokunuş"],
      ["Geri dönüş", "Yok", "Bilgi bırakma formu, Kişiler listesi"],
      ["Ölçüm", "Yok", "Görüntülenme, şehir, cihaz"],
    ],
    faq: [
      {
        q: "Akıllı kartvizit ile NFC kartvizit aynı şey mi?",
        a: "Genellikle aynı anlamda kullanılır. Dijivizit'te akıllı kartvizit; NFC kart, profil QR kodu ve dijital profilin birlikte sunulmasıdır.",
      },
      {
        q: "Ekip için toplu sipariş verebilir miyim?",
        a: "Evet. 10 ve üzeri adette indirim uygulanır; ekip panelinden kartları çalışanlarınıza atar, çalışan değişince kartı yeni kişiye devredersiniz.",
      },
      {
        q: "Akıllı kartvizitin pili biter mi?",
        a: "Hayır. NFC çipin pili yoktur; enerjisini okuyan telefondan alır. Kart şarj gerektirmez.",
      },
      {
        q: "Kartı kaybedersem ne olur?",
        a: "Panelde Kartlarım sayfasından o kartı kapatırsınız; kart artık profilinizi açmaz, diğer kartlarınız çalışmaya devam eder.",
      },
      {
        q: "Fiziksel kart olmadan akıllı kartvizit kullanabilir miyim?",
        a: "Evet. Kartsız dijital kartvizitte profil linki ve QR kod verilir; ücretsiz planla başlanır; Pro yıllık 718,80 TL'dir. İstediğiniz zaman NFC karta geçebilirsiniz.",
      },
    ],
    guides: [
      "kurumsal-dijital-kartvizit",
      "telefonda-nfc-nasil-acilir",
      "en-iyi-dijital-kartvizit-nasil-secilir",
      "nfc-kartvizit-mi-kagit-kartvizit-mi",
    ],
    siblings: ["nfc-kartvizit", "dijital-kartvizit"],
  },
  {
    slug: "metal-kartvizit",
    term: "Metal kartvizit",
    title: "Metal Kartvizit: Siyah, Gold, Gümüş NFC Kart ve Fiyatı | Dijivizit",
    description: `Metal kartvizit ${formatTry(METAL_PRICE)}: mat siyah, fırçalanmış gümüş ve gold NFC kart. Dokundur, profilin açılsın. KDV dahil, kargo ücretsiz, 3–5 iş gününde teslim.`,
    h1: "Metal kartvizit",
    lead: "Ağırlığı ve soğuk dokusuyla elden ele geçtiği anda fark edilen kart. İçinde NFC çip; bilgileriniz kartta değil, her zaman güncel dijital profilinizde.",
    finishes: ["black", "silver", "gold"],
    choices: {
      heading: "Hangi metal kart size uygun?",
      head: ["Kart", "Görünüş", "Baskı", "Yakıştığı yer"],
      rows: [
        ["Siyah metal", "Mat, tek renk", "Açık renk UV", "Kurumsal ve sade bir ilk izlenim"],
        ["Gümüş metal", "İnce yatay fırça izi", "Koyu UV", "Mühendislik, danışmanlık, teknoloji"],
        ["Gold metal", "Sarı pirinç tonu", "Koyu UV", "Emlak, kuyum, davet ve etkinlik"],
      ],
    },
    screens: {
      heading: "Metal kartı dokundurunca bu açılır",
      body: "Kart etkiler, profil iş görür: numaranız tek dokunuşla karşınızdakinin rehberine kaydolur.",
    },
    sections: [
      {
        heading: "Üç metal kaplama",
        list: [
          "Mat siyah metal: açık renk UV baskı, en sade ve kurumsal seçenek",
          "Fırçalanmış gümüş: ince yatay fırça izleri, koyu UV baskı",
          "Fırçalanmış gold: sarı pirinç tonunda, belirgin fırça dokusu",
        ],
        paragraphs: [
          "Üçünde de Dijivizit logosu ve temassız işareti yüzeye UV baskıyla uygulanır. 10 ve üzeri adetteki kurumsal siparişlerde logo yerine firma logonuz işlenir.",
        ],
      },
      {
        heading: "Metal kartta NFC çalışır mı?",
        paragraphs: [
          "Metal, NFC sinyalini zayıflatır; bu yüzden metal NFC kartlarda çip, sinyalin geçeceği şekilde yerleştirilir. Dijivizit metal kartları iPhone XS ve sonrası ile NFC'si açık Android telefonlarda okunur. NFC'si olmayan telefonlar için profilinizin QR kodunu kendi ekranınızdan okutursunuz; aynı profil açılır.",
          "Kart okunmazsa ücretsiz yenisiyle değiştiriyoruz.",
        ],
      },
      {
        heading: "Kimler metal kartı seçiyor?",
        list: [
          "Yöneticiler, kurucular ve satış ekipleri: ilk toplantıda iz bırakmak için",
          "Avukatlar, mali müşavirler, danışmanlar: sade ve ağırbaşlı bir kart için",
          "Mimarlar ve tasarımcılar: malzemenin kendisi bir tasarım cümlesi olduğu için",
        ],
      },
      {
        heading: "Fiyat ve teslimat",
        paragraphs: [
          `Siyah, gümüş ve gold metal kartvizitin tanesi ${formatTry(METAL_PRICE)}'dir; KDV ve kargo dahildir. ${PRICING.bulkMinQuantity} ve üzeri adette %${PRICING.bulkDiscountPercent} indirimle tanesi ${formatTry(METAL_PRICE * (1 - PRICING.bulkDiscountPercent / 100))} olur. Kart 3–5 iş günü içinde teslim edilir.`,
          "1 yıl Pro dahildir; sonra profil ücretsiz planda çalışmaya devam eder. 14 gün cayma hakkınız vardır.",
        ],
      },
    ],
    compare: [
      ["Dayanıklılık", "Kâğıt yıpranır", "Metal, yıllarca aynı"],
      ["Yazı", "Kâğıda baskı", "Kart yüzeyine UV baskı"],
      ["Bilgi değişince", "Yeniden baskı", "Profili güncellemek yeter"],
      ["Paylaşım", "Elden", "Dokundur ya da QR okut"],
    ],
    faq: [
      {
        q: "Metal kartvizit ağır mı?",
        a: "Kâğıt ve PVC karttan belirgin şekilde ağırdır, cüzdanda bir banka kartı gibi taşınır. Ağırlığı, kartın elde fark edilmesini sağlar.",
      },
      {
        q: "Metal kartvizit çizilir mi?",
        a: "Günlük kullanımda yüzeyde ince izler oluşabilir; fırçalanmış kaplamalar bu izleri daha az gösterir. Anahtar gibi sert nesnelerle aynı cebe koymamanız baskıyı korur.",
      },
      {
        q: "Metal kartın üzerine adım yazılıyor mu?",
        a: "Standart kartlarda Dijivizit logosu ve temassız işareti bulunur; adınız, unvanınız ve iletişim bilgileriniz profilde durur. 10 ve üzeri kurumsal siparişte firma logonuz işlenir.",
      },
      {
        q: "Metal kartvizit fiyatı ne kadar?",
        a: `Metal NFC kartvizit ${formatTry(METAL_PRICE)}'dir; siyah, gümüş ve gold aynı fiyattır. KDV, kargo ve 1 yıl Pro dahildir. ${PRICING.bulkMinQuantity} ve üzeri adette %${PRICING.bulkDiscountPercent} indirim uygulanır.`,
      },
    ],
    guides: [
      "metal-kartvizit",
      "nfc-kartvizit-hangi-telefonlarda-calisir",
      "en-iyi-dijital-kartvizit-nasil-secilir",
    ],
    siblings: ["ahsap-kartvizit", "pvc-kartvizit", "nfc-kartvizit"],
  },
  {
    slug: "ahsap-kartvizit",
    term: "Ahşap kartvizit",
    title: "Ahşap Kartvizit: Koyu ve Açık Ahşap NFC Kart, Fiyatı | Dijivizit",
    description: `Ahşap kartvizit ${formatTry(WOOD_PRICE)}: gerçek koyu ve açık ahşap NFC kart, her birinin damarı farklı. Dokundur, profilin açılsın. KDV dahil, kargo ücretsiz.`,
    h1: "Ahşap kartvizit",
    lead: "Gerçek ahşaptan, her biri kendi damar dokusuyla. Sıcak ve doğal bir ilk izlenim; içinde NFC çip, yanında profil linki ve QR kodunuz.",
    finishes: ["wood", "wood-light"],
    choices: {
      heading: "Koyu mu, açık mı?",
      head: ["Kart", "Ton", "İzlenim", "Yakıştığı yer"],
      rows: [
        ["Koyu ahşap", "Ceviz", "Resmî, kontrastlı", "Mimarlık, danışmanlık, butik otel"],
        ["Açık ahşap", "Meşe", "Aydınlık, sade", "Kafe, atölye, terapi ve eğitim"],
      ],
    },
    screens: {
      heading: "Ahşap kartı dokundurunca bu açılır",
      body: "Doğal bir kart, güncel bir profil: numaranız değişse de kartınız aynı kalır.",
    },
    sections: [
      {
        heading: "İki ahşap tonu",
        list: [
          "Koyu ahşap: ceviz tonunda, UV baskı logo",
          "Açık ahşap: meşe tonunda, daha aydınlık ve sade",
        ],
        paragraphs: [
          "Logo ve temassız işareti UV baskıyla uygulanır. Ahşap doğal bir malzeme olduğu için iki kart birbirinin aynısı olmaz.",
        ],
      },
      {
        heading: "Ahşap kartvizit dayanıklı mı?",
        paragraphs: [
          "Cüzdanda taşınmaya uygundur. Uzun süre suda bırakmamak ve doğrudan ısıya maruz bırakmamak yeterli. NFC çip ahşap kartta da sorunsuz çalışır; kart okunmazsa ücretsiz değiştiriyoruz.",
        ],
      },
      {
        heading: "Kimler ahşap kartı seçiyor?",
        list: [
          "Kafe, restoran ve butik işletmeler",
          "Mimarlar, iç mimarlar ve doğal malzemeyle çalışanlar",
          "Danışmanlar, terapistler, eğitmenler: sıcak bir izlenim için",
          "Sürdürülebilirliği önemseyen markalar",
        ],
      },
      {
        heading: "Fiyat ve teslimat",
        paragraphs: [
          `Koyu ve açık ahşap kartvizitin tanesi ${formatTry(WOOD_PRICE)}'dir; Dijivizit'in en uygun fiyatlı NFC kartıdır. KDV ve kargo dahildir, kart 3–5 iş gününde teslim edilir. 1 yıl Pro dahildir; sonra profil ücretsiz planda çalışmaya devam eder.`,
        ],
      },
    ],
    faq: [
      {
        q: "Ahşap kartvizitte NFC çalışır mı?",
        a: "Evet. Ahşap NFC sinyalini engellemez; kart güncel iPhone'larda ve NFC'si açık Android telefonlarda okunur. NFC'si olmayan telefonlarda profil QR kodunuzu ekrandan okutursunuz.",
      },
      {
        q: "Ahşap kart ıslanırsa ne olur?",
        a: "Kısa süreli temas sorun olmaz; uzun süre suda bırakmayın. Kart okunmaz hale gelirse bize yazın.",
      },
      {
        q: "Ahşap kartvizit fiyatı ne kadar?",
        a: `Koyu ve açık ahşap NFC kartvizit ${formatTry(WOOD_PRICE)}'dir; KDV, kargo ve 1 yıl Pro dahildir. ${PRICING.bulkMinQuantity} ve üzeri adette %${PRICING.bulkDiscountPercent} indirim uygulanır.`,
      },
      {
        q: "Koyu mu açık ahşap mı?",
        a: "Koyu ahşap daha resmî ve kontrastlı, açık ahşap daha aydınlık ve sade görünür. İkisinin fiyatı aynıdır.",
      },
    ],
    guides: [
      "ahsap-kartvizit",
      "nfc-kartvizit-mi-kagit-kartvizit-mi",
      "en-iyi-dijital-kartvizit-nasil-secilir",
    ],
    siblings: ["metal-kartvizit", "pvc-kartvizit", "nfc-kartvizit"],
  },
  {
    slug: "pvc-kartvizit",
    term: "PVC kartvizit",
    title: "PVC NFC Kartvizit | Siyah Mat PVC Akıllı Kartvizit | Dijivizit",
    description:
      "PVC NFC kartvizit: mat siyah, kadife dokulu, hafif ve ince akıllı kart. Dokundur, profilin açılsın; link ve QR kod da sizde. KDV dahil, kargo ücretsiz.",
    h1: "PVC NFC kartvizit",
    lead: "Banka kartı inceliğinde, mat siyah ve kadife dokulu. En hafif Dijivizit kartı; içinde NFC çip, yanında profil linki ve QR kodunuz.",
    finishes: ["pvc-black"],
    sections: [
      {
        heading: "Siyah mat PVC",
        paragraphs: [
          "Mat siyah yüzey parmak izi göstermez, sade ve şık durur. Logo ve temassız işareti kartın mat yüzeyine işlenir. Kart banka kartı ölçüsündedir (85,6 × 54 mm), cüzdanın kart bölmesine girer.",
        ],
      },
      {
        heading: "PVC mi metal mi?",
        list: [
          "PVC: hafif, ince, metalden daha uygun fiyatlı; günlük kullanım ve ekipler için",
          "Metal: ağır ve gösterişli; ilk izlenimin öne çıktığı yerler için",
          "İkisinde de NFC ve dijital profil aynı şekilde çalışır",
        ],
      },
      {
        heading: "Ekipler için",
        paragraphs: [
          "PVC kart ince ve hafif olduğu için kalabalık satış ve saha ekiplerinde rahat taşınır; metalden daha uygun fiyatlıdır. 10 ve üzeri adette %20 indirim uygulanır, firma logonuz karta işlenir; kartları ekip panelinden yönetirsiniz.",
        ],
      },
      {
        heading: "Fiyat ve teslimat",
        paragraphs: [
          "Fiyat KDV dahil, kargo ücretsiz, kart 3–5 iş gününde teslim edilir. Kartla birlikte 1 yıl Pro dahildir; kart okunmazsa ücretsiz değişim. PVC kartta 30 gün para iade vardır: memnun kalmazsanız kartı geri gönderirsiniz (firma logolu kartlar hariç).",
        ],
      },
    ],
    faq: [
      {
        q: "PVC NFC kartvizit dayanıklı mı?",
        a: "Banka kartı ile aynı malzeme ailesindendir; cüzdanda yıllarca taşınabilir. Çok yüksek ısıda bırakmayın.",
      },
      {
        q: "NFC'si olmayan telefonlar PVC kartı okuyabilir mi?",
        a: "Kartın üzerinde QR kod yoktur; NFC'si olmayan telefonlar için profilinizin QR kodunu kendi ekranınızdan okutur ya da linki paylaşırsınız.",
      },
      {
        q: "PVC kartı beğenmezsem iade edebilir miyim?",
        a: "Evet. Kartı teslim aldıktan sonra 30 gün içinde gerekçe göstermeden iade edebilirsiniz; kargo ücretini biz öderiz ve ödediğiniz tutar iade edilir. Firma logolu kartlar hariçtir; metal ve ahşap kartlarda süre 14 gündür.",
      },
      {
        q: "PVC kartın fiyatı ne kadar?",
        a: `Mat siyah PVC kart ${formatTry(PVC_PRICE)}'dir (KDV, kargo ve 1 yıl Pro dahil); metal kartlardan daha uygundur.`,
      },
    ],
    guides: [
      "nfc-kartvizit-hangi-telefonlarda-calisir",
      "kurumsal-dijital-kartvizit",
      "en-iyi-dijital-kartvizit-nasil-secilir",
    ],
    siblings: ["metal-kartvizit", "ahsap-kartvizit", "nfc-kartvizit"],
  },
  {
    slug: "kurumsal-kartvizit",
    term: "Kurumsal kartvizit",
    title: "Kurumsal Dijital Kartvizit | Logolu NFC Kartvizit | Dijivizit",
    description:
      "Kurumsal dijital kartvizit: firma logolu NFC kartlar, ekip paneli, kart devri ve analitik. 10 ve üzeri adette %20 indirim, KDV dahil, kargo ücretsiz.",
    h1: "Kurumsal dijital kartvizit",
    lead: "Bütün ekibin kartları tek panelde: firma logolu NFC kartlar, ortak tasarım, çalışan değişince kartı devretme ve ekip analitiği.",
    sections: [
      {
        heading: "Kurumsal siparişte neler var?",
        list: [
          "10 ve üzeri adette %20 indirim",
          "Firma logonuz karta UV baskıyla basılır",
          "Ekip paneli: kartları çalışanlara atayın, profilleri tek yerden yönetin",
          "Kart devri: çalışan ayrılınca kart yeniden basılmaz, yeni kişiye geçer",
          "Ekip analitiği ve ziyaretçilerin bıraktığı kişiler",
          "Kaybolan kartı tek tıkla kapatma",
        ],
      },
      {
        heading: "Nasıl ilerliyoruz?",
        list: [
          "Sipariş formundan adet ve kaplama tercihinizi bırakın",
          "Logonuzla kart görselini hazırlayıp onayınıza sunuyoruz",
          "Onaydan sonra kartlar üretilip ücretsiz kargoyla gönderilir",
          "Ekip panelinden çalışanlarınızı davet edersiniz",
        ],
      },
      {
        heading: "Hangi kart?",
        paragraphs: [
          "Kalabalık saha ve satış ekiplerinde mat siyah PVC, yönetim ve temsil kartlarında metal, sıcak bir marka dili için ahşap tercih ediliyor. Aynı ekipte farklı kaplamalar da kullanılabilir.",
        ],
      },
      {
        heading: "KVKK ve güvenlik",
        paragraphs: [
          "Profil adresleri çalışanların adını değil rastgele bir kodu içerir. Ziyaretçi verileri KVKK'ya göre işlenir; kart sahibi yalnızca kendi kişilerini görür.",
        ],
      },
    ],
    faq: [
      {
        q: "En az kaç adet kurumsal sipariş verebilirim?",
        a: "Her adette sipariş verebilirsiniz; 10 ve üzeri adette %20 indirim ve firma logosu uygulanır.",
      },
      {
        q: "Çalışan işten ayrılırsa kart ne olur?",
        a: "Ekip panelinden kartı yeni çalışana devredersiniz; kart yeniden basılmaz.",
      },
      {
        q: "Ekipte farklı kaplamalar kullanabilir miyim?",
        a: "Evet. Aynı siparişte PVC, metal ve ahşap kartları birlikte isteyebilirsiniz; hepsi aynı ekip panelinden yönetilir.",
      },
    ],
    guides: ["kurumsal-dijital-kartvizit", "en-iyi-dijital-kartvizit-nasil-secilir"],
    siblings: ["metal-kartvizit", "pvc-kartvizit", "dijital-kartvizit"],
  },
];

export function getLanding(slug: string): Landing {
  const l = LANDINGS.find((x) => x.slug === slug);
  if (!l) throw new Error(`unknown landing ${slug}`);
  return l;
}
