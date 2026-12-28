export const brand = "TikTok Shop Başvuru";
export const domain = "tiktokshopbasvuru.com";
export const disclaimer = "Bağımsız bir başvuru sitesidir, TikTok’un resmî sitesi değildir.";

export type RoleKey = "brand" | "creator";

export const hero = {
  titleStart: "TikTok Shop’ta",
  titleEnd: "ne yapacaksın?",
  text: "Ürün satmak ya da içeriklerinden komisyon kazanmak: birini seç, gerisini birlikte planlayalım.",
  brandCta: "Satacağım",
  creatorCta: "Çekeceğim",
};

export const footer = {
  title: ["Ürünün mü var,", "videoların mı?"],
  brandCta: "Marka olarak başvur",
  creatorCta: "Creator olarak başvur",
};

export type RoleContent = {
  key: RoleKey;
  tab: string;
  eyebrow: string;
  title: string;
  text: string;
  phone: {
    label: string;
    steps: { scene: string; captionLabel: string; captionText: string }[];
    note: string;
  };
  cards: { title: string; text: string }[];
  video: {
    heading: string;
    text: string;
    title: string;
    channel: string;
    youtubeId?: string;
  };
  cta: string;
};

export const roles: RoleContent[] = [
  {
    key: "brand",
    tab: "Markalar için",
    eyebrow: "Markalar için",
    title: "TikTok Shop nedir?",
    text: "TikTok Shop, sunulduğu ülkelerde ürünlerini TikTok’un içinden satmanı sağlayan mağaza alanı. İzleyici videoda ya da canlı yayında gördüğü ürüne dokunur ve uygulamadan çıkmadan sipariş verir.",
    phone: {
      label: "TikTok Shop / Marka",
      steps: [
        { scene: "Mağazaya ekle", captionLabel: "Ürün kataloğu", captionText: "Saklama kabını mağazana fotoğraf, ölçü ve fiyatıyla ekle." },
        { scene: "Creator bul", captionLabel: "Numune gönderimi", captionText: "Mutfak düzeni videoları çeken bir creator ile anlaş ve denemesi için ürün yolla." },
        { scene: "Videoda göster", captionLabel: "Ürün bağlantılı video", captionText: "Creator kabı ters çevirip sızdırmadığını gösterir; izleyici bağlantıdan ürünü açar." },
        { scene: "Siparişi gönder", captionLabel: "Komisyon", captionText: "Uygun satış oluşunca paketi hazırlarsın, creator da kampanya oranında komisyon alır." },
      ],
      note: "Saklama kabı örneği · Marka tarafı",
    },
    cards: [
      { title: "Mağazanı kur", text: "Hedef ülkedeki koşulları sağlıyorsan Seller Center’da mağaza açar, ürünlerini listeler ve siparişleri oradan yönetirsin." },
      { title: "Creator’larla büyü", text: "Ürününü kullanan bir creator, videosuna alışveriş bağlantısı ekleyebilir. Bağlantıdan gelen uygun satışlar için komisyon ödersin." },
    ],
    video: {
      heading: "Bir markanın deneyimini dinle",
      text: "Printify röportajında Ryan Schrater, giyim mağazası için kısa videoları ve affiliate iş birliklerini nasıl kullandığını anlatıyor. İngilizce.",
      title: "I Quit My 9-to-5 and Hit $500K on TikTok Shop",
      channel: "Printify",
      youtubeId: "a9L_WA1qnIo",
    },
    cta: "Marka olarak başvur",
  },
  {
    key: "creator",
    tab: "Creator’lar için",
    eyebrow: "Creator’lar için",
    title: "TikTok Shop nedir?",
    text: "TikTok Shop, sunulduğu ülkelerde başka markaların ürünlerini videolarında tanıtıp satıştan komisyon alabileceğin alışveriş alanı. Kendi ürünün olmasına gerek yok.",
    phone: {
      label: "TikTok Shop / Creator",
      steps: [
        { scene: "Fikri bul", captionLabel: "Kitlenin sorusu", captionText: "“Çantada çorba taşınır mı?” Takipçinin merak ettiği soruyla başla." },
        { scene: "Ürünü dene", captionLabel: "Ürün denemesi", captionText: "Saklama kabını kendin kullan. Numune sunuluyorsa markadan iste." },
        { scene: "Çekimi yap", captionLabel: "Ürün bağlantılı video", captionText: "Kapağı kapat, ters çevir, sonucu göster ve ürünü videoya bağla." },
        { scene: "Satışı takip et", captionLabel: "Komisyon", captionText: "Bağlantından uygun bir alışveriş yapılırsa komisyon kazanabilirsin." },
      ],
      note: "Saklama kabı örneği · Creator tarafı",
    },
    cards: [
      { title: "Sana uyan ürünü seç", text: "Zaten konuştuğun konudan bir ürünle başla. Cilt bakımı anlatıyorsan bir nemlendirici doğal durur; numune varsa markadan iste." },
      { title: "Göster, anlat, bağla", text: "Ürünü videoda ya da canlı yayında dene. İzleyici eklediğin bağlantıdan uygun bir alışveriş yaparsa komisyon kazanabilirsin." },
    ],
    video: {
      heading: "Bir creator’ın hikâyesini dinle",
      text: "Brands Meet Creators röportajında Ashley, ürün seçimini ve satış getiren videosunu örnekle anlatıyor. İngilizce.",
      title: "She made $13k in her first 2 weeks with TikTok Shop Affiliate",
      channel: "Brands Meet Creators",
      youtubeId: "Pc-O4eyN7yY",
    },
    cta: "Creator olarak başvur",
  },
];

/** `text` içinde [etiket](/yol) yazımı site içi bağlantı olur. */
export type Post = {
  slug: string;
  tag: string;
  title: string;
  text: string;
  role: RoleKey;
  /** Ana sayfada hangi tarafa gösterilir; yoksa ikisine de. */
  only?: RoleKey;
  sections: { heading: string; text: string }[];
  source: { label: string; url: string };
  published: string;
  updated: string;
};

export const posts: Post[] = [
  {
    slug: "satici-basvurusu-oncesi-hazirlik",
    tag: "Marka",
    title: "Marka başvurusundan önce neleri hazırlamalısın?",
    text: "Ürün bilgisinden kargo planına, başvuru öncesinde masanda olması gerekenler.",
    role: "brand",
    only: "brand",
    sections: [
      { heading: "Ürününü tek bir soruyla anlat", text: "Müşteri ürününü görünce ilk neyi sorar? Bir saklama kabı için bu çoğunlukla “sızdırır mı?” olur. Bu sorunun cevabını videoda gösterebiliyorsan elinde iyi bir başlangıç var demektir." },
      { heading: "Ürün sayfası eksiksiz olsun", text: "İyi bir video izleyiciyi sayfaya getirir, siparişi ise sayfa aldırır. Başlığı sade yaz, ölçü ve malzeme bilgisini ekle, görsellerde ürünün gerçek rengini koru." },
      { heading: "Stok, kargo ve iade", text: "Bir video beklenmedik ilgi görebilir. Elindeki stok miktarını, günde kaç paket çıkarabileceğini ve iade gelirse ne yapacağını önceden belirle." },
      { heading: "Komisyonu fiyata dahil et", text: "Creator’la çalışacaksan maliyet, kargo, platform kesintileri ve komisyon çıktıktan sonra sana ne kaldığını hesapla. Creator’ın videoyu nasıl kurduğunu [creator rehberinde](/blog/ilk-urun-videosu-nasil-cekilir) görebilirsin." },
    ],
    source: { label: "TikTok Shop, creator’larla hedefli iş birliği", url: "https://ads.tiktok.com/resources/help/article/about-target-collaborations-in-seller-center?lang=en" },
    published: "2026-12-26",
    updated: "2026-12-26",
  },
  {
    slug: "ilk-urun-videosu-nasil-cekilir",
    tag: "Creator",
    title: "İlk ürün videonu nasıl kurarsın?",
    text: "Tek ürün, tek soru, tek deneme: ilk bağlantılı videon için sade bir plan.",
    role: "creator",
    only: "creator",
    sections: [
      { heading: "Ürünü kitlene göre seç", text: "Zaten konuştuğun konuya uyan bir ürünle başla. Kamp videoları çekiyorsan katlanır bir sandalye, izleyicine alakasız bir kozmetik ürününden daha kolay anlatılır." },
      { heading: "İlk saniyede soruyu sor", text: "“Bu sandalye sırt çantasına sığar mı?” gibi bir soruyla aç ve cevabı hemen kamerada göster. Uzun tanıtım cümlelerini sona bırak ya da hiç kullanma." },
      { heading: "Doğru ürünü bağla", text: "Videoda gösterdiğin model ile bağladığın ürün aynı olmalı. Denemediğin bir özellik için söz verme ve iş birliğini açıkça belirt." },
      { heading: "Komisyon ne zaman oluşur?", text: "İzlenme tek başına komisyon getirmez. Bağlantından uygun bir satın alma yapılması gerekir; oran ve koşullar kampanyaya göre değişir. Marka tarafının neye hazırlandığını [marka rehberinde](/blog/satici-basvurusu-oncesi-hazirlik) okuyabilirsin." },
    ],
    source: { label: "TikTok Shop, creator uygunluk koşulları (ABD)", url: "https://seller-us.tiktok.com/university/essay?knowledge_id=6939143037667118&lang=en" },
    published: "2026-12-26",
    updated: "2026-12-26",
  },
  {
    slug: "canli-satis-yayini-kontrol-listesi",
    tag: "Canlı yayın",
    title: "Canlı satış yayını öncesi kontrol listesi",
    text: "Yayın açılmadan önce ürün, ışık, ses ve sorular için kısa bir prova.",
    role: "creator",
    sections: [
      { heading: "Masayı yayından önce kur", text: "Ürünü, yedeğini ve deneme için gereken her şeyi elinin altına koy. Yayın sırasında kadrajdan çıkmak izleyiciyi kaybettirir." },
      { heading: "Bir dakikalık prova kaydı al", text: "Telefonu yayında duracağı yere koy, kısa bir kayıt çekip kulaklıkla dinle. Işık ürünün rengini bozuyorsa pencereye göre yerini değiştir." },
      { heading: "Üç soruyu önceden cevapla", text: "Fiyat, beden veya ölçü ve teslimat süresi sık sorulur. Cevapları bir kâğıda yaz ve satıcıdan doğrula." },
      { heading: "Akışı bölümlere ayır", text: "Tanıt, dene, soruları cevapla, ürünü hatırlat. Sonradan katılanlar için bu döngüyü tekrar et. Videolu anlatıma geçmek istersen [ilk ürün videosu rehberine](/blog/ilk-urun-videosu-nasil-cekilir) bak." },
    ],
    source: { label: "TikTok Shop, LIVE yayınlarına başlangıç rehberi", url: "https://seller.tiktok.com/uk/blog/what-are-tiktok-shop-lives-a-beginner-s-guide-to-understanding-tiktok-shop-live/10023261" },
    published: "2026-12-26",
    updated: "2026-12-26",
  },
];

export const faq = [
  { q: "Bu site TikTok’a mı ait?", a: "Hayır. Bağımsız bir ajans ekibinin başvuru sitesidir. TikTok veya TikTok Shop adına onay vermez." },
  { q: "Türkiye’den başvurabilir miyim?", a: "Bize başvurabilirsin. TikTok Shop’ta satış ya da komisyon imkânı ise hedef pazara ve platformun güncel koşullarına bağlıdır." },
  { q: "Kaç takipçim olmalı?", a: "Tek bir sınır yok; pazara göre değişir. Örneğin ABD’de affiliate creator için en az 1.000 takipçi isteniyor. Kendi pazarının güncel kuralını kontrol et." },
  { q: "Markam yeni, yine de başvurabilir miyim?", a: "Evet. Ürününü, hangi ülkede satmak istediğini ve şu anki durumunu yazman yeterli." },
  { q: "Başvuru ücretli mi?", a: "Bu formu doldurmak ücretsizdir ve seni bir sözleşmeye bağlamaz." },
  { q: "Komisyon nasıl çalışır?", a: "Creator’ın paylaştığı ürün bağlantısından uygun bir satış olursa, kampanyada tanımlanan orana göre komisyon oluşur. İzlenme tek başına ödeme sağlamaz." },
];
