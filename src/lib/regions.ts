export type Region = {
  slug: string;
  city: string;
  loc: string;
  gen: string;
  tagline: string;
  climate: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  districts: string[];
  intro: string;
  highlights: { title: string; text: string }[];
  focusServices: string[];
  exampleWork: string;
  faqs: { q: string; a: string }[];
};

export const regions: Region[] = [
  {
    slug: "adana",
    loc: "Adana'da",
    gen: "Adana'nın",
    city: "Adana",
    tagline: "Çukurova ovası ve Toros yaylaları",
    climate: "Akdeniz iklimi + yüksek rakımlı yayla hattı",
    metaTitle: "Adana Prefabrik Ev, Çatı ve Dam İzolasyonu",
    metaDescription:
      "Adana'da anahtar teslim prefabrik ev, çatı tamiratı, dam izolasyonu, mantolama ve boya. Seyhan, Çukurova, Ceyhan, Pozantı'da ücretsiz keşif.",
    keywords: [
      "adana prefabrik ev",
      "adana çatı tamiratı",
      "adana dam izolasyonu",
      "pozantı yayla evi",
      "adana tadilat",
    ],
    districts: [
      "Seyhan",
      "Çukurova",
      "Yüreğir",
      "Sarıçam",
      "Pozantı",
      "Karaisalı",
      "Ceyhan",
      "Kozan",
      "İmamoğlu",
      "Aladağ",
      "Feke",
      "Tufanbeyli",
    ],
    intro:
      "Adana, tek bir iklim tarifine sığmayan bir şehir. Seyhan ve Çukurova'da yaz aylarında nem ve sıcaklık binaları zorlarken, Pozantı ve Tekir hattında kış şartları tamamen farklı bir yapı yaklaşımı gerektiriyor. Hacem-Al olarak hem ovada hem yaylada çalışıyor, çözümü bulunduğunuz rakıma göre kuruyoruz.",
    highlights: [
      {
        title: "Yayla ve bağ evlerinde prefabrik",
        text: "Pozantı, Tekir, Karaisalı ve Aladağ hattındaki arsalarda hızlı kurulan, kışı rahat geçiren prefabrik ev ve bağ evi projeleri. Ulaşımı zor arsalarda nakliye ve vinç planlaması dahil.",
      },
      {
        title: "Sıcak iklim dam izolasyonu",
        text: "Merkez ilçelerde teras ve dam çatılarda sağanak yağışa ve güneşe dayanıklı membran ile likit su yalıtımı; üst kat dairelerinde ısı yalıtımlı ters teras detayı.",
      },
      {
        title: "Daire ve bina tadilatı",
        text: "Seyhan, Çukurova ve Yüreğir'de komple daire yenileme, mutfak-banyo, alçıpan asma tavan ve boya işleri; oturulan evlerde bölüm bölüm ilerleyen çalışma planı.",
      },
    ],
    focusServices: [
      "prefabrik-evler",
      "dam-izolasyonu",
      "cati-ve-cati-tamirati",
      "tadilat-anahtar-teslim",
    ],
    exampleWork: "Pozantı'da 85 m² tek katlı yayla evi — temelden anahtar teslime 14 gün",
    faqs: [
      {
        q: "Adana'nın tüm ilçelerine geliyor musunuz?",
        a: "Evet. Merkez ilçelerin yanı sıra Pozantı, Karaisalı, Ceyhan, Kozan, Aladağ, Feke ve Tufanbeyli dahil il genelinde keşif ve uygulama yapıyoruz.",
      },
      {
        q: "Keşif ücretli mi?",
        a: "Adana genelinde yerinde keşif ve fiyat teklifi ücretsizdir. Keşif sonrası yazılı teklifinizi iletiyoruz.",
      },
    ],
  },
  {
    slug: "mersin",
    loc: "Mersin'de",
    gen: "Mersin'in",
    city: "Mersin",
    tagline: "Sahil şeridi ve Toros yaylaları",
    climate: "Akdeniz iklimi, tuzlu nem ve yoğun sağanak",
    metaTitle: "Mersin Prefabrik Ev, Çatı ve Dam İzolasyonu",
    metaDescription:
      "Mersin'de anahtar teslim prefabrik ev, çatı yapımı ve tamiratı, dam izolasyonu ve boya. Tarsus, Erdemli, Silifke, Mezitli'de ücretsiz keşif.",
    keywords: [
      "mersin prefabrik ev",
      "mersin çatı tamiratı",
      "tarsus dam izolasyonu",
      "çamlıyayla yayla evi",
      "mersin tadilat",
    ],
    districts: [
      "Yenişehir",
      "Mezitli",
      "Toroslar",
      "Akdeniz",
      "Tarsus",
      "Erdemli",
      "Silifke",
      "Çamlıyayla",
      "Anamur",
      "Mut",
      "Gülnar",
      "Aydıncık",
    ],
    intro:
      "Mersin'de yapıları en çok zorlayan iki unsur var: sahil hattındaki tuzlu nem ve kış aylarında kısa sürede boşalan şiddetli sağanaklar. Bunlara Çamlıyayla ve Toros hattının yükseklik farkı eklenince, her ilçe için aynı reçete işe yaramıyor. Keşifte önce konumun bu üç değişkenle ilişkisine bakıyoruz.",
    highlights: [
      {
        title: "Sahilde korozyona dayanıklı çatı",
        text: "Erdemli, Silifke ve Mezitli hattında galvanizli ve boyalı profil, geniş kesitli dere-oluk ve paslanmaya karşı korunmuş bağlantı elemanlarıyla uzun ömürlü çatı imalatı.",
      },
      {
        title: "Yayla evi prefabrik projeleri",
        text: "Çamlıyayla, Gözne ve Toros hattındaki arsalarda dört mevsim kullanılabilen, kar yüküne göre çatısı hesaplanmış prefabrik yayla ve bağ evleri.",
      },
      {
        title: "Sağanağa dayanıklı su yalıtımı",
        text: "Tarsus ve merkez ilçelerde teras ve dam çatılarda membran uygulaması, süzgeç kesitlerinin büyütülmesi ve parapet detaylarının yenilenmesi.",
      },
    ],
    focusServices: [
      "cati-ve-cati-tamirati",
      "dam-izolasyonu",
      "prefabrik-evler",
      "boya-badana",
    ],
    exampleWork: "Tarsus'ta 105 m² 3+1 prefabrik aile evi — çift kat duvar yalıtımı",
    faqs: [
      {
        q: "Mersin'in batı ilçelerine de geliyor musunuz?",
        a: "Anamur, Mut, Gülnar ve Aydıncık dahil il genelinde çalışıyoruz. Uzak ilçelerde keşif günlerini bölge planımıza göre birleştirerek en kısa sürede randevu veriyoruz.",
      },
      {
        q: "Deniz kenarındaki binalarda ne öneriyorsunuz?",
        a: "Tuzlu nem metal aksamı hızlandırılmış şekilde yorar. Bu bölgelerde galvaniz + boyalı sistem, paslanmaz bağlantı elemanı ve düzenli oluk temizliği içeren bir bakım planı öneriyoruz.",
      },
    ],
  },
  {
    slug: "nigde",
    loc: "Niğde'de",
    gen: "Niğde'nin",
    city: "Niğde",
    tagline: "İç Anadolu'nun sert kışı, yüksek rakım",
    climate: "Karasal iklim, yüksek kar yükü, gece-gündüz farkı",
    metaTitle: "Niğde Prefabrik Ev, Mantolama ve Çatı",
    metaDescription:
      "Niğde'de dört mevsim prefabrik ev, dış cephe mantolama, kar yüküne dayanıklı çatı ve boya. Merkez, Bor, Ulukışla, Çiftlik'te ücretsiz keşif.",
    keywords: [
      "niğde prefabrik ev",
      "niğde mantolama",
      "bor ısı yalıtımı",
      "niğde çatı yapımı",
      "ulukışla prefabrik",
    ],
    districts: [
      "Merkez",
      "Bor",
      "Ulukışla",
      "Çiftlik",
      "Altunhisar",
      "Çamardı",
    ],
    intro:
      "Niğde'de bir yapının başarısı büyük ölçüde iki şeyle ölçülür: kar yükünü taşıyan bir çatı ve ısıyı içeride tutan bir kabuk. Gece-gündüz sıcaklık farkının yüksek olması, yalıtımsız binalarda hem konforu hem de yakıt giderini doğrudan vuruyor. Çözümlerimizi bu gerçeğe göre kuruyoruz.",
    highlights: [
      {
        title: "Dört mevsim prefabrik konut",
        text: "Duvar ve tavanda kalınlaştırılmış taşyünü, ısı köprüsü kesilmiş karkas ve çift cam doğramayla kışın rahat kullanılan prefabrik ev ve bağ evi projeleri.",
      },
      {
        title: "Dış cephe mantolama",
        text: "Merkez ve Bor'da yalıtımsız binalarda taşyünü/EPS mantolama; balkon, kolon ve kiriş gibi ısı köprülerinin kesilmesi ve dekoratif son kat uygulaması.",
      },
      {
        title: "Kar yüküne göre çatı",
        text: "Eğim, aşık aralığı ve kar tutucu detayları bölgenin kar yüküne göre hesaplanmış çelik ve ahşap çatı imalatı ile mevcut çatılarda güçlendirme.",
      },
    ],
    focusServices: [
      "isi-yalitimi-mantolama",
      "cati-ve-cati-tamirati",
      "prefabrik-evler",
      "alcipan-asma-tavan",
    ],
    exampleWork: "Bor'da apartman dış cephe mantolama + çatı aktarma",
    faqs: [
      {
        q: "Kışın Niğde'de uygulama yapıyor musunuz?",
        a: "İç mekân işleri (alçıpan, saten, boya, tadilat) kış boyunca devam eder. Mantolama ve çatı gibi dış işlerde ise don ve kar riski olmayan uygun hava aralıkları seçilir; aksi halde uygulama kalitesi düşer.",
      },
      {
        q: "Prefabrik ev Niğde kışını kaldırır mı?",
        a: "Yalıtım paketi bölgeye göre seçildiğinde kaldırır. Standart kalınlıkla değil; duvarda ve özellikle tavanda artırılmış taşyünü, ısı köprüsü detayları ve çift cam doğramayla projelendiriyoruz.",
      },
    ],
  },
  {
    slug: "aksaray",
    loc: "Aksaray'da",
    gen: "Aksaray'ın",
    city: "Aksaray",
    tagline: "İç Anadolu platosu, geniş arsalar",
    climate: "Karasal iklim, kuru soğuk ve rüzgâr",
    metaTitle: "Aksaray Prefabrik Ev, Çatı ve Tadilat",
    metaDescription:
      "Aksaray'da yüksek yalıtımlı prefabrik ev ve bağ evi, çatı aktarma, mantolama ve komple tadilat. Merkez, Ortaköy, Güzelyurt, Eskil'de ücretsiz keşif.",
    keywords: [
      "aksaray prefabrik ev",
      "aksaray çatı tamiratı",
      "aksaray tadilat",
      "ortaköy prefabrik",
      "aksaray alçıpan",
    ],
    districts: [
      "Merkez",
      "Ortaköy",
      "Güzelyurt",
      "Eskil",
      "Sultanhanı",
      "Gülağaç",
      "Ağaçören",
      "Sarıyahşi",
    ],
    intro:
      "Aksaray'da geniş müstakil arsalar ve bağ alanları, prefabrik yapı için elverişli bir zemin sunuyor. Buna karşılık kuru soğuk ve açık arazideki rüzgâr, hem yalıtım hem de çatı bağlantı detaylarında dikkat gerektiriyor. Projelerimizi rüzgâr yönü ve arsa eğimini dikkate alarak konumlandırıyoruz.",
    highlights: [
      {
        title: "Bağ evi ve prefabrik konut",
        text: "Ortaköy, Güzelyurt ve merkez çevresindeki arsalarda yüksek yalıtımlı tek katlı ve dubleks prefabrik ev projeleri; veranda ve teras çözümleriyle birlikte.",
      },
      {
        title: "Apartman çatı aktarma",
        text: "Merkezde yaşlanmış kiremit örtülerin sökülerek altlık ve su yalıtım örtüsünün yenilenmesi, dere-oluk değişimi ve çatı arası yalıtımı.",
      },
      {
        title: "İç dekorasyon ve komple tadilat",
        text: "Alçıpan asma tavan, gizli aydınlatma, saten alçı ve boya; mutfak-banyo yenileme dahil anahtar teslim daire tadilatı.",
      },
    ],
    focusServices: [
      "prefabrik-evler",
      "cati-ve-cati-tamirati",
      "alcipan-asma-tavan",
      "tadilat-anahtar-teslim",
    ],
    exampleWork: "Ortaköy'de 140 m² 4+1 dubleks prefabrik villa — anahtar teslim",
    faqs: [
      {
        q: "Aksaray'da arsama prefabrik ev yapabilir miyim?",
        a: "Arsanın imar durumuna bağlı. Keşif sırasında arsa bilgilerinizi inceleyip hangi izinlerin gerektiğini ve nasıl ilerlemeniz gerektiğini açıkça anlatıyoruz.",
      },
      {
        q: "Rüzgârlı arazide çatı sorun olur mu?",
        a: "Doğru bağlantı detayı kullanılırsa olmaz. Açık arazide mahya ve kenar bölgelerinde bağlantı sıklığı artırılır, kaplama kalınlığı ve kenar kıvrım detayları rüzgâr emişine göre seçilir.",
      },
    ],
  },
];

export const getRegion = (slug: string) => regions.find((r) => r.slug === slug);
export const regionSlugs = regions.map((r) => r.slug);
