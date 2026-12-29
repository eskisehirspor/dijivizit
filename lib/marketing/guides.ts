/**
 * Long-form guide pages served at dijivizit.com/rehber/<slug>.
 *
 * Each guide targets one search intent ("nfc kartvizit nedir", "metal kartvizit",
 * ...) so the landing page does not have to rank for everything at once.
 */
import { NEW_GUIDES } from "@/lib/marketing/guides-new";
import { MERGED_GUIDES } from "./merged-guides";

export type GuideSection = {
  heading: string;
  paragraphs: string[];
  list?: string[];
  /** Optional link shown under the section; absolute URLs open as external links. */
  link?: { href: string; label: string };
};

export type Guide = {
  slug: string;
  title: string;
  description: string;
  /** Short label for cards and breadcrumbs. */
  label: string;
  image: string;
  imageAlt: string;
  published: string;
  /** Last meaningful content change (YYYY-MM-DD); defaults to published. */
  updated?: string;
  sections: GuideSection[];
  faq?: { q: string; a: string }[];
};

const BASE_GUIDES: Guide[] = [
  {
    slug: "nfc-kartvizit-nedir",
    label: "NFC kartvizit nedir?",
    title: "NFC Kartvizit Nedir, Nasıl Çalışır?",
    description:
      "NFC kartvizit nedir, nasıl çalışır, hangi bilgileri paylaşır? Telefona dokundurunca profil açan akıllı kartvizitin kısa ve net rehberi.",
    image: "/rehber/nfc-kartvizit-nedir.jpg",
    imageAlt: "Siyah metal NFC kartvizit telefonun arkasına dokunuyor, ekranda dijital profil açık",
    published: "2026-10-25",
    updated: "2026-12-29",
    sections: [
      {
        heading: "Kısaca NFC kartvizit",
        paragraphs: [
          "NFC kartvizit, içinde küçük bir NFC çip bulunan akıllı bir kartvizittir. Kartı karşınızdaki kişinin telefonuna yaklaştırdığınızda telefonun ekranında dijital profiliniz açılır: adınız, unvanınız, telefonunuz, e-postanız, sosyal medya hesaplarınız ve web siteniz tek sayfada görünür.",
          "Kâğıt kartvizitin aksine bilgileriniz kartın üzerine basılı değildir; internette duran profilinize bağlıdır. Numaranız ya da unvanınız değiştiğinde kartı yeniden bastırmazsınız, profilinizi güncellersiniz.",
        ],
        link: { href: "/dijital-kartvizit", label: "Dijital kartvizit" },
      },
      {
        heading: "Nasıl çalışır?",
        paragraphs: [
          "NFC (Near Field Communication), birkaç santimetre mesafede çalışan temassız bir iletişim teknolojisidir. Banka kartıyla temassız ödeme yaparken kullandığınız teknolojinin aynısıdır.",
        ],
        list: [
          "Kartı iPhone'da ön kameranın olduğu üst kısma, Android'de arkadaki kameranın yakınına tutup 2 saniye beklersiniz.",
          "Telefon karttaki bağlantıyı okur ve ekranda bir bildirim gösterir.",
          "Bildirime dokununca profiliniz tarayıcıda açılır.",
          'Karşı taraf "Rehbere Kaydet" ile bilgilerinizi tek dokunuşla telefonuna kaydeder.',
        ],
      },
      {
        heading: "Uygulama gerekir mi?",
        paragraphs: [
          "Hayır. Ne sizin ne de karşınızdaki kişinin bir uygulama indirmesi gerekir. Güncel iPhone modelleri ve NFC özelliği açık Android telefonlar kartı doğrudan okur. NFC'si olmayan ya da kapalı olan telefonlar için profilinizin QR kodunu kendi ekranınızdan okutmanız ya da linki paylaşmanız yeterlidir.",
        ],
      },
      {
        heading: "Hangi bilgileri paylaşabilirim?",
        paragraphs: [
          "Dijital profilinize istediğiniz kadar bilgi ekleyebilirsiniz. En sık kullanılanlar:",
        ],
        list: [
          "Fotoğraf, ad soyad, unvan ve şirket",
          "Telefon, WhatsApp ve e-posta",
          "LinkedIn, Instagram ve diğer sosyal medya hesapları",
          "Web sitesi, konum, IBAN ve belgeler",
        ],
      },
      {
        heading: "Neden kâğıt kartvizit yerine NFC kartvizit?",
        paragraphs: [
          "Kâğıt kartvizitler çekmecelerde kaybolur, bilgiler değiştikçe çöpe gider ve her baskı yeniden maliyet demektir. NFC kartvizit ise tek bir kartla yıllarca kullanılır, bilgileriniz her zaman günceldir ve karşınızdaki kişi sizi yazım hatası olmadan rehberine kaydeder.",
          "Dijivizit kartları mat siyah PVC, mat siyah metal, fırçalanmış gold, fırçalanmış gümüş, koyu ahşap ve açık ahşap kaplamalarla üretilir; yani hem pratik hem de akılda kalıcı bir ilk izlenim bırakır.",
        ],
      },
    ],
    faq: [
      {
        q: "NFC kartvizit iPhone'da çalışır mı?",
        a: "Evet. Güncel iPhone modelleri NFC etiketlerini arka planda okur; kartı ön kameranın olduğu üst kısma tutup 2 saniye beklemek yeterlidir. Eski modellerde profilinizin QR kodunu kendi telefonunuzdan okutabilirsiniz.",
      },
      {
        q: "Kartın pili var mı, şarj etmem gerekir mi?",
        a: "Hayır. NFC çip enerjisini okuyan telefondan alır; kartın pili yoktur ve şarj gerektirmez.",
      },
      {
        q: "Bilgilerim değişirse ne olur?",
        a: "Profilinizi güncellemeniz yeterli. Kartınız aynı kalır, okutan herkes yeni bilgilerinizi görür.",
      },
    ],
  },
  {
    slug: "metal-kartvizit",
    label: "Metal kartvizit",
    title: "Metal Kartvizit Nedir? Dayanıklılık, Bakım ve NFC",
    description:
      "Mat siyah metal, fırçalanmış gold ve gümüş NFC metal kartvizit. UV baskı logo; link, QR kod ve tek dokunuşla açılan dijital profil.",
    image: "/rehber/metal-kartvizit.jpg",
    imageAlt: "Mat siyah metal Dijivizit NFC kartvizit",
    published: "2026-10-25",
    updated: "2026-12-29",
    sections: [
      {
        heading: "Metal kartvizit neden farklı?",
        paragraphs: [
          "Metal kartvizit elinize aldığınız anda fark edilir: ağırlığı, soğuk yüzeyi ve sade baskısı kâğıdın veremeyeceği bir ciddiyet taşır. Dijivizit metal kartlarında bu his, NFC teknolojisiyle birleşir; kart hem göz alıcı bir obje hem de tek dokunuşla bilgilerinizi paylaşan akıllı bir kartvizittir.",
        ],
        link: { href: "/metal-kartvizit", label: "Metal kartvizit" },
      },
      {
        heading: "Üç metal kaplama",
        paragraphs: ["Her biri farklı bir karakter taşıyan üç metal seçenek sunuyoruz:"],
        list: [
          "Mat siyah metal: tamamen mat, ışığı yansıtmayan derin siyah yüzey ve açık renk UV baskı. Sade ve güçlü.",
          "Mat fırçalanmış gold: parlamayan, ince fırça izleriyle ışıldayan sakin bir altın tonu ve koyu baskı.",
          "Mat fırçalanmış gümüş: ışığın açısına göre değişen fırça dokusu ve koyu baskı. Teknik ve zamansız.",
        ],
      },
      {
        heading: "UV baskı ve kurumsal logo",
        paragraphs: [
          "Kartın yüzeyine Dijivizit logosu ve temassız işareti UV baskıyla uygulanır. 10 ve üzeri adetteki kurumsal siparişlerde bunun yerine firma logonuz basılır; adınız ve unvanınız kartta değil, kart okutulunca açılan profilinizde yer alır. Kartın arka yüzü boştur; NFC'si olmayan telefonlar için profil linkiniz ve QR kodunuz ayrıca verilir.",
        ],
      },
      {
        heading: "Metal kart NFC'yi engellemez mi?",
        paragraphs: [
          "Metal yüzeyler sıradan NFC etiketlerinin sinyalini zayıflatabilir. Dijivizit metal kartlarında metal yüzey için tasarlanmış NFC yapısı kullanılır; kart iPhone'da ön kameranın olduğu üst kısma, Android'de arkadaki kameranın yakınına tutulduğunda okunur. Her ihtimale karşı profilinizin QR kodu da sizdedir; ekranınızdan okutulunca aynı profil açılır.",
        ],
      },
    ],
    faq: [
      {
        q: "Metal kartvizit mi, ahşap mı, PVC mi almalıyım?",
        a: "Ağırlığıyla akılda kalmasını istiyorsanız metal, sıcak ve doğal bir görünüm için ahşap, sade ve hafif bir kart için mat siyah PVC uygundur. Üçü de aynı profili açar.",
      },
      {
        q: "Metal NFC kartvizit iPhone'da çalışır mı?",
        a: "Evet. iPhone XS, XR ve sonrası kendiliğinden okur; kartı ön kameranın olduğu üst kısma tutup 2 saniye bekleyin.",
      },
    ],
  },
  {
    slug: "ahsap-kartvizit",
    label: "Ahşap kartvizit",
    title: "Ahşap Kartvizit Nedir? Ahşap Türü, Dayanıklılık, Bakım",
    description:
      "Koyu ve açık tonlu gerçek ahşap NFC kartvizit. UV baskı logo, her kartta kendine özgü doku, tek dokunuşla paylaşılan dijital profil.",
    image: "/rehber/ahsap-kartvizit.jpg",
    imageAlt: "Koyu ahşap NFC kartvizit telefona dokunuyor",
    published: "2026-10-25",
    updated: "2026-12-29",
    sections: [
      {
        heading: "Doğal bir ilk izlenim",
        paragraphs: [
          "Ahşap kartvizit sıcak, samimi ve akılda kalıcıdır. Gerçek ahşaptan üretildiği için her kartın damar dokusu birbirinden biraz farklıdır; elinize aldığınız kart yalnızca size aittir.",
          "Dijivizit ahşap kartlarının içinde NFC çip bulunur. Çip görünmez ama kart telefona yaklaştırıldığında dijital profiliniz açılır.",
        ],
        link: { href: "/ahsap-kartvizit", label: "Ahşap kartvizit" },
      },
      {
        heading: "İki ahşap tonu",
        paragraphs: [],
        list: [
          "Koyu ahşap: ceviz tonlarında, ince damarlı, ağırbaşlı bir yüzey.",
          "Açık ahşap: yumuşak ve aydınlık bir ton; sade, davetkâr bir görünüm.",
        ],
      },
      {
        heading: "Ahşap üzerine UV baskı logo",
        paragraphs: [
          "Dijivizit logosu ve temassız işareti ahşabın yüzeyine UV baskıyla uygulanır; 10 ve üzeri adetteki kurumsal siparişlerde firma logonuz basılır. Ahşabın damarı baskının çevresinde görünür kalır.",
        ],
      },
      {
        heading: "Kimler için uygun?",
        paragraphs: [
          "Mimarlar, tasarımcılar, kafe ve restoran sahipleri, butik markalar, doğal ve sürdürülebilir ürünlerle çalışan girişimciler ahşap kartviziti sıklıkla tercih eder. Kurumsal ekipler için de metal ve ahşap kartlar aynı sistemle birlikte kullanılabilir.",
        ],
      },
      {
        heading: "Bakımı nasıl yapılır?",
        paragraphs: [],
        list: [
          "Kuru ya da hafif nemli yumuşak bezle silin; kimyasal temizleyici kullanmayın.",
          "Uzun süre suda bırakmayın; kısa süreli temasta hemen kurulayın.",
          "Kalorifer üstü ya da yazın araç ön camı gibi doğrudan ısı alan yerlerde bırakmayın.",
        ],
      },
    ],
    faq: [
      {
        q: "Ahşap kartvizit kırılır ya da ıslanırsa ne olur?",
        a: "Cüzdanda taşınmaya uygundur ama bükmemek ve suda bırakmamak gerekir. Bilgileriniz kartta değil profilde durduğu için kart zarar görse bile hiçbir bilginiz kaybolmaz; yeni kart aynı profile bağlanır.",
      },
      {
        q: "Ahşap kartvizit mi, kâğıt kartvizit mi?",
        a: "Yüzlerce kişiye dağıtacaksanız kâğıt uygundur. Kartı kendinizde tutup karşınızdakinin telefonuna dokunduracaksanız tek bir ahşap NFC kart yeterlidir; bilgileriniz değişince yeniden bastırmazsınız.",
      },
    ],
  },
  {
    slug: "dijital-kartvizit-nasil-olusturulur",
    label: "Dijital kartvizit nasıl oluşturulur?",
    title: "Dijital Kartvizit Nasıl Oluşturulur? Adım Adım Rehber",
    description:
      "Dijital kartvizit nasıl oluşturulur? Profil bilgileri, fotoğraf, sosyal medya bağlantıları ve NFC kart ile dijital kartvizitinizi adım adım hazırlayın.",
    image: "/rehber/dijital-kartvizit-nasil-olusturulur.jpg",
    imageAlt: "Telefon ekranında Dijivizit dijital kartvizit profili",
    published: "2026-10-25",
    updated: "2026-11-13",
    sections: [
      {
        heading: "Hemen dene",
        paragraphs: [
          "Ücretsiz aracımızla bilgilerini yaz, önizlemeyi gör ve rehbere kaydeden QR kodunu indir. Üyelik gerekmez.",
        ],
        link: { href: "/dijital-kartvizit-olustur", label: "Dijital kartvizit oluştur" },
      },
      {
        heading: "Dijital kartvizit nedir?",
        paragraphs: [
          "Dijital kartvizit, iletişim bilgilerinizi tek bir web sayfasında toplayan ve bağlantı, QR kod ya da NFC kart ile paylaşılan modern kartvizittir. Karşınızdaki kişi sayfayı açtığında sizi tek dokunuşla arayabilir, WhatsApp'tan yazabilir veya rehberine kaydedebilir.",
        ],
        link: { href: "/dijital-kartvizit", label: "Dijital kartvizit" },
      },
      {
        heading: "1. Kaplamanızı seçin",
        paragraphs: [
          "Dijivizit'te süreç fiziksel kartla başlar. Mat siyah PVC, mat siyah metal, fırçalanmış gold, fırçalanmış gümüş, koyu ahşap veya açık ahşap kaplamalardan birini seçip sipariş talebi oluşturursunuz. Ekibimiz sizi arayarak sipariş detaylarını netleştirir; kartın ön yüzünde yalnızca logo ve temassız işareti yer alır.",
        ],
      },
      {
        heading: "2. Profilinizi doldurun",
        paragraphs: ["Kartınıza bağlı dijital profilinize şu bilgileri ekleyin:"],
        list: [
          "Net, gülümseyen bir profil fotoğrafı",
          "Ad soyad, unvan ve şirket adı",
          "Telefon, WhatsApp ve e-posta",
          "LinkedIn, Instagram, web sitesi gibi bağlantılar",
          "Gerekirse IBAN, konum ve belgeler",
        ],
      },
      {
        heading: "3. Kartınızı paylaşmaya başlayın",
        paragraphs: [
          "Kartınızı karşınızdaki kişinin telefonuna yaklaştırın; profiliniz açılır. NFC'si olmayan telefonlarda profilinizin QR kodunu kendi ekranınızdan okutmanız yeterlidir. Bilgileriniz değiştiğinde yalnızca profilinizi güncellersiniz; kart aynı kalır.",
        ],
      },
      {
        heading: "İyi bir dijital kartvizit için ipuçları",
        paragraphs: [],
        list: [
          "Fotoğrafınız güncel ve yüzünüz net görünür olsun.",
          "Unvanınızı kısa tutun; ne iş yaptığınız tek satırda anlaşılsın.",
          "En çok kullandığınız iletişim kanalını en üste koyun.",
          "Kullanmadığınız sosyal medya hesaplarını eklemeyin.",
        ],
      },
    ],
  },
  {
    slug: "nfc-kartvizit-hangi-telefonlarda-calisir",
    label: "Hangi telefonlarda çalışır?",
    title: "NFC Kartvizit Hangi Telefonlarda Çalışır?",
    description:
      "NFC kartvizit iPhone ve Android telefonlarda nasıl okunur? NFC'yi açma, kartı doğru yere tutma ve QR kod yedeği hakkında bilmeniz gerekenler.",
    image: "/rehber/nfc-kartvizit-hangi-telefonlarda-calisir.jpg",
    imageAlt: "Gold NFC kartvizit telefona yaklaştırılıyor",
    published: "2026-10-25",
    updated: "2026-12-29",
    sections: [
      {
        heading: "Kısa cevap",
        paragraphs: [
          "NFC kartvizit, iPhone XS, XR ve sonraki iPhone'larda ayar açmadan, NFC özelliği olan Android telefonlarda ise NFC açıkken okunur. Karşı tarafın uygulama indirmesi gerekmez. Telefonda NFC yoksa aynı profil QR kod ya da linkle açılır.",
        ],
        link: { href: "/kartvizit", label: "NFC kartvizit modelleri" },
      },
      {
        heading: "Hangi iPhone'larda çalışır?",
        paragraphs: [],
        list: [
          "iPhone XS, XR ve sonrası: kendiliğinden okur, açılacak bir ayar yoktur",
          "iPhone 7, 8 ve X: Denetim Merkezi'ndeki NFC Etiketi Okuyucu'ya dokunarak okur",
          "iPhone 6s ve öncesi: NFC etiketi okumaz; QR kod kullanın",
        ],
        link: { href: "/rehber/iphone-nfc-acma", label: "iPhone'da NFC nasıl açılır?" },
      },
      {
        heading: "Hangi Android telefonlarda çalışır?",
        paragraphs: [
          "Marka fark etmez; telefonda NFC donanımı olması ve NFC'nin açık olması gerekir. Özellikle uygun fiyatlı modellerde aynı telefonun NFC'li ve NFC'siz sürümleri satılabildiği için model adına değil, telefonun kendisine bakın: Ayarlar'da arama kutusuna NFC yazın. Sonuç çıkmıyorsa telefonda büyük ihtimalle NFC yoktur.",
        ],
        link: { href: "/rehber/telefonda-nfc-nasil-acilir", label: "Telefonda NFC nasıl açılır?" },
      },
      {
        heading: "Kart telefonun neresine tutulur?",
        paragraphs: [],
        list: [
          "iPhone: ön kameranın olduğu üst kısma tutup 2 saniye bekleyin",
          "Android: arkadaki kameranın yakınına tutun; okumazsa arka yüzün ortasını deneyin",
          "İkisinde de ekran açık ve kilit açılmış olsun, ekranda çıkan bildirime dokunun",
        ],
      },
      {
        heading: "Kart okunmuyorsa",
        paragraphs: [],
        list: [
          "Kartı sürtmeden, 2 saniye sabit tutun.",
          "Kalın, metal plakalı ya da mıknatıslı kılıfı çıkarıp deneyin.",
          "Android'de NFC'nin açık olduğunu kontrol edin.",
          "iPhone'da kamera, Cüzdan ve uçak modunun kapalı olduğuna bakın.",
          "Olmazsa profilinizin QR kodunu kendi telefonunuzdan okutun ya da linki gönderin.",
        ],
        link: { href: "/rehber/nfc-kartvizit-okumuyor", label: "NFC kartvizit okumuyor mu?" },
      },
    ],
    faq: [
      {
        q: "Karşımdaki kişinin telefonunda NFC yoksa ne olur?",
        a: "Aynı profili QR kodla ya da linkle açar. Her Dijivizit kullanıcısının profiline ait bir QR kodu ve linki vardır; kendi telefonunuzun ekranından gösterebilirsiniz.",
      },
      {
        q: "NFC kartvizit için iki telefonda da uygulama gerekir mi?",
        a: "Hayır. Kart, profil linkini telefona iletir ve profil tarayıcıda açılır. Ne sizin ne de karşınızdakinin uygulama indirmesi gerekir.",
      },
      {
        q: "NFC kartvizit internet olmadan çalışır mı?",
        a: "Kart internetsiz de okunur ve link telefona gelir; ama profil bir web sayfası olduğu için açılması internet ister.",
      },
      {
        q: "Metal kartvizit de her telefonda okunur mu?",
        a: "Dijivizit metal kartlarında metal yüzey için tasarlanmış NFC yapısı vardır ve kart aynı telefonlarda okunur. Kartı aynı noktaya tutup 2 saniye beklemeniz yeterlidir.",
      },
    ],
  },
  {
    slug: "kurumsal-dijital-kartvizit",
    label: "Kurumsal dijital kartvizit",
    title: "Kurumsal Dijital Kartvizit Nasıl Seçilir? Ekipler İçin Rehber",
    description:
      "Şirketiniz için kurumsal NFC dijital kartvizit. Tüm ekibe aynı tasarım, merkezi bilgi güncelleme, ayrılan çalışanda kartı devretme kolaylığı.",
    image: "/rehber/kurumsal-dijital-kartvizit.jpg",
    imageAlt: "Kurumsal ekip için Dijivizit NFC kartvizitler",
    published: "2026-10-25",
    updated: "2026-12-29",
    sections: [
      {
        heading: "Ekipler için tek tip, her zaman güncel",
        paragraphs: [
          "Kurumsal kartvizit siparişleri genellikle aynı döngüye takılır: yeni çalışan geldiğinde baskı beklenir, unvan değiştiğinde kutularca kartvizit çöpe gider. Dijital kartvizit bu döngüyü bitirir. Her çalışanın kartı aynı kurumsal tasarımı taşır, bilgileri ise profilden güncellenir.",
        ],
        link: { href: "/kurumsal-kartvizit", label: "Kurumsal kartvizit" },
      },
      {
        heading: "Şirketlere sağladığı avantajlar",
        paragraphs: [],
        list: [
          "Tüm ekipte aynı kaplama, logo ve tipografi",
          "Unvan, numara veya adres değiştiğinde yeniden baskı yok",
          "Fuar, toplantı ve saha ziyaretlerinde hızlı ve temassız paylaşım",
          "Kâğıt tüketimini azaltan sürdürülebilir bir çözüm",
        ],
      },
      {
        heading: "Seçerken sorulacak sorular",
        paragraphs: ["Teklif aldığınız her firmaya şu soruları sorun:"],
        list: [
          "Çalışan ayrılınca kart yeniden basılmadan başkasına devredilebiliyor mu?",
          "Kaybolan kart uzaktan kapatılabiliyor mu?",
          "Kart ücretinin yanında aylık ya da yıllık profil ücreti var mı, otomatik çekiliyor mu?",
          "Fuarda tanışılan kişilerin bilgileri nerede toplanıyor?",
          "Kartın üzerine firma logosu kaç adetten itibaren basılıyor?",
          "Fiyata KDV ve kargo dahil mi?",
        ],
        link: {
          href: "/rehber/dijital-kartvizit-karsilastirma",
          label: "NFC kartvizit firmaları karşılaştırması",
        },
      },
      {
        heading: "Nasıl ilerliyoruz?",
        paragraphs: [
          "Kurumsal taleplerde önce ekibinizin büyüklüğünü ve tercih ettiğiniz kaplamayı konuşuruz. 10 ve üzeri adetteki siparişlerde firma logonuzu karta işleyecek şekilde tasarımı hazırlar, onayınızın ardından üretime geçeriz. Tek yapmanız gereken bizimle iletişime geçmek.",
        ],
      },
    ],
    faq: [
      {
        q: "Çalışan işten ayrılınca dijital kartviziti ne olur?",
        a: "Dijivizit'te kart ekip panelinden yeni çalışana devredilir; yeniden baskı gerekmez. Kaybolan kartı da panelden kapatabilirsiniz.",
      },
      {
        q: "Kaç adetten itibaren kurumsal indirim var?",
        a: "10 ve üzeri adette %20 indirim uygulanır ve kartlara Dijivizit logosu yerine firma logonuz basılır.",
      },
      {
        q: "20 kişilik bir ekip için hangi kart uygun?",
        a: "Sahada her gün kullanılacaksa PVC, müşteri toplantılarında ağırlığı hissedilsin isteniyorsa metal, doğal bir görünüm isteniyorsa ahşap seçilebilir. Hepsi aynı panelde çalışır; ekip içinde farklı kaplamalar bir arada kullanılabilir.",
      },
    ],
  },
  {
    slug: "dijital-kartvizit-nedir",
    label: "Dijital kartvizit nedir?",
    title: "Dijital Kartvizit Nedir? Avantajları ve Kullanımı",
    description:
      "Dijital kartvizit nedir, kâğıt kartvizitten farkı ne? Bağlantı, QR kod ve NFC kartla paylaşılan, her zaman güncel kalan dijital kartvizitin rehberi.",
    image: "/rehber/dijital-kartvizit-nedir.jpg",
    imageAlt: "Siyah NFC kartvizit telefona dokunduruluyor, ekranda dijital kartvizit profili açık",
    published: "2026-10-28",
    sections: [
      {
        heading: "Kısaca dijital kartvizit",
        paragraphs: [
          "Dijital kartvizit, adınızı, unvanınızı, telefonunuzu, e-postanızı ve sosyal medya hesaplarınızı tek bir web sayfasında toplayan kartvizittir. Bu sayfa bir bağlantı, bir QR kod ya da bir NFC kart ile paylaşılır.",
          "Karşınızdaki kişi sayfayı açtığında sizi tek dokunuşla arayabilir, WhatsApp'tan yazabilir ya da bilgilerinizi rehberine kaydedebilir. Bilgileriniz kartın üzerine basılı olmadığı için değiştiğinde yeniden baskı gerekmez.",
        ],
        link: { href: "/dijital-kartvizit", label: "Dijital kartvizit" },
      },
      {
        heading: "Dijital kartvizit nasıl paylaşılır?",
        paragraphs: ["Aynı profil birkaç farklı yolla açılabilir:"],
        list: [
          "NFC kart: Kartı telefona yaklaştırırsınız, profil ekranda açılır.",
          "QR kod: Karşınızdaki kişi kamerasıyla kodu okutur.",
          "Bağlantı: Profil adresinizi mesaj, e-posta imzası ya da sosyal medya biyografisi üzerinden gönderirsiniz.",
          "Apple Cüzdan: Kart yanınızda değilken telefonunuzdaki QR'ı gösterirsiniz.",
        ],
      },
      {
        heading: "Kâğıt kartvizitten farkı",
        paragraphs: [],
        list: [
          "Her zaman günceldir: numara, unvan ya da adres değiştiğinde profili güncellemeniz yeter.",
          "Bitmez: tek kartla yüzlerce kişiye paylaşırsınız, kutu kutu baskı gerekmez.",
          "Daha fazla bilgi taşır: sosyal medya, web sitesi, konum ve belgeler aynı sayfadadır.",
          "Yazım hatası olmaz: karşı taraf bilgilerinizi elle yazmak yerine tek dokunuşla kaydeder.",
        ],
      },
      {
        heading: "Uygulama gerekir mi?",
        paragraphs: [
          "Hayır. Dijital kartvizit profili tarayıcıda açılır; ne sizin ne de karşınızdaki kişinin bir uygulama indirmesi gerekir.",
        ],
      },
      {
        heading: "Fiziksel kart hâlâ gerekli mi?",
        paragraphs: [
          "Dijital profil tek başına da kullanılabilir, ama yüz yüze tanışmalarda elinize alıp uzatabileceğiniz bir kart hâlâ en doğal yoldur. Dijivizit'te profiliniz mat siyah PVC, mat siyah metal, fırçalanmış gold, fırçalanmış gümüş, koyu ahşap ve açık ahşap kaplamalı NFC kartlarla birlikte gelir; NFC'si olmayan telefonlar için profil linkiniz ve QR kodunuz da hazırdır.",
        ],
      },
    ],
    faq: [
      {
        q: "Dijital kartvizit ücretsiz mi?",
        a: "Dijital profilin ücretsiz planı süresizdir; NFC kartla 1 yıl Pro dahildir, Pro sonrasında aylık 59,90 TL'dir. Kartlar mat siyah PVC'de 1.399 TL, ahşapta 1.399 TL, metalde 2.799 TL'dir (KDV dahil, kargo ücretsiz).",
      },
      {
        q: "Dijital kartvizitimi kaç kişiyle paylaşabilirim?",
        a: "Sınır yoktur. Aynı kartı ve aynı profili istediğiniz kadar kişiyle paylaşabilirsiniz.",
      },
    ],
  },
  {
    slug: "nfc-kartvizit-mi-kagit-kartvizit-mi",
    label: "NFC mi kâğıt mı?",
    title: "NFC Kartvizit mi, Kâğıt Kartvizit mi? Karşılaştırma",
    description:
      "NFC kartvizit ile kâğıt kartvizitin farkları: maliyet, güncellik, paylaşım, ilk izlenim ve sürdürülebilirlik. Hangisinin size uygun olduğuna karar verin.",
    image: "/rehber/nfc-kartvizit-mi-kagit-kartvizit-mi.jpg",
    imageAlt: "Toplantı masasında siyah NFC kartvizit karşıdaki kişiye uzatılıyor",
    published: "2026-10-28",
    updated: "2026-12-29",
    sections: [
      {
        heading: "Kısa cevap",
        paragraphs: [
          "Bilgileriniz sık değişiyorsa, çok sayıda kişiyle tanışıyorsanız ya da akılda kalıcı bir ilk izlenim istiyorsanız NFC kartvizit daha mantıklıdır. Yılda birkaç kartvizit dağıtıyorsanız ve bilgileriniz hiç değişmiyorsa kâğıt kartvizit yeterli olabilir.",
        ],
        link: { href: "/dijital-kartvizit", label: "Dijital kartvizit" },
      },
      {
        heading: "Güncellik",
        paragraphs: [
          "Kâğıt kartvizitte numara, unvan ya da adres değiştiğinde elinizdeki tüm kartlar geçersiz olur. NFC kartvizitte bilgiler profilde durur; profili güncellediğinizde daha önce kart verdiğiniz kişiler de yeni bilgilerinizi görür.",
        ],
      },
      {
        heading: "Paylaşım ve kayıt",
        paragraphs: [
          'Kâğıt kartviziti alan kişi bilgilerinizi telefonuna elle yazmak zorundadır; çoğu kart da bu adıma hiç gelmeden bir çekmecede kaybolur. NFC kartvizitte karşı taraf profilinizi açar ve "Rehbere Kaydet" ile bilgilerinizi tek dokunuşla telefonuna kaydeder.',
        ],
      },
      {
        heading: "Maliyet",
        paragraphs: [
          "Kâğıt kartvizitin tanesi ucuzdur ama tükenir ve her değişiklikte yeniden basılır. NFC kartvizit bir kez alınır ve yıllarca kullanılır. 29 Aralık 2026'da baktığımız matbaalarda 1000 adet standart baskı 350 TL ile 1.205 TL arasındaydı (KDV hariç); Dijivizit NFC kartlar 1.399 TL ile 2.799 TL arasında, KDV ve kargo dahil. Hangisinin daha ekonomik olduğu, ne kadar sık kartvizit dağıttığınıza ve bilgilerinizin ne sıklıkla değiştiğine bağlıdır.",
        ],
      },
      {
        heading: "İlk izlenim",
        paragraphs: [
          "Metal ya da ahşap bir NFC kart, elinize alındığı anda fark edilir. Telefona dokundurulduğunda profilin açılması da çoğu zaman sohbeti başlatan bir an olur.",
        ],
      },
      {
        heading: "Özet tablo",
        paragraphs: [],
        list: [
          "Bilgi değişince: kâğıtta yeniden baskı, NFC'de profil güncellemesi.",
          "Paylaşılan bilgi: kâğıtta kartın üstüne sığan kadar, NFC'de sosyal medya, web sitesi, konum ve belgeler dahil.",
          "Kayıt: kâğıtta elle yazma, NFC'de tek dokunuşla rehbere kaydetme.",
          "Ömür: kâğıtta tükenir, NFC'de tek kart yıllarca kullanılır.",
        ],
      },
    ],
    faq: [
      {
        q: "NFC kartım varken kâğıt kartvizit bastırmaya devam etmeli miyim?",
        a: "Fuarda standa bırakmak ya da kargoya koymak için az miktarda kâğıt kartvizit işe yarar. Yüz yüze tanışmalarda NFC kart yeterlidir. Kâğıt kartvizitin arkasına profilinizin QR kodunu eklerseniz ikisi de aynı güncel bilgiye götürür.",
      },
      {
        q: "NFC kartı karşımdakine veriyor muyum?",
        a: "Hayır. Kart sizde kalır; karşınızdakinin telefonuna dokundurursunuz, profiliniz onun ekranında açılır. Bu yüzden kişi başına tek kart yeterlidir.",
      },
      {
        q: "NFC kartvizit her telefonda açılır mı?",
        a: "Güncel iPhone'lar ve NFC'si açık Android telefonlar kartı doğrudan okur. NFC'si olmayan telefonlar için profilinizin QR kodunu kendi ekranınızdan okutabilir ya da linki paylaşabilirsiniz.",
      },
    ],
  },
  {
    slug: "qr-kod-kartvizit",
    label: "QR kod kartvizit",
    title: "QR Kod Kartvizit: Nasıl Çalışır, NFC'den Farkı Ne?",
    description:
      "QR kod kartvizit nedir, nasıl kullanılır? QR ve NFC kartvizit arasındaki farklar ve iki yöntemi birlikte kullanmanın avantajları.",
    image: "/rehber/qr-kod-kartvizit.jpg",
    imageAlt: "Deri kartlıktan çıkarılan siyah Dijivizit NFC kartvizit",
    published: "2026-10-28",
    updated: "2026-12-29",
    sections: [
      {
        heading: "Hemen dene",
        paragraphs: [
          "Ücretsiz aracımızla bilgilerini yaz, önizlemeyi gör ve rehbere kaydeden QR kodunu indir. Üyelik gerekmez.",
        ],
        link: { href: "/qr-kartvizit-olustur", label: "Ücretsiz QR kartvizit oluştur" },
      },
      {
        heading: "QR kod kartvizit nedir?",
        paragraphs: [
          "QR kod kartvizit, üzerinde dijital profilinize bağlanan bir QR kod bulunan kartvizittir. Karşınızdaki kişi telefonunun kamerasını koda tuttuğunda profiliniz açılır ve bilgilerinizi kaydedebilir.",
        ],
      },
      {
        heading: "QR ile NFC arasındaki fark",
        paragraphs: [],
        list: [
          "NFC: Kartı telefona yaklaştırmak yeterlidir; kamera açmak gerekmez. Güncel iPhone'lar ve NFC'si açık Android telefonlarda çalışır.",
          "QR: Kamerası olan hemen her telefonda çalışır, ama kişinin kamerayı açıp kodu çerçevelemesi gerekir.",
        ],
      },
      {
        heading: "En iyisi: ikisi bir arada",
        paragraphs: [
          "Dijivizit'te iki yöntem birlikte kullanılır. Kartın içinde NFC çip vardır; aynı profile açılan QR kod ise telefonunuzda, e-posta imzanızda ve broşürlerinizde durur. NFC'si kapalı ya da olmayan bir telefonla karşılaştığınızda QR kodu kendi ekranınızdan okutursunuz.",
        ],
      },
      {
        heading: "Kart yanınızda değilken",
        paragraphs: [
          "Profilinizi Apple Cüzdan'a ekleyebilirsiniz. Fiziksel kart yanınızda değilken telefonunuzdaki QR'ı gösterirsiniz, karşınızdaki kişi okutur.",
        ],
      },
      {
        heading: "QR kodu nerelerde kullanabilirsiniz?",
        paragraphs: ["Aynı profil bağlantısı kartın dışında da işe yarar:"],
        list: [
          "Fuar standı ve sunum slaytları",
          "Mağaza, kafe veya ofis girişindeki tabela",
          "Ürün ambalajı ve broşürler",
          "E-posta imzası",
        ],
      },
    ],
    faq: [
      {
        q: "Statik QR ile dinamik QR kartvizit arasındaki fark ne?",
        a: "Statik kodda bilgileriniz kodun içindedir; değişirse yeni kod basmanız gerekir. Dinamik kod profilinize gider; bilgiyi panelden değiştirirsiniz, basılı kod aynı kalır. Dijivizit profil QR'ı dinamiktir, üyeliksiz ücretsiz araç ise statik kod üretir.",
      },
      {
        q: "Sadece QR kod yeter mi, NFC karta gerek var mı?",
        a: "Uzaktan paylaşım, broşür ve e-posta imzası için QR kod ve link yeterlidir ve ücretsizdir. Her gün yüz yüze tanışıyorsanız NFC kart daha hızlıdır; karşınızdakinin kamerayı açması gerekmez.",
      },
      {
        q: "QR kod bir süre sonra çalışmaz hâle gelir mi?",
        a: "Dijivizit profil QR kodunuz profilinize bağlıdır. Profil bilgilerini değiştirdiğinizde kod değişmez; okutan kişi her zaman güncel profilinizi görür.",
      },
    ],
  },
  {
    slug: "yeni-isletme-kontrol-listesi",
    label: "Yeni işletme kontrol listesi",
    title: "Yeni İşletme Kurarken Kontrol Listesi: İsimden Kartvizite",
    description:
      "Yeni bir işletme kurarken marka ismi, alan adı, marka tescili, sosyal medya, logo ve kartvizit için adım adım kontrol listesi.",
    image: "/rehber/yeni-isletme-kontrol-listesi.jpg",
    imageAlt:
      "Açık ahşap, koyu ahşap, gold, gümüş ve siyah Dijivizit kartvizit kaplamaları üst üste",
    published: "2026-10-28",
    sections: [
      {
        heading: "Neden bir kontrol listesi?",
        paragraphs: [
          "Yeni bir işletme kurarken en çok zaman kaybettiren şeyler, sırası karışan adımlardır: logo bitmiştir ama alan adı alınmamıştır, kartvizit basılmıştır ama isim değişmek zorundadır. Aşağıdaki sıra bu sorunları baştan önler.",
        ],
      },
      {
        heading: "1. İsim",
        paragraphs: [
          "Her şey isimle başlar. Kısa, kolay söylenen ve kolay yazılan bir isim seçin. Seçtiğiniz ismin marka olarak başvurulup başvurulmadığını, .com alan adının ve sosyal medya kullanıcı adlarının boşta olup olmadığını aynı gün kontrol edin.",
        ],
      },
      {
        heading: "2. Alan adı ve e-posta",
        paragraphs: [
          "İsmin .com alan adını alın ve isim@alanadiniz.com biçiminde kurumsal bir e-posta açın. Kartvizitte ve faturalarda kişisel e-posta yerine kurumsal adres kullanmak güven verir.",
        ],
      },
      {
        heading: "3. Marka tescili",
        paragraphs: [
          "İsmi faaliyet alanınızın sınıflarında TÜRKPATENT'e başvurun. Marka hakkı kural olarak ilk başvurana ait olduğu için bu adımı ertelemeyin.",
        ],
      },
      {
        heading: "4. Sosyal medya",
        paragraphs: [
          "Instagram, LinkedIn ve diğer platformlarda aynı kullanıcı adını alın. Her platformda aynı ad, müşterilerin sizi bulmasını kolaylaştırır.",
        ],
      },
      {
        heading: "5. Logo ve renkler",
        paragraphs: [
          "Logonuzu, kurumsal renklerinizi ve yazı tipinizi belirleyin. Kartvizit, tabela ve web sitesi bu kararlara göre hazırlanacak.",
        ],
      },
      {
        heading: "6. Kartvizit",
        paragraphs: [
          "Son adım, insanlara sizi hatırlatacak karttır. NFC kartvizitte bilgileriniz profilde durduğu için ilk aylarda değişen telefon numarası ya da adres yüzünden kartları çöpe atmazsınız. Dijivizit kartlarında logo UV baskıyla uygulanır; isminiz ve bilgileriniz profilde durur, tek dokunuşla paylaşılır.",
        ],
      },
    ],
    faq: [
      {
        q: "Kartvizit için logonun hazır olması gerekir mi?",
        a: "Hayır. Standart Dijivizit kartlarında Dijivizit logosu bulunur, bilgileriniz ise profilde durur; logonuzu hazır olduğunda profilinize eklersiniz. 10 ve üzeri adetteki kurumsal siparişlerde firma logonuz karta basılır.",
      },
    ],
  },
  {
    slug: "telefonda-nfc-nasil-acilir",
    label: "Telefonda NFC nasıl açılır?",
    title: "NFC Açma 2026: Oppo, Samsung, Poco, General Mobile, Omix",
    description:
      "Telefonda NFC nasıl açılır? Oppo, Samsung, Poco, Xiaomi, General Mobile, Omix, Huawei ve iPhone'da NFC açma adımları 2026; NFC kart nereye tutulur?",
    image: "/rehber/telefonda-nfc-nasil-acilir.jpg",
    imageAlt:
      "Siyah NFC kartvizit telefonun arkasına yaklaştırılmış, ekranda dijital kartvizit profili açık",
    published: "2026-11-02",
    updated: "2026-12-29",
    sections: [
      {
        heading: "Kısaca",
        paragraphs: [
          "NFC kartvizitin açılması için telefonun NFC özelliğinin olması ve açık olması gerekir. iPhone'larda NFC her zaman açıktır, bir ayar yoktur. Android telefonlarda NFC ayarlardan ya da hızlı ayarlar panelinden açılıp kapatılır.",
          "NFC açıldıktan sonra kartı telefonun arkasına 1-2 saniye tutmanız yeterlidir; ekranda bir bildirim çıkar ve dokununca profil tarayıcıda açılır. Uygulama indirmeye gerek yoktur.",
        ],
      },
      {
        heading: "iPhone'da NFC",
        paragraphs: [
          "iPhone XS ve sonraki modeller NFC etiketlerini arka planda kendiliğinden okur. Ekran açıkken kartı ön kameranın olduğu üst kısma tutup 2 saniye bekleyin; ekranın üstünde çıkan bildirime dokunun.",
          'iPhone 7, 8 ve X modellerinde Denetim Merkezi\'ne "NFC Etiketi Okuyucu" düğmesini ekleyip ona dokunarak kartı okutabilirsiniz: Ayarlar > Denetim Merkezi > NFC Etiketi Okuyucu.',
        ],
        link: { href: "/rehber/iphone-nfc-acma", label: "iPhone'da NFC: ayrıntılı rehber" },
      },
      {
        heading: "Samsung'da NFC",
        paragraphs: [],
        list: [
          "Ayarlar'ı açın.",
          "Bağlantılar bölümüne girin.",
          '"NFC ve temassız ödemeler" seçeneğini açın.',
          "Daha hızlısı: ekranın üstünden iki kez aşağı kaydırıp hızlı ayarlardaki NFC düğmesine dokunun.",
        ],
        link: { href: "/rehber/samsung-nfc-acma", label: "Samsung'da NFC: ayrıntılı rehber" },
      },
      {
        heading: "Xiaomi, Redmi ve Poco'da NFC",
        paragraphs: [],
        list: [
          "Ayarlar'ı açın.",
          'HyperOS\'ta "Diğer bağlantı seçenekleri", bazı model ve sürümlerde "Bağlantı ve paylaşım" bölümüne girin.',
          "NFC'yi açın.",
          "Kontrol merkezinde de NFC düğmesi bulunur.",
        ],
        link: {
          href: "/rehber/xiaomi-poco-nfc-acma",
          label: "Xiaomi, Redmi ve Poco'da NFC: ayrıntılı rehber",
        },
      },
      {
        heading: "Oppo, Realme ve OnePlus'ta NFC",
        paragraphs: [
          "Bu üç marka aynı ColorOS tabanlı ayar menüsünü kullanır; adlar sürüme göre küçük farklar gösterebilir.",
        ],
        list: [
          "Ayarlar'ı açın.",
          '"Bağlantı ve paylaşım" bölümüne girin (bazı sürümlerde "Diğer kablosuz bağlantılar").',
          "NFC'yi açın.",
          "Hızlı ayarlar panelinde NFC düğmesi yoksa düzenle simgesinden ekleyebilirsiniz.",
        ],
        link: { href: "/rehber/oppo-nfc-acma", label: "Oppo'da NFC: ayrıntılı rehber" },
      },
      {
        heading: "Huawei ve Honor'da NFC",
        paragraphs: [],
        list: [
          "Ayarlar'ı açın.",
          '"Daha fazla bağlantı" bölümüne girin.',
          "NFC'yi açın.",
          "Bildirim panelini aşağı çekip NFC düğmesine de dokunabilirsiniz.",
        ],
      },
      {
        heading: "Omix, General Mobile, Reeder, TCL ve diğer Android telefonlarda",
        paragraphs: [
          'Saf Android\'e yakın arayüz kullanan telefonlarda NFC genellikle Ayarlar > Bağlı cihazlar > Bağlantı tercihleri > NFC yolundadır. Menü adları markaya göre değişse de NFC ayarı hep bağlantı ayarlarının içindedir; en hızlısı ayarların arama kutusuna "NFC" yazmaktır.',
          "Her modelde NFC bulunmaz; özellikle giriş seviyesi telefonlarda bu özellik olmayabilir. Aramada NFC çıkmıyorsa telefonunuzda NFC yoktur.",
        ],
      },
      {
        heading: "Kart nereye tutulur?",
        paragraphs: [
          "NFC anteni iPhone'da üst kenara yakındır; kartı ön kameranın olduğu üst kısma tutun. Android'de yeri modele göre değişir: önce arkadaki kameranın yakınını, olmazsa arka yüzün ortasını deneyin. Kartı 2 saniye sabit tutun. Kalın, metal plakalı ya da mıknatıslı kılıflar okumayı zorlaştırabilir.",
        ],
      },
      {
        heading: "Telefonumda NFC yoksa?",
        paragraphs: [
          "Sorun değil. Profilinizin QR kodunu kendi telefonunuzun ekranından gösterirsiniz; karşınızdaki kişi kamerayla okutur. NFC'si olmayan eski telefonlar dahil her telefon profili açar.",
        ],
        link: { href: "/kartvizit", label: "NFC kartvizit modellerine bakın" },
      },
    ],
    faq: [
      {
        q: "Telefonumda NFC olup olmadığını nasıl anlarım?",
        a: "Ayarların arama kutusuna NFC yazın. Sonuç çıkıyorsa telefonunuzda NFC vardır. iPhone XS ve sonraki tüm iPhone'larda NFC okuma vardır.",
      },
      {
        q: "iPhone'da NFC nasıl açılır?",
        a: "iPhone XS ve sonraki modellerde NFC'yi açmanıza gerek yoktur; ekran açıkken etiketleri kendiliğinden okur. Ayarlarda NFC düğmesi aramayın. iPhone 7, 8 ve X'te Denetim Merkezi'ne NFC Etiketi Okuyucu'yu ekleyip ona dokunun.",
      },
      {
        q: "Poco ve Redmi telefonlarda NFC nerede?",
        a: "HyperOS'ta genellikle Ayarlar > Diğer bağlantı seçenekleri > NFC, bazı sürümlerde Ayarlar > Bağlantı ve paylaşım > NFC yolundadır. Kontrol merkezini aşağı çekip NFC düğmesine dokunarak da açabilirsiniz.",
      },
      {
        q: "Oppo telefonda NFC nasıl açılır?",
        a: "Ayarlar > Bağlantı ve paylaşım (bazı sürümlerde Diğer kablosuz bağlantılar) > NFC yolundan açılır. Realme ve OnePlus'ta da aynı yoldur.",
      },
      {
        q: "NFC açık kalırsa pil tüketir mi?",
        a: "Çok az. NFC yalnızca birkaç santimetre mesafede ve ekran açıkken çalışır; günlük pil kullanımında fark edilmez.",
      },
      {
        q: "NFC açıkken biri bilgilerimi çalabilir mi?",
        a: "NFC kartvizit okumak telefonunuzdaki bilgileri paylaşmaz; yalnızca karttaki bağlantı okunur ve açmak için bildirime sizin dokunmanız gerekir.",
      },
    ],
  },
  {
    slug: "nfc-kartvizit-nereden-alinir",
    label: "NFC kartvizit nereden alınır?",
    title: "NFC Kartvizit Nereden Alınır? Satın Almadan Önce 8 Soru",
    description:
      "NFC kartvizit nereden alınır, nelere dikkat edilir? Abonelik, QR yedeği, malzeme, kart kaybı ve kurumsal kullanım için satın almadan önce sorulacak 8 soru.",
    image: "/rehber/nfc-kartvizit-nedir.jpg",
    imageAlt: "İş toplantısında siyah metal NFC kartvizit karşı tarafa uzatılıyor",
    published: "2026-11-02",
    updated: "2026-11-05",
    sections: [
      {
        heading: "NFC kartvizit nereden alınır?",
        paragraphs: [
          "NFC kartvizit üç yerden alınabilir: kartı ve dijital profili birlikte sunan markaların kendi sitelerinden, pazar yerlerindeki satıcılardan ve NFC baskı yapan matbaalardan. Kartın kendisi küçük bir çipli plakadır; asıl farkı, kartın açtığı dijital profili kimin barındırdığı ve ne kadar süre çalışacağı yaratır.",
          "Boş bir NFC etiketi ucuzdur ama profili sizin hazırlamanız, barındırmanız ve güncel tutmanız gerekir. Profil, panel ve kartı birlikte veren bir hizmet ise kurulumla uğraşmadan kullanmaya başlamanızı sağlar.",
        ],
      },
      {
        heading: "Satın almadan önce sorulacak 8 soru",
        paragraphs: [],
        list: [
          "Profil ücretsiz mi, abonelik var mı? Varsa ilk yıldan sonra ne kadar?",
          "Bilgilerimi istediğim zaman kendim güncelleyebiliyor muyum?",
          "NFC'si olmayan telefonlar için profil linki ve QR kod da veriliyor mu?",
          "Karşı taraf bilgilerimi tek dokunuşla rehberine kaydedebiliyor mu?",
          "Kart kaybolursa kapatabiliyor muyum, yenisini aynı profile bağlayabiliyor muyum?",
          "Kartın malzemesi ne: PVC, metal mi, ahşap mı? Yazı baskı mı, lazer mi?",
          "Profilim kaç kez görüntülendi, hangi şehirlerden açıldı, görebiliyor muyum?",
          "Ekip için toplu sipariş ve çalışan değişince kartı devretme mümkün mü?",
        ],
      },
      {
        heading: "Malzeme: PVC, metal, ahşap",
        paragraphs: [
          "PVC kartlar en hafif ve en uygun fiyatlı seçenektir; piyasada çoğunlukla baskıyla renklendirilir. Metal kartlar ağırlığı ve dokusuyla ilk izlenimde fark yaratır. Ahşap kartlar doğal bir görünüm sunar ve her kartın damarı farklıdır.",
        ],
        link: { href: "/rehber/metal-kartvizit", label: "Metal kartvizit rehberi" },
      },
      {
        heading: "Dijivizit'te neler dahil?",
        paragraphs: [
          "Dijivizit kartları siyah, gold ve gümüş metal, koyu ve açık ahşap ile mat siyah PVC kaplamalarda üretilir. Logo ve temassız işareti kartların hepsinde UV baskıyla uygulanır. Her kartla birlikte profil linki ve QR kod da verilir. Fiyatlara KDV ve kargo dahildir, 1 yıl Pro dahildir. Panelden profilinizi güncellersiniz, kayıp kartı kapatırsınız ve kartınızın kaç kez, hangi şehirlerden açıldığını görürsünüz.",
        ],
        link: { href: "/kartvizit", label: "Fiyatları görün" },
      },
    ],
    faq: [
      {
        q: "NFC kartvizit kaç günde gelir?",
        a: "Dijivizit'te tasarım onayından sonra kart üretilir ve ücretsiz kargoyla gönderilir. Kesin süre sipariş sırasında bildirilir.",
      },
      {
        q: "Boş NFC etiketi alıp kendim yapabilir miyim?",
        a: "Evet, boş bir etikete telefonla bağlantı yazdırabilirsiniz. Ancak profil sayfasını sizin hazırlamanız ve barındırmanız gerekir; bağlantı değişirse etiketi yeniden yazmanız gerekir.",
      },
    ],
  },
  {
    slug: "en-iyi-dijital-kartvizit-nasil-secilir",
    label: "En iyi dijital kartvizit nasıl seçilir?",
    title: "En İyi Dijital Kartvizit Nasıl Seçilir? 7 Kriter",
    description:
      "En iyi dijital kartvizit hangisi? Profil özellikleri, rehbere kayıt, analitik, gizlilik, kart malzemesi ve fiyat açısından dijital kartvizit seçerken bakılacak 7 kriter.",
    image: "/rehber/en-iyi-dijital-kartvizit-nasil-secilir.jpg",
    imageAlt: "Elde tutulan mat siyah Dijivizit NFC kartvizit",
    published: "2026-11-02",
    updated: "2026-12-29",
    sections: [
      {
        heading: 'Herkes için tek bir "en iyi" yok',
        paragraphs: [
          "En iyi dijital kartvizit, kartı nasıl kullanacağınıza göre değişir. Tek başına çalışan bir serbest meslek sahibi için profilin güzel görünmesi ve kolay güncellenmesi öndedir; bir şirket için ise kartları tek panelden yönetmek ve çalışan değişince kartı devretmek. Aşağıdaki 7 kriter karşılaştırma yaparken işinizi kolaylaştırır.",
        ],
        link: { href: "/dijital-kartvizit", label: "Dijital kartvizit" },
      },
      {
        heading: "1. Karşı tarafta uygulama gerekmemeli",
        paragraphs: [
          "Profil telefonun tarayıcısında açılmalı. Karşınızdaki kişiden uygulama indirmesini istemek tanışmayı yavaşlatır.",
        ],
      },
      {
        heading: "2. Tek dokunuşla rehbere kayıt",
        paragraphs: [
          'Kartvizitin asıl amacı karşı tarafın sizi kaydetmesidir. "Rehbere kaydet" düğmesi adınızı, unvanınızı, şirketinizi, telefonunuzu, e-postanızı ve bağlantılarınızı tek seferde aktarmalı.',
        ],
      },
      {
        heading: "3. NFC ile birlikte QR kod",
        paragraphs: [
          "Her telefonda NFC açık değildir. Kartla birlikte profilinize ait bir QR kod ve link de verilmesi, profilinizin her telefonda açılmasını sağlar.",
        ],
        link: { href: "/rehber/qr-kod-kartvizit", label: "QR kod kartvizit rehberi" },
      },
      {
        heading: "4. Kolay güncelleme ve zengin profil",
        paragraphs: [
          "Telefon, WhatsApp, e-posta, sosyal medya, web sitesi, konum, IBAN ve belgeler tek profilde olmalı; değişiklikler panelden anında yayına girmeli.",
        ],
      },
      {
        heading: "5. Analitik ve geri dönüş",
        paragraphs: [
          "Kartınızın kaç kez açıldığını, hangi şehirlerden ve cihazlardan görüntülendiğini görmek, hangi etkinliğin işe yaradığını anlamanızı sağlar. Ziyaretçinin size bilgilerini bırakabileceği bir form da tanışmayı iki yönlü yapar.",
        ],
      },
      {
        heading: "6. Gizlilik ve kart kaybı",
        paragraphs: [
          "Hangi bilginin herkese açık olacağına siz karar vermelisiniz. Kart kaybolduğunda panelden kapatılabilmeli; verilerin KVKK'ya uygun işlendiği açıkça yazmalı.",
        ],
      },
      {
        heading: "7. Kartın kendisi ve toplam maliyet",
        paragraphs: [
          "Kart elden ele geçen bir nesnedir; malzemesi ve işçiliği ilk izlenimi belirler. Fiyata bakarken kartın ücretiyle birlikte profil aboneliğini, kargo ve KDV'yi de hesaba katın.",
        ],
        link: { href: "/kartvizit", label: "Dijivizit fiyatları" },
      },
    ],
    faq: [
      {
        q: "Tek seferlik ödemeli kart mı, abonelikli kart mı?",
        a: "Ödeme şeklinden çok, süre dolunca ne olduğuna bakın: profil kapanıyor mu, kart çalışmaya devam ediyor mu? Dijivizit kartlarında 1 yıl Pro dahildir, sonra kart ve profil ücretsiz planda çalışmaya devam eder; otomatik çekim yoktur.",
      },
      {
        q: "Dijital kartvizit alırken satıcıya ne sormalıyım?",
        a: "Yıllık ücret var mı, kart kaybolursa kapatılabiliyor mu, kart okunmazsa değiştiriliyor mu, fiyata KDV ve kargo dahil mi, iade süresi kaç gün: bu beş sorunun yanıtı yazılı olmalı.",
      },
      {
        q: "Ücretsiz dijital kartvizit yeterli mi?",
        a: "Çoğu kişi için evet. Dijivizit'in ücretsiz planında profil, link, QR kod, rehbere kayıt, bilgi bırakma formu, analitik ve 25 kişilik kişi listesi vardır. Fiziksel NFC kart ayrıca satın alınır; sınırsız kişi ve satış takibi için Pro gerekir.",
      },
      {
        q: "Metal mi ahşap mı daha iyi?",
        a: "İkisi de dayanıklıdır. Metal daha ağır ve kurumsal bir his verir; ahşap daha sıcak ve doğal görünür. Seçim tamamen tarzınıza bağlıdır.",
      },
    ],
  },
];

export { MERGED_GUIDES };

export const GUIDES: Guide[] = [...BASE_GUIDES, ...NEW_GUIDES].filter(
  (g) => !(g.slug in MERGED_GUIDES),
);

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
