import { images } from "./images";

export type Service = {
  slug: string;
  title: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  icon: string;
  image: string;
  accent: "orange" | "sky" | "emerald" | "violet";
  intro: string;
  features: string[];
  sections: { heading: string; body: string }[];
  process: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "prefabrik-evler",
    title: "Prefabrik Ev Yapımı ve Kurulumu",
    short:
      "Tek katlı ve dubleks, depreme dayanıklı, yüksek yalıtımlı anahtar teslim prefabrik konut, yayla ve bağ evleri.",
    metaTitle: "Prefabrik Ev Yapımı ve Kurulumu – Adana, Mersin",
    metaDescription:
      "Adana, Mersin, Niğde ve Aksaray'da anahtar teslim prefabrik ev yapımı ve kurulumu. Tek katlı ve dubleks modeller, ücretsiz yerinde keşif.",
    keywords: [
      "prefabrik ev adana",
      "prefabrik ev mersin",
      "prefabrik ev niğde",
      "prefabrik ev aksaray",
      "prefabrik ev kurulumu",
      "anahtar teslim prefabrik ev",
      "yayla evi prefabrik",
    ],
    icon: "Home",
    image: images.hizmet["prefabrik-evler"],
    accent: "orange",
    intro:
      "Prefabrik ev, çelik veya ahşap taşıyıcı iskeletin fabrika ortamında üretilip arazinizde montajlanmasıyla kurulan, betonarmeye göre çok daha hızlı ve öngörülebilir maliyetli bir yapı sistemidir. Hacem-Al olarak Adana, Mersin, Niğde ve Aksaray'da arsa keşfinden temel betonuna, montajdan elektrik-su tesisatına ve iç dekorasyona kadar tüm süreci tek elden, anahtar teslim yürütüyoruz.",
    features: [
      "Galvanizli çelik veya ahşap karkas taşıyıcı sistem",
      "Deprem yönetmeliğine uygun hafif yapı tekniği",
      "Taşyünü / EPS ile yaz-kış ısı yalıtımı",
      "10-25 gün arasında montaj ve teslim",
      "Tek katlı, dubleks ve çatı katlı seçenekler",
      "Elektrik, su, ısıtma tesisatı dahil anahtar teslim",
    ],
    sections: [
      {
        heading: "Neden prefabrik ev?",
        body: "Prefabrik yapı; kısa sürede bitmesi, maliyetinin baştan netleşmesi ve hafif olması nedeniyle özellikle yayla, bağ ve müstakil arsalarda tercih edilir. Üretimin büyük kısmı kapalı alanda yapıldığı için hava koşullarından etkilenmez, şantiyede geçen süre ve şantiye kirliliği en aza iner. Hafif çelik karkas sistem, betonarmeye kıyasla çok daha düşük kütleye sahip olduğundan deprem sırasında yapıya gelen yük de azalır.",
      },
      {
        heading: "Bölgeye göre yalıtım çözümü",
        body: "Çukurova'nın yaz sıcağı ile Niğde ve Aksaray'ın sert kışı aynı yalıtım kalınlığıyla çözülmez. Adana ve Mersin'in sahil kesiminde çatı ve güney cephelerde ısı kazancını kesen uygulamalar öne çıkarken, Niğde-Bor, Ulukışla ve Aksaray hattında duvar ve tavanda kalınlaştırılmış taşyünü, çift cam ve kar yüküne göre hesaplanmış çatı eğimi gerekir. Keşif sırasında arsanızın rakımını, rüzgâr yönünü ve kullanım amacınızı dikkate alarak yalıtım paketini birlikte belirliyoruz.",
      },
      {
        heading: "Arsanızda nelere bakıyoruz?",
        body: "Ücretsiz keşifte arsanın eğimi, zemin durumu, ulaşım yolu (tır ve vinç girişi), elektrik-su altyapısının mesafesi ve imar durumu kontrol edilir. Bu veriler olmadan verilen fiyat sağlıklı olmaz; bu yüzden telefonda kaba bir aralık paylaşır, kesin teklifi yerinde ölçümden sonra yazılı olarak sunarız.",
      },
    ],
    process: [
      { title: "Ücretsiz keşif", text: "Arsanıza gelip ölçüm, zemin ve ulaşım kontrolü yapıyoruz." },
      { title: "Plan ve teklif", text: "İhtiyacınıza göre oda planı, malzeme listesi ve yazılı fiyat." },
      { title: "Temel ve altyapı", text: "Grobeton / radye temel ve tesisat altyapısının hazırlanması." },
      { title: "Montaj", text: "Panellerin nakliyesi, karkas montajı, çatı ve cephe kaplaması." },
      { title: "İnce işler", text: "Elektrik-su, alçıpan, sıva, boya, kapı-pencere ve banyo-mutfak." },
      { title: "Teslim", text: "Temizlik, kontrol listesi ve garanti belgesiyle anahtar teslimi." },
    ],
    faqs: [
      {
        q: "Prefabrik ev kaç günde biter?",
        a: "Temel hazır olduktan sonra 75 m² tek katlı bir model ortalama 10-12 günde, 105 m² model 14-16 günde, 140 m² dubleks ise 20-25 günde anahtar teslim tamamlanır. Temel betonunun priz alması için bu sürelere ayrıca 7-10 gün eklenir.",
      },
      {
        q: "Prefabrik ev için ruhsat gerekir mi?",
        a: "Prefabrik yapılar da imar mevzuatına tabidir. Arsanın imar durumuna göre yapı ruhsatı veya basit yapı izni alınması gerekir. Keşif sırasında arsanızın durumuna göre izlemeniz gereken yolu açıkça anlatıyor, projelendirme aşamasında yönlendirme yapıyoruz.",
      },
      {
        q: "Kışın soğuk olur mu?",
        a: "Yalıtım doğru seçildiğinde olmaz. Duvar ve tavanda taşyünü kalınlığının bölgeye göre artırılması, ısı köprülerinin kesilmesi ve çift cam PVC doğrama ile Niğde ve Aksaray şartlarında dört mevsim konforlu kullanım sağlanır.",
      },
    ],
  },
  {
    slug: "cati-ve-cati-tamirati",
    title: "Çatı Yapımı ve Çatı Tamiratı",
    short:
      "Sıfırdan çatı yapımı, kiremit ve şıngıl aktarma, dere-oluk yenileme, akıntı ve kaçak tamiri.",
    metaTitle: "Çatı Yapımı ve Çatı Tamiratı – Adana, Mersin",
    metaDescription:
      "Çatı yapımı, aktarma, kiremit ve şıngıl değişimi, dere-oluk yenileme, akıntı tamiri. Adana, Mersin, Niğde ve Aksaray'da çatı ustası.",
    keywords: [
      "çatı tamiratı adana",
      "çatı ustası mersin",
      "çatı aktarma niğde",
      "çatı yapımı aksaray",
      "çatı akıntısı tamiri",
      "kiremit aktarma",
    ],
    icon: "Umbrella",
    image: images.hizmet["cati-ve-cati-tamirati"],
    accent: "sky",
    intro:
      "Çatı, binanın en çok zorlanan ve en çok ihmal edilen bölümüdür. Hacem-Al olarak hem sıfırdan çelik ve ahşap çatı imalatı yapıyor hem de mevcut çatılarda aktarma, kiremit değişimi, dere-oluk yenileme ve akıntı tamiri uyguluyoruz. Küçük bir ıslaklık, birkaç sezon içinde tavan çökmesine ve sıva dökülmesine dönüşmeden müdahale etmek en ekonomik çözümdür.",
    features: [
      "Çelik ve ahşap makas çatı imalatı",
      "Kiremit, şıngıl (bitümlü örtü) ve sandviç panel kaplama",
      "Kar yüküne ve rüzgâra göre eğim ve kesit hesabı",
      "Dere, oluk ve indirme borusu yenileme",
      "Çatı arası ısı yalıtımı ve nefes alan membran",
      "Baca dibi, mahya ve kenar detaylarının su sızdırmaz çözümü",
    ],
    sections: [
      {
        heading: "Çatı akıtıyorsa önce nedenini buluyoruz",
        body: "Çatı akıntısının görünür yeri ile gerçek kaynağı çoğu zaman aynı nokta değildir. Su, mertek üzerinde metrelerce ilerleyip en zayıf noktadan içeri damlar. Bu yüzden ekibimiz önce çatıya çıkıp kiremit kırıkları, kayma, mahya harcı, baca dibi, dere birleşimleri ve oluk tıkanıklıklarını tek tek kontrol eder. Gerekiyorsa su testi uygular. Sorunun kaynağı belirlenmeden yapılan yamalar birkaç yağmur sonra tekrar akar.",
      },
      {
        heading: "Aktarma mı, komple yenileme mi?",
        body: "Ahşap taşıyıcı sağlamsa ve yalnızca örtüde yaşlanma varsa aktarma (kiremitlerin sökülüp altlık ve su yalıtım örtüsü yenilenerek tekrar dizilmesi) çok daha ekonomiktir. Ancak mertek ve aşıklarda çürüme, sehim veya böceklenme varsa komple yenileme gerekir. Keşifte hangi seçeneğin gerçekten gerektiğini fotoğraflarla gösterir, ikisinin de fiyatını ayrı ayrı veririz.",
      },
      {
        heading: "Bölgesel zorluklar",
        body: "Mersin ve Adana sahil hattında asıl sorun sağanak yağış ve tuzlu nemin metal aksamda yaptığı korozyondur; galvanizli ve boyalı profil, geniş kesitli dere ve oluk tercih ederiz. Niğde, Bor, Ulukışla ve Aksaray'da ise kar yükü belirleyicidir: eğim, aşık aralığı ve kar tutucu detayları buna göre hesaplanır.",
      },
    ],
    process: [
      { title: "Keşif ve tespit", text: "Çatıya çıkılarak hasar tespiti ve fotoğraflı rapor." },
      { title: "Teklif", text: "Aktarma ve komple yenileme seçeneklerinin ayrı fiyatlandırılması." },
      { title: "Söküm", text: "Mevcut örtünün kontrollü sökümü ve moloz tahliyesi." },
      { title: "İmalat", text: "Karkas onarımı/imalatı, su yalıtım örtüsü ve kaplama." },
      { title: "Detaylar", text: "Mahya, baca dibi, dere-oluk ve kenar bitişleri." },
      { title: "Su testi", text: "Teslim öncesi kontrollü su testi ve alan temizliği." },
    ],
    faqs: [
      {
        q: "Çatı aktarma ne kadar sürer?",
        a: "Ortalama bir müstakil ev çatısında aktarma işlemi hava koşulları uygunsa 3-6 gün sürer. Apartman çatılarında metrekareye ve ulaşım şartlarına göre süre değişir.",
      },
      {
        q: "Kışın çatı tamiri yapılır mı?",
        a: "Acil akıntılarda geçici müdahale her mevsim yapılır. Ancak aktarma ve örtü yenileme gibi işler için kuru ve rüzgârsız hava gerekir; kar ve sürekli yağış altında kalıcı uygulama sağlıklı olmaz.",
      },
      {
        q: "Çatıya yalıtım yapmak ısınma faturasını düşürür mü?",
        a: "Evet. Isının önemli bir bölümü çatıdan kaybolur. Çatı arası döşemesine veya eğimli yüzeye uygulanan taşyünü/cam yünü yalıtım, kışın ısı kaybını, yazın ise üst kat dairelerdeki aşırı ısınmayı belirgin şekilde azaltır.",
      },
    ],
  },
  {
    slug: "dam-izolasyonu",
    title: "Dam İzolasyonu ve Su Yalıtımı",
    short:
      "Teras ve dam çatılarda membran, likit ve sürme su yalıtımı ile kalıcı sızıntı çözümü.",
    metaTitle: "Dam İzolasyonu ve Su Yalıtımı – Adana, Mersin",
    metaDescription:
      "Dam izolasyonu, teras çatı su yalıtımı, membran ve likit izolasyon uygulamaları. Adana, Mersin, Niğde, Aksaray'da garantili su yalıtımı ve sızıntı tamiri.",
    keywords: [
      "dam izolasyonu adana",
      "su yalıtımı mersin",
      "teras izolasyon",
      "membran izolasyon",
      "çatı su kaçağı",
    ],
    icon: "Droplets",
    image: images.hizmet["dam-izolasyonu"],
    accent: "sky",
    intro:
      "Düz dam ve teras çatılarda su, eğimin yetersiz kaldığı noktalarda birikir ve en küçük çatlaktan betona işler. Zamanla donatıyı paslandırıp tavanda kabarma ve dökülmeye yol açar. Dam izolasyonu, bu süreci baştan durduran ve binanın ömrünü uzatan en kritik yatırımlardan biridir.",
    features: [
      "Bitümlü membran (şaloma ile tam yapışık) uygulaması",
      "Poliüretan ve akrilik esaslı likit / sürme izolasyon",
      "Eğim betonu ve su toplama (süzgeç) düzenlemesi",
      "Parapet, baca dibi ve gider detaylarının sızdırmaz çözümü",
      "Isı yalıtımı ile birlikte ters teras uygulaması",
      "Uygulama sonrası su testi ve yazılı garanti",
    ],
    sections: [
      {
        heading: "Doğru yöntemi seçmek",
        body: "Her dama aynı malzeme uygulanmaz. Üzerinde yürünen, şilte serilen teraslarda mekanik dayanımı yüksek membran ve koruma şapı; sadece su geçirmezliğin önemli olduğu dam çatılarda ise likit sistemler daha avantajlıdır. Eski üzerine eski eklemek yerine, mevcut katmanın durumu kontrol edilir; kabarmış, suyla doymuş eski örtü mutlaka sökülür.",
      },
      {
        heading: "Adana ve Mersin'in sağanakları",
        body: "Çukurova'da yağış yıl içine yayılmaz; kısa sürede çok yüksek debiyle gelir. Bu nedenle yalnızca yüzeyin su geçirmez olması yetmez, suyun hızlıca tahliye edilmesi gerekir. Süzgeç kesitlerinin büyütülmesi, parapet diplerinin pahlanması ve en az %2 eğim verilmesi, uygulamanın kalıcılığını belirleyen asıl detaylardır.",
      },
      {
        heading: "Isı yalıtımıyla birlikte düşünmek",
        body: "Dam izolasyonu yapılırken aynı anda ısı yalıtımı serilmesi, ayrı ayrı yapılan iki uygulamaya göre hem daha ucuz hem daha verimlidir. Özellikle en üst kat dairelerinde yazın sıcaktan, kışın soğuktan şikâyet varsa ters teras detayı öneriyoruz.",
      },
    ],
    process: [
      { title: "Keşif", text: "Mevcut katman, eğim ve gider kontrolü, nem ölçümü." },
      { title: "Hazırlık", text: "Eski bozuk örtünün sökümü, yüzey temizliği ve onarımı." },
      { title: "Eğim ve astar", text: "Gerekiyorsa eğim betonu, ardından bitüm astar." },
      { title: "Yalıtım", text: "Membran kaynatma veya likit malzemenin kat kat uygulanması." },
      { title: "Detaylar", text: "Parapet, süzgeç ve baca diplerinde ek güvenlik katmanı." },
      { title: "Su testi", text: "48 saat su tutma testi, ardından teslim ve garanti." },
    ],
    faqs: [
      {
        q: "Dam izolasyonu kaç yıl dayanır?",
        a: "Doğru hazırlanmış yüzeye, uygun kalınlıkta ve kaliteli malzemeyle yapılan membran uygulaması tipik olarak 10-15 yıl, üzeri korunan sistemlerde daha uzun süre hizmet verir. Likit sistemlerde periyodik tazeleme gerekebilir.",
      },
      {
        q: "Tavanda leke var, komple izolasyon şart mı?",
        a: "Her zaman değil. Sorun tek bir gider dibi, parapet çatlağı veya baca detayından kaynaklanıyorsa noktasal onarım yeterli olabilir. Ancak örtü yaşlanmış ve birçok noktada kabarma varsa yamalama ekonomik olmaz; keşifte bu ayrımı net söylüyoruz.",
      },
      {
        q: "Uygulama sırasında evde oturulabilir mi?",
        a: "Evet, işlem çatıda yapıldığı için daire kullanımı devam eder. Bitüm kokusu uygulama günlerinde hissedilebilir, bu nedenle pencerelerin kapalı tutulmasını öneriyoruz.",
      },
    ],
  },
  {
    slug: "isi-yalitimi-mantolama",
    title: "Isı Yalıtımı ve Dış Cephe Mantolama",
    short:
      "Taşyünü ve EPS ile dış cephe mantolama, ısı köprüsü çözümleri ve yakıt tasarrufu.",
    metaTitle: "Isı Yalıtımı ve Dış Cephe Mantolama – Niğde",
    metaDescription:
      "Dış cephe mantolama, taşyünü ve EPS ısı yalıtımı uygulamaları. Niğde ve Aksaray'ın sert kışına, Adana ve Mersin'in yaz sıcağına özel çözümler. Ücretsiz keşif.",
    keywords: [
      "mantolama adana",
      "ısı yalıtımı niğde",
      "dış cephe mantolama aksaray",
      "taşyünü mantolama",
      "ısı yalıtımı mersin",
    ],
    icon: "ThermometerSnowflake",
    image: images.hizmet["isi-yalitimi-mantolama"],
    accent: "emerald",
    intro:
      "Mantolama, binanın dış kabuğunu yalıtım levhalarıyla sararak ısının kışın dışarı kaçmasını, yazın içeri girmesini engeller. Doğru uygulandığında ısıtma-soğutma giderlerinde belirgin düşüş sağlar; ayrıca duvar yüzey sıcaklığını dengeleyerek küf ve yoğuşma problemini ortadan kaldırır.",
    features: [
      "EPS (karbonlu/beyaz) ve taşyünü levha seçenekleri",
      "Bölgeye göre kalınlık hesabı (TS 825 mantığıyla)",
      "Dübelli ve yapıştırıcılı çift güvenlikli montaj",
      "Donatı filesi, köşe profili ve denizlik detayları",
      "Dekoratif son kat (mineral / silikonlu) kaplama",
      "Balkon, kolon ve kiriş ısı köprülerinin kesilmesi",
    ],
    sections: [
      {
        heading: "Hangi malzeme, nerede?",
        body: "Taşyünü yanmaz sınıfta olması ve nefes alabilmesiyle öne çıkar; özellikle yüksek katlı binalarda ve yangın güvenliğinin öncelikli olduğu yerlerde tercih edilir. EPS ise daha ekonomik ve hafiftir, müstakil ev ve düşük katlı yapılarda yaygın kullanılır. Karar verirken bina yüksekliği, bütçe ve cephe yönü birlikte değerlendirilir.",
      },
      {
        heading: "Sıcak iklimde mantolama işe yarar mı?",
        body: "Yaygın bir yanlış, mantolamanın sadece soğuk bölgeler için olduğudur. Adana ve Mersin'de asıl kazanç kliması giderlerindedir: güneş gören batı ve güney cepheler mantolandığında iç mekâna geçen ısı ciddi oranda azalır, klima daha az çalışır. Niğde ve Aksaray'da ise kazanç doğrudan doğalgaz/kömür tüketiminde görülür.",
      },
      {
        heading: "Uygulamanın kalitesini belirleyen detaylar",
        body: "Mantolamada hata genellikle levhada değil, detayda yapılır. Yapıştırıcının levha kenarlarından çerçeve şeklinde sürülmemesi, dübel sayısının eksik olması, köşelerde şaşırtmalı dizilim yapılmaması, denizlik ve pencere kenarlarında su kesici detayın atlanması, birkaç yıl içinde çatlak ve kabarma olarak geri döner. Biz bu detayların her birini uygulama kontrol listesiyle takip ediyoruz.",
      },
    ],
    process: [
      { title: "Cephe keşfi", text: "Metraj, mevcut sıva durumu ve iskele planı." },
      { title: "Malzeme kararı", text: "Kalınlık ve levha tipinin bölgeye göre seçimi." },
      { title: "Yüzey hazırlığı", text: "Kabaran sıvaların sökümü, temizlik, gerekirse astar." },
      { title: "Levha montajı", text: "Yapıştırma, dübelleme ve köşe profilleri." },
      { title: "File ve sıva", text: "Donatı filesi, iki kat yalıtım sıvası." },
      { title: "Son kat", text: "Dekoratif kaplama ve iskele sökümü, temizlik." },
    ],
    faqs: [
      {
        q: "Mantolama ne kadar tasarruf sağlar?",
        a: "Binanın mevcut durumuna, kalınlığa ve kullanım alışkanlığına göre değişmekle birlikte, yalıtımsız bir binada ısıtma giderlerinde kayda değer bir düşüş görülür. Tasarruf oranı için keşif öncesinde kesin rakam vermek doğru olmaz; mevcut tüketiminizi inceleyerek gerçekçi bir öngörü paylaşıyoruz.",
      },
      {
        q: "Tek daire mantolanabilir mi?",
        a: "Teknik olarak mümkündür ancak verimi sınırlıdır; komşu dairelerden ısı köprüsü devam eder. Bina geneli yapılamıyorsa en azından dış cepheye bakan tüm duvarların birlikte yapılması önerilir.",
      },
      {
        q: "Mantolama cepheyi nemlendirir mi?",
        a: "Doğru malzeme ve kalınlık seçilirse hayır; aksine duvarın iç yüzey sıcaklığı yükseldiği için yoğuşma ve küf azalır. Nem sorunu genellikle yetersiz kalınlık veya nefes almayan yanlış katman kombinasyonundan kaynaklanır.",
      },
    ],
  },
  {
    slug: "alcipan-asma-tavan",
    title: "Alçıpan ve Asma Tavan Sistemleri",
    short:
      "Gizli ışıklı asma tavan, bölme duvar, TV ünitesi nişi ve dekoratif alçıpan uygulamaları.",
    metaTitle: "Alçıpan ve Asma Tavan Sistemleri",
    metaDescription:
      "Alçıpan asma tavan, gizli LED aydınlatmalı tavan, alçıpan bölme duvar ve dekoratif niş uygulamaları. Adana, Mersin, Niğde, Aksaray'da temiz işçilik.",
    keywords: [
      "alçıpan adana",
      "asma tavan mersin",
      "alçıpan ustası niğde",
      "gizli ışık asma tavan",
      "alçıpan bölme duvar",
    ],
    icon: "LayoutGrid",
    image: images.hizmet["alcipan-asma-tavan"],
    accent: "violet",
    intro:
      "Alçıpan, mekânı hızlı ve temiz şekilde yeniden biçimlendirmenin en pratik yoludur. Asma tavanla hem dağınık tesisat ve kaba tavan gizlenir hem de gizli aydınlatmayla mekâna derinlik kazandırılır. Bölme duvar uygulamalarıyla kırıp dökmeden yeni oda, giyinme alanı veya ofis bölmesi oluşturulabilir.",
    features: [
      "Gizli LED bantlı kademeli asma tavan tasarımları",
      "Spot ve avize altyapısının tavan içinde çözülmesi",
      "Alçıpan bölme duvar ve ses yalıtımlı duvar sistemleri",
      "TV ünitesi nişi, raf ve dekoratif duvar panelleri",
      "Islak hacimler için yeşil (neme dayanıklı) alçıpan",
      "Derz, file bandı ve saten alçı ile pürüzsüz bitiş",
    ],
    sections: [
      {
        heading: "Aydınlatmayı tavanla birlikte tasarlamak",
        body: "Asma tavanın en büyük avantajı, aydınlatmanın mobilya yerleşimiyle uyumlu kurgulanabilmesidir. Oturma grubunun üzerine denk gelen gizli ışık bandı, mutfak tezgâhını aydınlatan spot hattı ve koridorda yönlendirici ışık; mekânı hem daha ferah hem daha kullanışlı yapar. Bu yüzden tavan projesine başlamadan önce mobilya planınızı birlikte konuşuyoruz.",
      },
      {
        heading: "Islak hacim ve ses detayları",
        body: "Banyo, mutfak gibi nemli alanlarda standart alçıpan yerine neme dayanıklı levha kullanılır. Yatak odası veya ofis bölmelerinde ise profil arasına serilen taşyünü, komşu hacimler arasındaki ses geçişini belirgin şekilde azaltır. Bu detaylar görünmez ama kullanım konforunu doğrudan belirler.",
      },
      {
        heading: "Çatlamayan alçıpan nasıl olur?",
        body: "Alçıpanda çatlak çoğunlukla taşıyıcı profil aralığının fazla açılmasından, askı çubuklarının yetersizliğinden veya derzlerde file bandı atlanmasından kaynaklanır. Doğru aralıkta profil, her derzde file bandı ve iki-üç kat derz dolgusu ile yıllarca çatlamayan bir yüzey elde edilir.",
      },
    ],
    process: [
      { title: "Ölçü ve tasarım", text: "Mekân ölçüsü, tavan kotu ve aydınlatma planı." },
      { title: "Profil montajı", text: "Askı, taşıyıcı ve C profillerin terazide kurulumu." },
      { title: "Tesisat", text: "Elektrik hatlarının ve spot kutularının yerleştirilmesi." },
      { title: "Levha kaplama", text: "Alçıpan levhaların vidalanması, kenar detayları." },
      { title: "Derz ve saten", text: "File bandı, derz dolgu ve saten alçı ile bitiş." },
      { title: "Teslim", text: "Zımpara, toz temizliği ve boyaya hazır teslim." },
    ],
    faqs: [
      {
        q: "Asma tavan tavan yüksekliğini çok düşürür mü?",
        a: "Düz bir asma tavan genellikle 5-10 cm, gizli ışıklı kademeli uygulamalar ise kenarlarda 10-15 cm kot kaybettirir. Orta bölümün yüksek bırakıldığı tasarımlarla mekânda yükseklik hissi korunabilir.",
      },
      {
        q: "Alçıpan bölme duvar sağlam mıdır?",
        a: "Doğru profil ve çift kat levhayla yapıldığında günlük kullanım için fazlasıyla sağlamdır. Televizyon, raf veya dolap asılacak noktalara önceden ahşap veya sac takviye konulması gerekir; bu planlamayı montaj öncesinde yapıyoruz.",
      },
      {
        q: "İşlem evde çok toz yapar mı?",
        a: "En tozlu aşama zımparadır. Alanı naylonla izole ediyor, mümkün olduğunca tozsuz zımpara yöntemi kullanıyor ve iş bitiminde alanı süpürüp teslim ediyoruz.",
      },
    ],
  },
  {
    slug: "alci-siva",
    title: "Alçı ve Sıva İşleri",
    short:
      "Kaba sıva, ince sıva, saten alçı ve köşe profili ile pürüzsüz, uzun ömürlü duvar yüzeyleri.",
    metaTitle: "Alçı ve Sıva İşleri – Adana, Mersin, Niğde",
    metaDescription:
      "Kaba sıva, ince sıva, saten alçı, makine sıva ve köşe profili uygulamaları. Adana, Mersin, Niğde ve Aksaray'da düzgün ve çatlaksız duvar işçiliği.",
    keywords: [
      "alçı sıva adana",
      "saten alçı mersin",
      "sıva ustası niğde",
      "makine sıva aksaray",
      "duvar sıva",
    ],
    icon: "Layers",
    image: images.hizmet["alci-siva"],
    accent: "orange",
    intro:
      "Boyanın görüntüsü, altındaki sıvanın kalitesi kadardır. Dalgalı, terazisi bozuk veya tozuyan bir yüzeye yapılan en pahalı boya bile kısa sürede kusurlu görünür. Hacem-Al olarak kaba sıvadan saten alçıya kadar tüm aşamaları terazi ve mastar disiplinine uygun yapıyoruz.",
    features: [
      "Kaba sıva (çimento esaslı) ve makine sıva uygulaması",
      "İç mekânda alçı sıva ve saten alçı",
      "Köşe (korner) profili ile keskin ve darbeye dayanıklı köşeler",
      "Terazi ve mastarlı düzgün yüzey garantisi",
      "Eski dökülen sıvaların sökümü ve onarımı",
      "Boya öncesi astar ve yüzey hazırlığı",
    ],
    sections: [
      {
        heading: "Kaba sıva mı, alçı sıva mı?",
        body: "Dış cephe ve ıslak hacimlerde çimento esaslı kaba sıva kullanılır; suya ve dona dayanıklıdır. İç mekân duvar ve tavanlarında ise alçı sıva daha hızlı uygulanır, daha pürüzsüz yüzey verir ve nefes alır. Islak hacimlerde alçı kullanılmaması, dış cephede ise alçının asla tercih edilmemesi gerekir.",
      },
      {
        heading: "Saten alçı neden önemli?",
        body: "Saten alçı, yüzeyi boyaya hazır hale getiren son kattır. Doğru uygulandığında duvar ayna gibi düzleşir ve boyanın sarfiyatı azalır. Kalınlığın gereğinden fazla atılması veya kurumadan üzerine boya yapılması ise kabarma ve soyulmaya yol açar; bu yüzden kuruma sürelerine uyuyoruz.",
      },
      {
        heading: "Çatlakların sebebi",
        body: "Sıvada çatlak çoğunlukla farklı malzemelerin birleşim yerlerinde (tuğla-beton geçişi), hızlı kuruma veya kalın tek kat uygulamadan kaynaklanır. Birleşim noktalarına file serilmesi, sıvanın kat kat ve kontrollü kurutulması bu riski büyük ölçüde ortadan kaldırır.",
      },
    ],
    process: [
      { title: "Yüzey kontrolü", text: "Mevcut sıvanın sağlamlık ve terazi kontrolü." },
      { title: "Hazırlık", text: "Bozuk bölümlerin sökümü, tozdan arındırma, astar." },
      { title: "Mastar ve köşe", text: "Alçı mastar çekilmesi ve köşe profillerinin montajı." },
      { title: "Kaba kat", text: "Sıva veya alçı sıvanın mastarla yüzeye çekilmesi." },
      { title: "Saten", text: "İnce saten alçı katı ve perdah." },
      { title: "Zımpara", text: "Kuruma sonrası zımpara ve boyaya hazır teslim." },
    ],
    faqs: [
      {
        q: "Sıva kaç günde kurur?",
        a: "Alçı sıva mevsim ve havalandırmaya göre genellikle 3-7 günde boya alabilecek kuruluğa gelir. Kalın uygulanmış kaba sıvada bu süre 2-3 haftayı bulabilir. Kurumadan boya yapmak kabarmaya yol açar.",
      },
      {
        q: "Eski sıvanın üzerine yapılabilir mi?",
        a: "Mevcut sıva sağlam, tozumuyor ve terazisi kabul edilebilir durumdaysa uygun astar sonrası üzerine saten çekilebilir. Boşluk veren, elle vurulduğunda davul sesi gelen bölümler mutlaka sökülmelidir.",
      },
      {
        q: "Makine sıva daha mı iyi?",
        a: "Geniş metrajlarda makine sıva hem daha hızlıdır hem de homojen karışım sayesinde daha düzgün sonuç verir. Küçük alan ve tadilat işlerinde ise el sıvası pratik kalır.",
      },
    ],
  },
  {
    slug: "boya-badana",
    title: "İç ve Dış Cephe Boya Badana",
    short:
      "Silinebilir iç cephe boyaları, dekoratif duvar uygulamaları ve dış cephe boyası.",
    metaTitle: "Boya Badana ve Dış Cephe Boyası – Adana",
    metaDescription:
      "İç cephe boya badana, silinebilir boya, dekoratif duvar uygulamaları ve dış cephe boyası. Adana, Mersin, Niğde, Aksaray'da temiz ve hızlı boya işçiliği.",
    keywords: [
      "boya badana adana",
      "boyacı mersin",
      "dış cephe boyası niğde",
      "iç cephe boya aksaray",
      "dekoratif boya",
    ],
    icon: "Paintbrush",
    image: images.hizmet["boya-badana"],
    accent: "violet",
    intro:
      "Boya, bir mekânı en hızlı ve en ekonomik şekilde yenileyen iştir; ancak kalıcılığı tamamen hazırlığa bağlıdır. Çatlak dolgusu, zımpara, astar ve doğru boya seçimi atlandığında en pahalı ürün bile bir iki yıl içinde soluklaşır veya soyulur.",
    features: [
      "Silinebilir ve leke tutmayan iç cephe boyaları",
      "Tavan boyası ve saten üstü son kat uygulamaları",
      "Dekoratif efektli duvar ve aksan duvar çalışmaları",
      "Güneş ve yağmura dayanıklı dış cephe boyası",
      "Çatlak dolgusu, zımpara ve astar dahil tam hazırlık",
      "Mobilya ve zemin koruma, iş sonu detaylı temizlik",
    ],
    sections: [
      {
        heading: "Renk seçiminde bölgeyi hesaba katmak",
        body: "Çukurova'nın güçlü güneşi altında koyu ve doygun dış cephe renkleri daha hızlı solar; UV dayanımı yüksek, silikon esaslı ürünler tercih edilmelidir. İç mekânda ise kuzeye bakan odalarda sıcak beyazlar, güney cephede daha nötr tonlar mekânı dengeler. Renk kartelasından seçim yaparken duvara küçük bir deneme yapılmasını öneriyoruz; renk, ışığa göre kartelada göründüğünden farklı çıkabilir.",
      },
      {
        heading: "Dış cephe boyasından önce",
        body: "Dış cephede boyadan önce yüzeydeki yosun, tuzlanma ve kabaran eski boyanın temizlenmesi gerekir. Çatlaklar elastik dolgu ile kapatılmadan boya yapılırsa, ilk kıştan sonra çatlaklar yeniden görünür hale gelir. Mantolama yapılacaksa boya en sona bırakılmalıdır.",
      },
      {
        heading: "Evde yaşarken boya yapılır mı?",
        body: "Yapılır. Odaları sırayla alıp, mobilyaları toplayıp örterek ilerliyoruz. Düşük kokulu su bazlı ürünler sayesinde uygulama sonrası kısa sürede oda kullanılabilir hale gelir. Çalışma planını, evdeki yaşam düzeninizi bozmayacak şekilde birlikte kuruyoruz.",
      },
    ],
    process: [
      { title: "Koruma", text: "Mobilya, zemin, priz ve kapıların örtülmesi." },
      { title: "Hazırlık", text: "Çatlak dolgusu, alçı tamiri ve zımpara." },
      { title: "Astar", text: "Yüzeye uygun astarın uygulanması." },
      { title: "Son kat", text: "En az iki kat boya, kenar kesme işçiliği." },
      { title: "Kontrol", text: "Işık altında kontrol ve rötuşlar." },
      { title: "Temizlik", text: "Örtülerin kaldırılması ve alanın temiz teslimi." },
    ],
    faqs: [
      {
        q: "Boya kaç kat yapılmalı?",
        a: "Açık renk üzerine açık renkte genellikle iki kat yeterlidir. Koyu rengin üzerini kapatırken veya yoğun pigmentli renklerde üç kat gerekebilir. Tek kat uygulama kısa sürede fark edilen alacalanma yapar.",
      },
      {
        q: "Boyadan sonra koku ne kadar sürer?",
        a: "Su bazlı iç cephe boyalarında koku genellikle 24-48 saat içinde kaybolur. İyi havalandırma bu süreyi belirgin şekilde kısaltır.",
      },
      {
        q: "Dış cephe boyası kaç yılda bir yenilenmeli?",
        a: "Kaliteli silikon esaslı ürünlerde ve doğru hazırlıkta 7-10 yıl beklenebilir. Güneşi dik alan cepheler daha erken yorulabilir.",
      },
    ],
  },
  {
    slug: "tadilat-anahtar-teslim",
    title: "Bina & Ev Tamiratı, Anahtar Teslim Tadilat",
    short:
      "Komple daire ve müstakil ev yenileme: fayans, parke, mutfak-banyo, elektrik-su dahil tek muhatap.",
    metaTitle: "Anahtar Teslim Tadilat ve Ev Tamiratı",
    metaDescription:
      "Komple daire tadilatı, mutfak ve banyo yenileme, fayans, parke, elektrik-su tesisatı. Adana, Mersin, Niğde ve Aksaray'da anahtar teslim tadilat hizmeti.",
    keywords: [
      "tadilat adana",
      "ev tadilatı mersin",
      "anahtar teslim tadilat niğde",
      "banyo yenileme aksaray",
      "daire tadilatı",
    ],
    icon: "Wrench",
    image: images.hizmet["tadilat-anahtar-teslim"],
    accent: "orange",
    intro:
      "Tadilatın en yorucu tarafı işin kendisi değil, koordinasyondur: sıvacı, elektrikçi, su tesisatçısı, fayansçı ve boyacının doğru sırayla gelmesi gerekir. Hacem-Al anahtar teslim tadilatta tek muhatap olur; iş programını kurar, ekipleri sıraya sokar ve çıkan sürprizleri size tek kanaldan iletir.",
    features: [
      "Komple daire, müstakil ev ve iş yeri yenileme",
      "Mutfak ve banyo komple yenileme",
      "Fayans, seramik, parke ve zemin kaplama",
      "Elektrik ve su tesisatı yenileme",
      "Kapı, pencere ve dolap montaj koordinasyonu",
      "Yazılı iş programı ve kalem kalem maliyet dökümü",
    ],
    sections: [
      {
        heading: "Tadilatta sürpriz maliyet nasıl önlenir?",
        body: "Sürprizlerin çoğu, keşif sırasında duvar arkası ve zemin altının görülememesinden doğar. Bu yüzden teklifimizde 'olası riskler' başlığı açar, eski tesisat, çürük zemin veya taşıyıcı olmayan sanılan duvar gibi durumlarda devreye girecek maliyetleri önceden yazarız. Böylece iş ortasında gelen her kalem yeni bir pazarlık konusu olmaz.",
      },
      {
        heading: "Doğru sıralama",
        body: "Tadilatta sıra şaşarsa iş iki kere yapılır. Önce söküm ve moloz tahliyesi, ardından kaba tesisat (su-elektrik), sonra sıva ve şap, sonra fayans ve zemin, ardından alçıpan-saten, en son boya ve montajlar. Bu disiplin hem süreyi kısaltır hem de yeni yapılan yüzeylerin zarar görmesini engeller.",
      },
      {
        heading: "Oturulan evde tadilat",
        body: "Mümkün olduğunca bölüm bölüm ilerliyoruz: önce banyo, sonra mutfak gibi. Toz bariyeri kuruyor, su ve elektriği mümkün olan en kısa süre kesiyoruz. Kiracılı veya uzaktan yönetilen dairelerde ise ilerlemeyi fotoğraf ve kısa videolarla düzenli paylaşıyoruz.",
      },
    ],
    process: [
      { title: "Keşif", text: "Mekân ölçüsü, ihtiyaç listesi ve mevcut durum tespiti." },
      { title: "Teklif", text: "Kalem kalem maliyet, malzeme seçenekleri ve takvim." },
      { title: "Söküm", text: "Kontrollü söküm ve moloz tahliyesi." },
      { title: "Kaba işler", text: "Tesisat, sıva, şap ve su yalıtımı." },
      { title: "İnce işler", text: "Fayans, zemin, alçıpan, saten ve boya." },
      { title: "Montaj ve teslim", text: "Armatür, dolap, kapı montajı, temizlik, teslim." },
    ],
    faqs: [
      {
        q: "Komple daire tadilatı ne kadar sürer?",
        a: "Ortalama 100-120 m² bir dairede kapsamlı tadilat, malzeme temini aksamazsa 3-6 hafta arasında tamamlanır. Sadece banyo veya sadece mutfak yenileme 7-15 gün sürer.",
      },
      {
        q: "Malzemeyi siz mi alıyorsunuz?",
        a: "İki şekilde de çalışıyoruz. Malzemeyi siz seçip alabilir, ya da bizim önerdiğimiz markalardan tedarik etmemizi isteyebilirsiniz. Her iki durumda da malzeme listesi ve fiyatı teklifte ayrı gösterilir.",
      },
      {
        q: "İş sonunda garanti veriyor musunuz?",
        a: "Evet. İşçilikten kaynaklanan kusurlar için yazılı garanti veriyoruz. Malzemelerin kendi üretici garantileri de ayrıca geçerlidir.",
      },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const serviceSlugs = services.map((s) => s.slug);
