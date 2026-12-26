export const brand = "TikTok Shop Başvuru";
export const domain = "tiktokshopbasvuru.com";
export const disclaimer = "Bağımsız bir başvuru sitesidir, TikTok’un resmî sitesi değildir.";

export type Role = "brand" | "creator";

/** Adres çubuğundaki karşılıklar: /#basvuru-satici, /#basvuru-uretici */
export const roleHash: Record<Role, string> = { brand: "basvuru-satici", creator: "basvuru-uretici" };

export const nav = [
  { href: "/#surec", label: "Süreç" },
  { href: "/#hazirlik", label: "Hazırlık listesi" },
  { href: "/blog", label: "Rehber" },
  { href: "/#sorular", label: "Sorular" },
];

export const hero = {
  eyebrow: "başvuru masası",
  title: ["Başvurunu paketle,", "yola çıkaralım."],
  text: "İster ürün satan bir marka ol, ister video çeken bir creator: bilgilerini birkaç adımda doldur, ekibimiz okuyup sana e-postayla dönsün.",
  brandCta: "Ürün satıyorum",
  creatorCta: "İçerik üretiyorum",
};

export const intro = {
  title: "Önce şunu netleştirelim: TikTok Shop ne?",
  text: "TikTok Shop, izleyicinin gördüğü ürünü uygulamadan çıkmadan sipariş edebildiği alışveriş bölümüdür. Her ülkede açık değildir; satıcı ve creator koşulları da pazara göre değişir.",
  sides: [
    {
      role: "brand" as const,
      name: "Satıcı tarafı",
      text: "Ürünlerini mağazana ekler, stok ve kargoyu yönetirsin. Creator’larla anlaşır, sattıkları her uygun sipariş için komisyon ödersin.",
    },
    {
      role: "creator" as const,
      name: "Creator tarafı",
      text: "Ürün üretmeden, başkasının ürününü videoda veya canlı yayında gösterirsin. Bağlantından gelen uygun satışlardan komisyon kazanabilirsin.",
    },
  ],
};

export const tracking = {
  title: "Başvurun nerede?",
  text: "Gönderdikten sonra neler olacağını kargo takibi gibi anlattık.",
  stops: [
    { title: "Paketlendi", text: "Formu doldurup gönderirsin. Bilgilerin ekibimizin e-posta kutusuna düşer." },
    { title: "Ayrım merkezinde", text: "Başvurunu okur, ürününe veya içerik alanına ve hedeflediğin pazara bakarız." },
    { title: "Dağıtıma çıktı", text: "Uygun bir yol görürsek e-postayla yazar, eksik bilgileri ve sonraki adımı konuşuruz." },
    { title: "Teslim", text: "Anlaşırsak mağaza hazırlığı ya da creator iş birliği planını birlikte kurarız." },
  ],
  note: "Başvuru bir ön değerlendirmedir; mağaza açılışı, TikTok onayı veya gelir garantisi vermez.",
};

export const checklist: Record<Role, { tab: string; items: { title: string; text: string }[] }> = {
  brand: {
    tab: "Satıcı kolisi",
    items: [
      { title: "Satmak istediğim ürünler belli", text: "İlk etapta öne çıkaracağın birkaç ürün yeterli." },
      { title: "Hedef pazarımı biliyorum", text: "TikTok Shop’un o ülkede sunulduğunu kontrol et." },
      { title: "Şirket ve vergi belgelerim hazır", text: "Satıcı hesabında istenen belgeler ülkeye göre değişir." },
      { title: "Ürün görsellerim ve ölçülerim tam", text: "Başlık, fotoğraf, ölçü ve malzeme bilgisi." },
      { title: "Stok ve kargo planım var", text: "Gönderim süresi ve iade koşulları yazılı olsun." },
      { title: "Creator’a komisyon ayırabilirim", text: "Fiyatını hesaplarken komisyon payını ekle." },
    ],
  },
  creator: {
    tab: "Creator kolisi",
    items: [
      { title: "TikTok hesabım açık ve aktif", text: "Son dönemde düzenli video paylaşıyor ol." },
      { title: "Ne ürettiğim bir cümlede anlaşılıyor", text: "Örneğin: küçük mutfaklar için pratik tarifler." },
      { title: "Takipçi sayımı ve pazar koşulunu biliyorum", text: "Alt sınır ülkeye göre değişir." },
      { title: "Ürünü kamerada gösterebiliyorum", text: "Deneme, karşılaştırma ya da önce-sonra videosu." },
      { title: "İş birliğini açıkça belirtirim", text: "İzleyici reklam olduğunu anlayabilmeli." },
      { title: "E-posta kutumu takip ediyorum", text: "Dönüşümüz e-postayla olacak." },
    ],
  },
};

/** `text` içinde [etiket](/yol) yazımı site içi bağlantı olur. */
export type Post = {
  slug: string;
  tag: string;
  title: string;
  text: string;
  role: Role;
  sections: { heading: string; text: string }[];
  source: { label: string; url: string };
  published: string;
  updated: string;
};

export const posts: Post[] = [
  {
    slug: "satici-basvurusu-oncesi-hazirlik",
    tag: "Satıcı",
    title: "Satıcı başvurusundan önce neleri hazırlamalısın?",
    text: "Ürün bilgisinden kargo planına, başvuru öncesinde masanda olması gerekenler.",
    role: "brand",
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
    sections: [
      { heading: "Ürünü kitlene göre seç", text: "Zaten konuştuğun konuya uyan bir ürünle başla. Kamp videoları çekiyorsan katlanır bir sandalye, izleyicine alakasız bir kozmetik ürününden daha kolay anlatılır." },
      { heading: "İlk saniyede soruyu sor", text: "“Bu sandalye sırt çantasına sığar mı?” gibi bir soruyla aç ve cevabı hemen kamerada göster. Uzun tanıtım cümlelerini sona bırak ya da hiç kullanma." },
      { heading: "Doğru ürünü bağla", text: "Videoda gösterdiğin model ile bağladığın ürün aynı olmalı. Denemediğin bir özellik için söz verme ve iş birliğini açıkça belirt." },
      { heading: "Komisyon ne zaman oluşur?", text: "İzlenme tek başına komisyon getirmez. Bağlantından uygun bir satın alma yapılması gerekir; oran ve koşullar kampanyaya göre değişir. Marka tarafının neye hazırlandığını [satıcı rehberinde](/blog/satici-basvurusu-oncesi-hazirlik) okuyabilirsin." },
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
