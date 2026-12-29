/** Third batch of city pages at /dijital-kartvizit/<slug>; same rules as segments.ts. */
import type { Landing } from "@/lib/marketing/landings";

const PARENT = { name: "Dijital kartvizit", href: "/dijital-kartvizit" };

const ORDER =
  "Dijivizit Eskişehir'dedir; bu şehirde şubesi ya da teslim noktası yoktur. Siparişler bu siteden verilir ve kartlar 3–5 iş günü içinde ücretsiz kargoyla teslim edilir.";
const FREE =
  "Kart beklemeden başlamak isterseniz ücretsiz hesap açın; dijital profiliniz, linkiniz ve QR kodunuz hemen hazır olur. 10 ve üzeri adetteki kurumsal siparişlerde %20 indirim uygulanır ve kartlar ekip panelinden kişilere atanır.";

export const THIRD_SEHIR: Landing[] = [
  {
    slug: "dijital-kartvizit/sanliurfa",
    parent: PARENT,
    kind: "sehir",
    term: "Şanlıurfa",
    title: "Şanlıurfa NFC Kartvizit ve Dijital Kartvizit | Dijivizit",
    description:
      "Şanlıurfa'da NFC kartvizit ve dijital kartvizit: tarım, ticaret ve turizm için akıllı kartvizit. Telefona dokundur, rehbere kaydet; ücretsiz kargo.",
    h1: "Şanlıurfa'da NFC ve dijital kartvizit",
    lead: "Harran Ovası'nın tarlasından Göbeklitepe'ye gelen ziyaretçiye kadar Şanlıurfa'da iş, yüz yüze tanışmayla yürür. Kartınızı telefona dokundurun; adınız, firmanız ve WhatsApp hattınız tek dokunuşla rehbere girsin.",
    sections: [
      {
        heading: "Şanlıurfa'da ticaret ve tanışma",
        paragraphs: [
          "Şanlıurfa; sulanan Harran Ovası sayesinde pamuk, buğday, mısır, isot ve antep fıstığı gibi ürünlerde tarımın güçlü olduğu, tarım girdisi, makine ve ürün ticaretinin yıl boyunca canlı olduğu bir şehirdir. Göbeklitepe ve Balıklıgöl ile turizm de büyüyen bir iş koludur.",
          "Bayi, tüccar, acente ve otel görüşmelerinin çoğu sahada geçer. Kâğıt kartvizit sezon içinde kaybolur; Dijivizit kartını dokundurduğunuzda bilgileriniz karşı tarafın telefonunda kalıcı bir kayıt olur.",
        ],
      },
      {
        heading: "Şanlıurfa'da akıllı kartvizit nasıl kullanılır?",
        list: [
          "Tarım girdisi ve makine satıcıları: ürün kataloğu ve fiyat listesini PDF olarak profile ekleyin; sezonda değişince panelden yenileyin",
          "Ürün alan tüccarlar ve ihracatçılar: firmanızı, depo konumunuzu ve WhatsApp hattınızı tek bağlantıda verin",
          "Otel, acente ve rehberler: misafire kartı dokundurun ya da QR kodu resepsiyona koyun; Instagram, yorum sayfası ve rezervasyon linki tek profilde",
          "Size verilen kâğıt kartvizitlerin fotoğrafını çekin; ad ve telefon otomatik okunsun, takip hatırlatması kurun",
        ],
      },
      {
        heading: "Şanlıurfa'ya sipariş ve teslimat",
        paragraphs: [ORDER, FREE],
      },
    ],
    faq: [
      {
        q: "Şanlıurfa'da NFC kartvizit nereden alınır?",
        a: "Dijivizit'ten online sipariş verirsiniz. Şanlıurfa'da mağazamız yoktur; kartlar tüm ilçelere ücretsiz kargoyla gönderilir ve 3–5 iş günü içinde teslim edilir.",
      },
      {
        q: "Karşı tarafın telefonunda NFC yoksa ne olur?",
        a: "Profilinizin QR kodunu kendi ekranınızdan okutursunuz ya da linki WhatsApp'tan gönderirsiniz. Profil tarayıcıda açılır, uygulama gerekmez.",
      },
      {
        q: "Profilde Türkçe dışında bilgi verebilir miyim?",
        a: "Evet. Unvan, açıklama ve bağlantı başlıklarını istediğiniz dilde yazarsınız; yabancı misafir ya da alıcıya aynı kartı verirsiniz.",
      },
      {
        q: "Fiyatlar ne kadar?",
        a: "Dijital profil ücretsizdir. NFC kartlar ahşap 1.599 TL, mat siyah PVC 1.399 TL, metal 2.999 TL'dir; KDV dahil, kargo ücretsiz.",
      },
    ],
    guides: [
      "nfc-kartvizit-hangi-telefonlarda-calisir",
      "whatsapp-kartvizit",
      "ucretsiz-dijital-kartvizit",
    ],
    siblings: [
      "dijital-kartvizit/gaziantep",
      "dijital-kartvizit/diyarbakir",
      "dijital-kartvizit/malatya",
      "dijital-kartvizit/adana",
    ],
  },
  {
    slug: "dijital-kartvizit/kahramanmaras",
    parent: PARENT,
    kind: "sehir",
    term: "Kahramanmaraş",
    title: "Kahramanmaraş NFC Kartvizit ve Dijital Kartvizit | Dijivizit",
    description:
      "Kahramanmaraş'ta NFC kartvizit ve dijital kartvizit: tekstil ve gıda firmaları, satış temsilcileri için akıllı kartvizit. Katalog profilde; ücretsiz kargo.",
    h1: "Kahramanmaraş'ta NFC ve dijital kartvizit",
    lead: "İplik ve kumaş üreticisinden dondurma markasına, Kahramanmaraş'ın firmaları Türkiye'nin her yerine satış yapar. Müşteriyle tanıştığınız anda kataloğunuz ve iletişim bilgileriniz tek dokunuşla onun telefonunda olsun.",
    sections: [
      {
        heading: "Kahramanmaraş'ta sanayi ve satış",
        paragraphs: [
          "Kahramanmaraş, iplik ve dokuma başta olmak üzere tekstil sanayisinin güçlü olduğu, dondurma ve gıda ürünleriyle adını tüm Türkiye'ye duyurmuş bir şehirdir. Firmalar ürünlerini başka şehirlerdeki toptancılara, konfeksiyonculara ve zincir marketlere satar.",
          "Bu satışın büyük kısmı müşteri ziyaretinde ve fuarda başlar. Satış temsilcisinin kâğıt kartviziti, numune çantasında unutulur; dijital profil ise müşterinin telefonunda kalır.",
        ],
      },
      {
        heading: "Tekstil ve gıda firmaları için kullanım",
        list: [
          "İplik ve kumaş kataloglarınızı, renk kartelanızı PDF olarak profile ekleyin; numune görüşmesinde kartı dokundurun",
          "Satış, ihracat ve muhasebe numaralarını ayrı, etiketli satırlarda gösterin",
          "Fuarda standa profil QR kodunu koyun; ziyaretçi “Bilgilerimi bırak” ile kendi iletişim bilgisini size iletsin",
          "Saha ekibinin kartlarını ekip panelinden yönetin; temsilci ayrıldığında kart ve müşteri listesi şirkette kalır",
        ],
      },
      {
        heading: "Kahramanmaraş'a sipariş ve teslimat",
        paragraphs: [ORDER, FREE],
      },
    ],
    faq: [
      {
        q: "Kahramanmaraş'ta NFC kartvizit nereden alınır?",
        a: "Dijivizit'ten online sipariş verirsiniz. Kahramanmaraş'ta mağazamız yoktur; kartlar ücretsiz kargoyla gönderilir ve 3–5 iş günü içinde teslim edilir.",
      },
      {
        q: "Kartlara firmamızın logosu basılabilir mi?",
        a: "Standart kartlarda Dijivizit logosu bulunur. 10 ve üzeri adetteki kurumsal siparişlerde firma logonuz karta işlenir ve %20 indirim uygulanır.",
      },
      {
        q: "Kataloğumuz büyük, profile sığar mı?",
        a: "Profile en fazla 10 PDF ekleyebilirsiniz, her biri 10 MB'a kadar. Daha büyük kataloglar için web sitenizdeki ya da bulut klasörünüzdeki bağlantıyı da ekleyebilirsiniz.",
      },
      {
        q: "Bir temsilci işten ayrılırsa ne olur?",
        a: "Ekip panelinden kartı başka bir çalışana atarsınız; kartın kendisi aynı kalır, profil yeni kişiyi gösterir. Temsilcinin kişi listesi de şirkette kalır.",
      },
    ],
    guides: ["kurumsal-dijital-kartvizit", "fuarda-kartvizit", "qr-kod-kartvizit"],
    siblings: [
      "dijital-kartvizit/gaziantep",
      "dijital-kartvizit/adana",
      "dijital-kartvizit/malatya",
      "dijital-kartvizit/hatay",
    ],
  },
  {
    slug: "dijital-kartvizit/erzurum",
    parent: PARENT,
    kind: "sehir",
    term: "Erzurum",
    title: "Erzurum NFC Kartvizit ve Dijital Kartvizit | Dijivizit",
    description:
      "Erzurum'da NFC kartvizit ve dijital kartvizit: akademisyen, sağlık çalışanı, turizm ve esnaf için akıllı kartvizit. Tek dokunuşla rehbere; ücretsiz kargo.",
    h1: "Erzurum'da NFC ve dijital kartvizit",
    lead: "Atatürk Üniversitesi'nin kampüsünden Palandöken'in otellerine, Erzurum'da tanışma her mevsim sürer. Kartınızı telefona dokundurun; unvanınız, iletişim bilgileriniz ve randevu linkiniz karşı tarafın rehberine girsin.",
    sections: [
      {
        heading: "Erzurum'da kartviziti kimler kullanır?",
        paragraphs: [
          "Erzurum; Atatürk Üniversitesi ve Erzurum Teknik Üniversitesi ile Doğu Anadolu'nun eğitim ve sağlık merkezlerinden biridir. Palandöken'deki kayak merkezleri kış turizmini, hayvancılık ve ticaret de şehrin ekonomisini besler.",
          "Akademisyenler kongrelerde, hekimler ve diyetisyenler hastalarıyla, otel ve acente çalışanları misafirleriyle, esnaf müşterileriyle her gün bilgi paylaşır. Dijital kartvizit bu paylaşımı tek bağlantıya indirir.",
        ],
      },
      {
        heading: "Mesleğe göre kullanım",
        list: [
          "Akademisyenler: unvan, bölüm ve ofis bilgisini yazın; özgeçmişinizi PDF olarak ekleyin, sunumunuzun son slaytına QR kodu koyun",
          "Hekim, diyetisyen ve psikologlar: randevu linkinizi ve muayenehane konumunuzu profilin en üstüne koyun",
          "Otel ve kayak okulları: QR kodu resepsiyona ve masaya koyun; misafir Instagram'a, yorum sayfasına ve WhatsApp'a tek dokunuşla ulaşsın",
          "Esnaf ve hizmet işletmeleri: haritadaki konumunuzu ve çalışma saatlerinizi profilde gösterin",
        ],
      },
      {
        heading: "Erzurum'a sipariş ve teslimat",
        paragraphs: [ORDER, FREE],
      },
    ],
    faq: [
      {
        q: "Erzurum'da NFC kartvizit nereden alınır?",
        a: "Dijivizit'ten online sipariş verirsiniz. Erzurum'da mağazamız yoktur; kartlar ücretsiz kargoyla gönderilir ve 3–5 iş günü içinde teslim edilir.",
      },
      {
        q: "Soğukta ya da kar altında kart çalışır mı?",
        a: "NFC çipinin pili yoktur; enerjisini telefondan alır. Kart günlük kullanımdaki soğuk ve nemden etkilenmez. Kart okunmazsa ücretsiz değiştirilir.",
      },
      {
        q: "Hastalarım için randevu linki ekleyebilir miyim?",
        a: "Evet. Randevu sisteminizin, WhatsApp hattınızın ya da web sitenizin bağlantısını profile eklersiniz; hasta tek dokunuşla açar.",
      },
      {
        q: "Öğrenciler ve yeni mezunlar için ücretsiz seçenek var mı?",
        a: "Evet. Dijital profil, link ve QR kod ücretsiz planda süresiz ücretsizdir. NFC kart isterseniz ahşap kart 1.599 TL'dir.",
      },
    ],
    guides: ["dijital-kartvizit-ornekleri", "ucretsiz-dijital-kartvizit", "kartvizite-ne-yazilir"],
    siblings: [
      "dijital-kartvizit/trabzon",
      "dijital-kartvizit/van",
      "dijital-kartvizit/sivas",
      "dijital-kartvizit/doktor",
    ],
  },
  {
    slug: "dijital-kartvizit/van",
    parent: PARENT,
    kind: "sehir",
    term: "Van",
    title: "Van NFC Kartvizit ve Dijital Kartvizit | Dijivizit",
    description:
      "Van'da NFC kartvizit ve dijital kartvizit: turizm, ticaret ve hizmet işletmeleri için akıllı kartvizit. Instagram, WhatsApp ve konum tek profilde.",
    h1: "Van'da NFC ve dijital kartvizit",
    lead: "Van Gölü kıyısındaki otelden kahvaltı salonuna, toptancıdan sınır ticareti yapan firmaya kadar Van'da müşteri yüz yüze kazanılır. O anda bilgilerinizi telefona dokundurarak verin.",
    sections: [
      {
        heading: "Van'da iş ve turizm",
        paragraphs: [
          "Van; Van Gölü, Akdamar Adası ve meşhur kahvaltısıyla turizmi büyüyen, İran sınırına yakınlığıyla ticaret ve lojistiğin önemli olduğu bir şehirdir. Van Yüzüncü Yıl Üniversitesi de şehrin eğitim ve sağlık merkezidir.",
          "Otel, kahvaltı salonu, acente ve rehberlerin misafirle, tüccarların alıcıyla tanıştığı her an, iletişim bilgisinin doğru ve kalıcı kaydedilmesi gereken bir andır.",
        ],
      },
      {
        heading: "Van'da akıllı kartvizit nasıl kullanılır?",
        list: [
          "Otel ve kahvaltı salonları: QR kodu masaya ve resepsiyona koyun; misafir menüye, Instagram'a ve yorum sayfanıza tek dokunuşla ulaşsın",
          "Rehber ve acenteler: tur programınızı PDF olarak profile ekleyin; WhatsApp hattınız profilin en üstünde dursun",
          "Ticaret ve lojistik firmaları: farklı dillerde açıklama yazın, aynı kartı yerli ve yabancı alıcıya verin",
          "Size verilen kâğıt kartvizitleri fotoğrafla kaydedin; görüşme notu ve takip hatırlatması ekleyin",
        ],
      },
      {
        heading: "Van'a sipariş ve teslimat",
        paragraphs: [ORDER, FREE],
      },
    ],
    faq: [
      {
        q: "Van'da NFC kartvizit nereden alınır?",
        a: "Dijivizit'ten online sipariş verirsiniz. Van'da mağazamız yoktur; kartlar ücretsiz kargoyla gönderilir ve 3–5 iş günü içinde teslim edilir.",
      },
      {
        q: "Misafirlerin yorum bırakması için kullanabilir miyim?",
        a: "Evet. Google yorum sayfanızın bağlantısını profile ekleyin; misafir kartı okuttuğunda tek dokunuşla yorum ekranına gider.",
      },
      {
        q: "Yabancı alıcılar için farklı dil kullanabilir miyim?",
        a: "Profildeki unvan, açıklama ve bağlantı başlıklarını istediğiniz dilde yazarsınız. Rehbere kaydet düğmesi her telefonda çalışır.",
      },
      {
        q: "Telefonumda NFC yoksa kartı kullanabilir miyim?",
        a: "Kartı veren sizsiniz; okuyan karşı taraftır. Karşı tarafın telefonunda NFC yoksa QR kodunuzu okutur ya da linki paylaşırsınız.",
      },
    ],
    guides: ["qr-kod-kartvizit", "instagram-kartvizit", "whatsapp-kartvizit"],
    siblings: [
      "dijital-kartvizit/erzurum",
      "dijital-kartvizit/diyarbakir",
      "dijital-kartvizit/malatya",
      "dijital-kartvizit/restoran-kafe",
    ],
  },
  {
    slug: "dijital-kartvizit/kutahya",
    parent: PARENT,
    kind: "sehir",
    term: "Kütahya",
    title: "Kütahya NFC Kartvizit ve Dijital Kartvizit | Dijivizit",
    description:
      "Kütahya'da NFC kartvizit ve dijital kartvizit: çini, porselen ve seramik firmaları, termal oteller için akıllı kartvizit. Eskişehir'den ücretsiz kargo.",
    h1: "Kütahya'da NFC ve dijital kartvizit",
    lead: "Çini atölyesinden porselen fabrikasına, termal otelden üniversiteye Kütahya'da tanışmalar ürünün kendisi kadar özenli olmalı. Kartınızı dokundurun; ürün kataloğunuz ve iletişim bilgileriniz karşı tarafın telefonunda kalsın.",
    sections: [
      {
        heading: "Kütahya'da üretim ve ticaret",
        paragraphs: [
          "Kütahya, yüzyıllık çini geleneği ve porselen, seramik sanayisiyle tanınır. Yoncalı, Ilıca ve Gediz çevresindeki termal tesisler turizme, Dumlupınar Üniversitesi ve Sağlık Bilimleri Üniversitesi de şehrin akademik hayatına yön verir.",
          "Çini ve seramik firmaları ürünlerini mağazalara, otellere ve yurt dışındaki alıcılara satar. Bu satışların çoğu bir fuar standında ya da showroom ziyaretinde başlar; dijital kartvizit, alıcıya kataloğunuzu o anda bırakmanın en kolay yoludur.",
        ],
      },
      {
        heading: "Kütahya'da akıllı kartvizit nasıl kullanılır?",
        list: [
          "Çini ve seramik atölyeleri: ürün kataloğunuzu ve özel sipariş formunuzu profile ekleyin; showroomda QR kodu vitrine koyun",
          "Porselen ve seramik fabrikaları: satış ve ihracat ekiplerinin kartlarını ekip panelinden yönetin",
          "Termal oteller: misafire QR kod ile rezervasyon, Instagram ve yorum linkini tek profilde verin",
          "Akademisyenler: özgeçmişinizi ve yayın listenizi PDF olarak ekleyin",
        ],
      },
      {
        heading: "Kütahya'ya sipariş ve teslimat",
        paragraphs: [
          "Dijivizit komşu il Eskişehir'dedir; Kütahya'da şubesi ya da teslim noktası yoktur. Siparişler bu siteden verilir ve kartlar 3–5 iş günü içinde ücretsiz kargoyla teslim edilir.",
          FREE,
        ],
      },
    ],
    faq: [
      {
        q: "Kütahya'da NFC kartvizit nereden alınır?",
        a: "Dijivizit'ten online sipariş verirsiniz. Kartlar komşu il Eskişehir'den ücretsiz kargoyla gönderilir ve 3–5 iş günü içinde teslim edilir; Kütahya'da mağazamız yoktur.",
      },
      {
        q: "Ahşap kart çini ve el sanatları işletmesine uyar mı?",
        a: "Ahşap kartlar koyu ve açık tonda gelir; el yapımı ürün satan işletmelerde sıcak bir görünüm verir. Ahşap kart 1.599 TL'dir, kargo ücretsiz.",
      },
      {
        q: "Yurt dışındaki alıcıya da kullanabilir miyim?",
        a: "Evet. Kart her NFC'li telefonda çalışır; profil tarayıcıda açılır, uygulama gerekmez. Açıklamaları İngilizce de yazabilirsiniz.",
      },
      {
        q: "Profilimi kaç kişi açtı, görebilir miyim?",
        a: "Panelde profilinizin kaç kez ve hangi şehirlerden açıldığını, kaç kişinin rehbere kaydettiğini görürsünüz.",
      },
    ],
    guides: ["ahsap-kartvizit", "fuarda-kartvizit", "dijital-kartvizit-ornekleri"],
    siblings: [
      "dijital-kartvizit/eskisehir",
      "dijital-kartvizit/afyonkarahisar",
      "dijital-kartvizit/bursa",
      "dijital-kartvizit/manisa",
    ],
  },
  {
    slug: "dijital-kartvizit/afyonkarahisar",
    parent: PARENT,
    kind: "sehir",
    term: "Afyonkarahisar",
    title: "Afyonkarahisar NFC Kartvizit ve Dijital Kartvizit | Dijivizit",
    description:
      "Afyonkarahisar'da NFC kartvizit ve dijital kartvizit: mermer firmaları, termal oteller ve gıda üreticileri için akıllı kartvizit. Ücretsiz kargo.",
    h1: "Afyonkarahisar'da NFC ve dijital kartvizit",
    lead: "Mermer ocağından termal otele, sucuk ve lokum üreticisinden nakliyeciye kadar Afyonkarahisar'da iş, yolların kesiştiği yerde büyür. Tanıştığınız kişiye bilgilerinizi telefona dokundurarak verin.",
    sections: [
      {
        heading: "Afyonkarahisar'da ticaret",
        paragraphs: [
          "Afyonkarahisar; mermer ocakları ve işleme tesisleri, termal otelleri ve sucuk, kaymak, lokum gibi gıda ürünleriyle bilinir. Şehir aynı zamanda İstanbul, Ankara, İzmir ve Antalya yollarının kesiştiği bir lojistik kavşağıdır.",
          "Mermer firmaları yurt içi ve yurt dışındaki alıcılarla, oteller misafirlerle, gıda üreticileri bayi ve marketlerle sürekli tanışır. Bu tanışmaların izini kâğıt kartvizitle sürmek zordur.",
        ],
      },
      {
        heading: "Sektöre göre kullanım",
        list: [
          "Mermer firmaları: blok ve plaka kataloğunuzu, ocak ve fabrika konumunu profile ekleyin; ihracat ekibine ayrı numara verin",
          "Termal oteller: QR kodu resepsiyona koyun; rezervasyon, Instagram ve yorum linki tek profilde",
          "Gıda üreticileri: bayi fiyat listenizi PDF olarak ekleyin; değiştiğinde panelden yenileyin",
          "Nakliye ve lojistik: telefon, WhatsApp ve konumunuzu tek bağlantıda verin; sürücüler ve müşteriler kolayca kaydetsin",
        ],
      },
      {
        heading: "Afyonkarahisar'a sipariş ve teslimat",
        paragraphs: [ORDER, FREE],
      },
    ],
    faq: [
      {
        q: "Afyonkarahisar'da NFC kartvizit nereden alınır?",
        a: "Dijivizit'ten online sipariş verirsiniz. Afyonkarahisar'da mağazamız yoktur; kartlar ücretsiz kargoyla gönderilir ve 3–5 iş günü içinde teslim edilir.",
      },
      {
        q: "Metal kart mermer sektörüne uygun mu?",
        a: "Siyah, gümüş ve gold metal kartlar sağlam ve ağırdır; alıcıyla görüşmede güçlü bir izlenim bırakır. Metal kart 2.999 TL'dir, kargo ücretsiz.",
      },
      {
        q: "Bayilerimize fiyat listesi gönderebilir miyim?",
        a: "Fiyat listenizi PDF olarak profile eklersiniz; bayi kartı okuttuğunda açar. Liste değişince panelden yenisini yüklersiniz, kart aynı kalır.",
      },
      {
        q: "Kurumsal siparişte indirim var mı?",
        a: "10 ve üzeri adette %20 indirim uygulanır ve firma logonuz karta işlenir.",
      },
    ],
    guides: ["metal-kartvizit", "kurumsal-dijital-kartvizit", "kartvizit-fiyatlari"],
    siblings: [
      "dijital-kartvizit/kutahya",
      "dijital-kartvizit/eskisehir",
      "dijital-kartvizit/denizli",
      "dijital-kartvizit/konya",
    ],
  },
  {
    slug: "dijital-kartvizit/canakkale",
    parent: PARENT,
    kind: "sehir",
    term: "Çanakkale",
    title: "Çanakkale NFC Kartvizit ve Dijital Kartvizit | Dijivizit",
    description:
      "Çanakkale'de NFC kartvizit ve dijital kartvizit: turizm, tarım ve seramik işletmeleri, akademisyenler için akıllı kartvizit. Ücretsiz kargo.",
    h1: "Çanakkale'de NFC ve dijital kartvizit",
    lead: "Gelibolu'daki rehberden Bozcaada'daki butik otele, Çan'daki seramik fabrikasından ÇOMÜ'deki akademisyene, Çanakkale'de tanışma çoğu zaman tek seferliktir. O tek seferde bilgileriniz telefona kalıcı kaydolsun.",
    sections: [
      {
        heading: "Çanakkale'de iş hayatı",
        paragraphs: [
          "Çanakkale; Gelibolu Yarımadası, Truva ve adalarıyla turizmin, domates, zeytin ve şarapçılıkla tarımın, Çan'daki seramik sanayisiyle üretimin güçlü olduğu bir şehirdir. Çanakkale Onsekiz Mart Üniversitesi şehre canlı bir akademik hayat katar.",
          "Rehber ve acentelerin misafirle, üreticilerin alıcıyla, akademisyenlerin kongrede tanıştığı her an, doğru bilginin doğru kişiye kalıcı ulaşması gereken bir andır.",
        ],
      },
      {
        heading: "Çanakkale'de akıllı kartvizit nasıl kullanılır?",
        list: [
          "Rehber ve acenteler: tur programınızı PDF olarak profile ekleyin, WhatsApp hattınızı en üste koyun",
          "Butik otel ve pansiyonlar: QR kodu odaya ve resepsiyona koyun; misafir rezervasyon ve yorum sayfanıza tek dokunuşla ulaşsın",
          "Zeytinyağı ve şarap üreticileri: ürün kataloğunuzu ve sipariş linkinizi profilde paylaşın",
          "Seramik firmaları: satış ve ihracat ekiplerinin kartlarını ekip panelinden yönetin",
        ],
      },
      {
        heading: "Çanakkale'ye sipariş ve teslimat",
        paragraphs: [ORDER, FREE],
      },
    ],
    faq: [
      {
        q: "Çanakkale'de NFC kartvizit nereden alınır?",
        a: "Dijivizit'ten online sipariş verirsiniz. Çanakkale'de mağazamız yoktur; kartlar ilçeler ve adalar dahil ücretsiz kargoyla gönderilir, teslim süresi 3–5 iş günüdür.",
      },
      {
        q: "Yabancı turistlerle kullanabilir miyim?",
        a: "Evet. Kart her NFC'li telefonda çalışır; NFC'si olmayan telefonlarda QR kod okutulur. Açıklamaları İngilizce de yazabilirsiniz.",
      },
      {
        q: "Sezon dışında bilgilerimi değiştirebilir miyim?",
        a: "Profilinizi panelden istediğiniz zaman güncellersiniz; kart ve QR kod aynı kalır, yeni bilgileri gösterir.",
      },
      {
        q: "Ücretsiz başlayabilir miyim?",
        a: "Evet. Dijital profil, link ve QR kod ücretsiz planda süresiz ücretsizdir; NFC kartı istediğiniz zaman eklersiniz.",
      },
    ],
    guides: ["qr-kod-kartvizit", "instagram-kartvizit", "ucretsiz-dijital-kartvizit"],
    siblings: [
      "dijital-kartvizit/edirne",
      "dijital-kartvizit/balikesir",
      "dijital-kartvizit/tekirdag",
      "dijital-kartvizit/izmir",
    ],
  },
  {
    slug: "dijital-kartvizit/edirne",
    parent: PARENT,
    kind: "sehir",
    term: "Edirne",
    title: "Edirne NFC Kartvizit ve Dijital Kartvizit | Dijivizit",
    description:
      "Edirne'de NFC kartvizit ve dijital kartvizit: lojistik, dış ticaret, tarım ve turizm için akıllı kartvizit. Yabancı alıcıya da tek dokunuş; ücretsiz kargo.",
    h1: "Edirne'de NFC ve dijital kartvizit",
    lead: "Kapıkule'den geçen tırın firmasından Selimiye'ye gelen ziyaretçiyi ağırlayan otele, Edirne'de müşteri bazen başka bir ülkeden gelir. Kartınız her telefonda, her dilde aynı kolaylıkla açılsın.",
    sections: [
      {
        heading: "Edirne'de ticaret ve lojistik",
        paragraphs: [
          "Edirne; Bulgaristan ve Yunanistan sınırındaki konumuyla Türkiye'nin Avrupa'ya açılan kapısıdır. Kapıkule başta olmak üzere sınır kapıları lojistik ve dış ticareti, Trakya'nın verimli toprakları ayçiçeği ve çeltik tarımını besler. Selimiye Camii ve tarihi çarşılar da turizmi canlı tutar.",
          "Gümrük müşaviri, nakliyeci, ihracatçı ve otelcinin müşterisi çoğu zaman başka bir dil konuşur. Dijital kartvizit, iletişim bilgilerinizi dil engeline takılmadan karşı tarafın rehberine kaydeder.",
        ],
      },
      {
        heading: "Edirne'de akıllı kartvizit nasıl kullanılır?",
        list: [
          "Nakliye ve gümrük firmaları: telefon, WhatsApp, e-posta ve ofis konumunu tek bağlantıda verin; açıklamayı İngilizce de yazın",
          "İhracatçılar: ürün kataloğunuzu ve sertifikalarınızı PDF olarak profile ekleyin",
          "Otel, restoran ve ciğerciler: QR kodu masaya koyun; menü, Instagram ve yorum linki tek profilde",
          "Tarım girdisi bayileri: sezonluk fiyat listenizi panelden güncel tutun",
        ],
      },
      {
        heading: "Edirne'ye sipariş ve teslimat",
        paragraphs: [ORDER, FREE],
      },
    ],
    faq: [
      {
        q: "Edirne'de NFC kartvizit nereden alınır?",
        a: "Dijivizit'ten online sipariş verirsiniz. Edirne'de mağazamız yoktur; kartlar ücretsiz kargoyla gönderilir ve 3–5 iş günü içinde teslim edilir.",
      },
      {
        q: "Yabancı plakalı müşterinin telefonunda çalışır mı?",
        a: "Evet. NFC ve QR kod dünya genelinde aynı standarttır; profil tarayıcıda açılır, uygulama ya da Türk hattı gerekmez.",
      },
      {
        q: "Profilde birden fazla telefon numarası olabilir mi?",
        a: "Evet. Ofis, cep ve WhatsApp numaralarını ayrı, etiketli satırlarda gösterirsiniz.",
      },
      {
        q: "Şoför ve saha ekibi için toplu kart alabilir miyiz?",
        a: "10 ve üzeri adette %20 indirim uygulanır; kartlar ekip panelinden kişilere atanır ve çalışan değişince yeniden atanır.",
      },
    ],
    guides: [
      "kurumsal-dijital-kartvizit",
      "whatsapp-kartvizit",
      "nfc-kartvizit-hangi-telefonlarda-calisir",
    ],
    siblings: [
      "dijital-kartvizit/tekirdag",
      "dijital-kartvizit/canakkale",
      "dijital-kartvizit/istanbul",
      "dijital-kartvizit/kocaeli",
    ],
  },
  {
    slug: "dijital-kartvizit/sivas",
    parent: PARENT,
    kind: "sehir",
    term: "Sivas",
    title: "Sivas NFC Kartvizit ve Dijital Kartvizit | Dijivizit",
    description:
      "Sivas'ta NFC kartvizit ve dijital kartvizit: sanayi, demiryolu, sağlık ve akademi için akıllı kartvizit. Telefona dokundur, rehbere kaydet; ücretsiz kargo.",
    h1: "Sivas'ta NFC ve dijital kartvizit",
    lead: "Organize sanayideki üreticiden Cumhuriyet Üniversitesi'ndeki akademisyene, Sivas'ta iş ilişkileri uzun soluklu kurulur. İlk tanışmada bilgileriniz karşı tarafın rehberine doğru ve kalıcı girsin.",
    sections: [
      {
        heading: "Sivas'ta iş hayatı",
        paragraphs: [
          "Sivas; demiryolu ve raylı sistemlerle köklü bir geçmişe, büyüyen organize sanayi bölgelerine ve Sivas Cumhuriyet Üniversitesi ile güçlü bir sağlık ve eğitim altyapısına sahiptir. Divriği Ulu Camii ve Darüşşifası gibi UNESCO mirası yapılar da kültür turizmini besler.",
          "Mühendisler tedarikçiyle, hekimler hastayla, akademisyenler meslektaşıyla, esnaf müşterisiyle tanıştığında bilgi alışverişi yapılır; bu bilginin kaybolmaması iş ilişkisinin ilk adımıdır.",
        ],
      },
      {
        heading: "Sivas'ta akıllı kartvizit nasıl kullanılır?",
        list: [
          "Sanayi firmaları: teknik dokümanınızı ve kataloğunuzu profile ekleyin; tedarikçi ziyaretinde kartı dokundurun",
          "Hekimler ve sağlık profesyonelleri: randevu linki ve muayenehane konumunu profilin en üstüne koyun",
          "Akademisyenler: özgeçmiş ve yayın listesini PDF olarak ekleyin; kongrede QR kodu slayta koyun",
          "Esnaf: konum, çalışma saatleri ve WhatsApp hattını tek bağlantıda verin",
        ],
      },
      {
        heading: "Sivas'a sipariş ve teslimat",
        paragraphs: [ORDER, FREE],
      },
    ],
    faq: [
      {
        q: "Sivas'ta NFC kartvizit nereden alınır?",
        a: "Dijivizit'ten online sipariş verirsiniz. Sivas'ta mağazamız yoktur; kartlar ücretsiz kargoyla gönderilir ve 3–5 iş günü içinde teslim edilir.",
      },
      {
        q: "Kâğıt kartvizitlerimi de saklayabilir miyim?",
        a: "Size verilen kâğıt kartvizitin fotoğrafını çekersiniz; ad, unvan, firma ve telefon otomatik okunur ve kişi listenize eklenir.",
      },
      {
        q: "Kart kırılır ya da okunmazsa ne olur?",
        a: "Okunmayan kart ücretsiz değiştirilir. Çipin pili yoktur, şarj gerekmez.",
      },
      {
        q: "Fiyatlar ne kadar?",
        a: "Dijital profil ücretsizdir. Ahşap kart 1.599 TL, mat siyah PVC 1.399 TL, metal 2.999 TL'dir; KDV dahil, kargo ücretsiz.",
      },
    ],
    guides: ["kartvizit-nasil-verilir", "kartvizit-telefona-kaydetme", "nfc-kartvizit-okumuyor"],
    siblings: [
      "dijital-kartvizit/kayseri",
      "dijital-kartvizit/erzurum",
      "dijital-kartvizit/samsun",
      "dijital-kartvizit/ankara",
    ],
  },
  {
    slug: "dijital-kartvizit/ordu",
    parent: PARENT,
    kind: "sehir",
    term: "Ordu",
    title: "Ordu NFC Kartvizit ve Dijital Kartvizit | Dijivizit",
    description:
      "Ordu'da NFC kartvizit ve dijital kartvizit: fındık tüccarları, üreticiler, turizm ve esnaf için akıllı kartvizit. Tek dokunuşla rehbere; ücretsiz kargo.",
    h1: "Ordu'da NFC ve dijital kartvizit",
    lead: "Fındık bahçesinden işleme tesisine, Boztepe'deki kafeden yayla turizmine kadar Ordu'da iş, güvene dayalı tanışmalarla yürür. Bilgilerinizi telefona dokundurun; karşınızdaki kişi sizi tek kayıtla rehberine eklesin.",
    sections: [
      {
        heading: "Ordu'da fındık, ticaret ve turizm",
        paragraphs: [
          "Ordu, Türkiye'nin fındık üretiminde öne çıkan illerinden biridir; fındık bahçeleri, kırma ve işleme tesisleri, tüccarlar ve ihracatçılar şehrin ekonomisinin merkezindedir. Bal, yayla turizmi ve sahil şeridi de ekonomiyi besler.",
          "Hasat dönemi kısa ve yoğundur; tüccar, üretici ve işleme tesisi aynı haftalarda yüzlerce kişiyle görüşür. Kimin hangi fiyatla, ne zaman görüştüğünü takip etmek dijital kartvizitle kolaylaşır.",
        ],
      },
      {
        heading: "Ordu'da akıllı kartvizit nasıl kullanılır?",
        list: [
          "Fındık tüccarları: firmanızı, depo konumunuzu ve WhatsApp hattınızı tek bağlantıda verin",
          "İşleme ve ihracat firmaları: ürün ve sertifika belgelerinizi PDF olarak profile ekleyin",
          "Size verilen kâğıt kartvizitleri fotoğrafla kaydedin; her görüşmeye not ve takip hatırlatması ekleyin",
          "Kafe, otel ve yayla işletmeleri: QR kodu masaya koyun; Instagram ve yorum linki tek profilde",
        ],
      },
      {
        heading: "Ordu'ya sipariş ve teslimat",
        paragraphs: [ORDER, FREE],
      },
    ],
    faq: [
      {
        q: "Ordu'da NFC kartvizit nereden alınır?",
        a: "Dijivizit'ten online sipariş verirsiniz. Ordu'da mağazamız yoktur; kartlar ücretsiz kargoyla gönderilir ve 3–5 iş günü içinde teslim edilir.",
      },
      {
        q: "Hasat döneminde görüştüğüm kişileri nasıl takip ederim?",
        a: "Dijivizit panelinde tanıştığınız kişiler satış aşamalarına göre listelenir; not ekler, takip tarihi verirsiniz. Günü gelince e-posta ile hatırlatılır.",
      },
      {
        q: "Telefonu eski olan üreticiler kartı okuyabilir mi?",
        a: "NFC'si olmayan telefonlarda profilinizin QR kodunu okutursunuz ya da linki WhatsApp'tan gönderirsiniz.",
      },
      {
        q: "Ücretsiz başlayabilir miyim?",
        a: "Evet. Dijital profil, link ve QR kod ücretsiz planda süresiz ücretsizdir; ücretsiz planda 25 kişiye kadar kayıt tutarsınız.",
      },
    ],
    guides: ["whatsapp-kartvizit", "kartvizit-telefona-kaydetme", "ucretsiz-dijital-kartvizit"],
    siblings: [
      "dijital-kartvizit/samsun",
      "dijital-kartvizit/trabzon",
      "dijital-kartvizit/sivas",
      "dijital-kartvizit/satis-temsilcisi",
    ],
  },
];
