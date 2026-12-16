import { images } from "./images";

export type HouseModel = {
  slug: string;
  name: string;
  area: number;
  rooms: string;
  type: "tek-katli" | "dubleks";
  typeLabel: string;
  duration: string;
  image: string;
  badge: string;
  summary: string;
  description: string;
  plan: { name: string; size: string }[];
  features: string[];
  suitableFor: string[];
};

export const models: HouseModel[] = [
  {
    slug: "50-m2-1-1-bag-evi",
    name: "1+1 Bağ Evi",
    area: 50,
    rooms: "1+1",
    type: "tek-katli",
    typeLabel: "Tek Katlı",
    duration: "7-9 gün",
    image: images.model["50-m2-1-1-bag-evi"],
    badge: "Ekonomik",
    summary:
      "Bağ, bahçe ve hafta sonu kullanımı için kompakt, hızlı kurulan ve düşük bütçeli giriş modeli.",
    description:
      "Arsanızda ilk adımı atmak için en pratik çözüm. Tek yatak odası, salon-mutfak birleşik yaşam alanı ve banyodan oluşan kompakt plan; bağ-bahçe işleri sırasında konaklama, hafta sonu kaçamağı ve emeklilik sonrası kısa süreli kullanımlar için tasarlandı. Küçük olması nakliye ve montajı kolaylaştırır, zor ulaşılan arsalarda bile sorunsuz kurulur.",
    plan: [
      { name: "Salon + Mutfak", size: "22 m²" },
      { name: "Yatak Odası", size: "12 m²" },
      { name: "Banyo + WC", size: "4 m²" },
      { name: "Veranda", size: "8 m²" },
      { name: "Hol / Giriş", size: "4 m²" },
    ],
    features: [
      "Galvaniz çelik karkas taşıyıcı sistem",
      "Duvar ve tavanda taşyünü yalıtım",
      "PVC çift cam doğrama",
      "Elektrik ve su tesisatı dahil",
      "Üstü kapalı veranda seçeneği",
    ],
    suitableFor: ["Bağ ve bahçe arsaları", "Hafta sonu kullanımı", "Küçük parseller"],
  },
  {
    slug: "75-m2-2-1-yayla-evi",
    name: "2+1 Yayla & Bağ Evi",
    area: 75,
    rooms: "2+1",
    type: "tek-katli",
    typeLabel: "Tek Katlı",
    duration: "10-12 gün",
    image: images.model["75-m2-2-1-yayla-evi"],
    badge: "En Çok Tercih Edilen",
    summary:
      "Pozantı, Tekir ve Çamlıyayla gibi yayla bölgeleri için geniş verandalı, kışa hazır model.",
    description:
      "En çok tercih edilen modelimiz. İki yatak odası, ferah bir salon ve geniş veranda ile hem yaz aylarında yaylada uzun süreli kalış hem de yıl boyu kullanım için yeterli. Yayla bölgelerinde gece sıcaklıklarının düşmesini hesaba katarak duvar ve tavan yalıtımı standarttan kalın uygulanır; sobalı veya kombili ısıtma altyapısı talebe göre hazırlanır.",
    plan: [
      { name: "Salon", size: "24 m²" },
      { name: "Mutfak", size: "10 m²" },
      { name: "Yatak Odası 1", size: "14 m²" },
      { name: "Yatak Odası 2", size: "11 m²" },
      { name: "Banyo + WC", size: "6 m²" },
      { name: "Veranda", size: "14 m²" },
    ],
    features: [
      "Yayla şartlarına göre kalınlaştırılmış taşyünü yalıtım",
      "Geniş üstü kapalı veranda",
      "Depreme dayanıklı hafif çelik karkas",
      "Kar yüküne uygun çatı eğimi",
      "Soba bacası veya kombi altyapısı",
      "Anahtar teslim: boya, banyo, mutfak dolabı dahil",
    ],
    suitableFor: ["Yayla arsaları", "Bağ evi", "Dört kişilik aile", "Dört mevsim kullanım"],
  },
  {
    slug: "90-m2-2-1-veranda",
    name: "2+1 Geniş Veranda",
    area: 90,
    rooms: "2+1",
    type: "tek-katli",
    typeLabel: "Tek Katlı",
    duration: "12-14 gün",
    image: images.model["90-m2-2-1-veranda"],
    badge: "Manzaralı Arsalar İçin",
    summary:
      "Yaşam alanının dışarı taştığı, L veranda ve geniş cam yüzeyli manzara odaklı plan.",
    description:
      "Manzaralı arsalar için tasarlanmış, iç mekânla dış mekânı birleştiren bir model. L biçimli geniş veranda ve salondaki büyük cam yüzey sayesinde oturma alanı pratikte iki katına çıkar. Güneş alan cephelerde saçak derinliği artırılarak yaz aylarında aşırı ısınma engellenir; kış aylarında ise alçalan güneş içeriyi ısıtır.",
    plan: [
      { name: "Salon", size: "30 m²" },
      { name: "Amerikan Mutfak", size: "12 m²" },
      { name: "Yatak Odası 1", size: "15 m²" },
      { name: "Yatak Odası 2", size: "12 m²" },
      { name: "Banyo + WC", size: "7 m²" },
      { name: "L Veranda", size: "22 m²" },
    ],
    features: [
      "L biçimli geniş veranda",
      "Salonda geniş cam yüzey ve manzara açıklığı",
      "Derin saçak ile güneş kontrolü",
      "Amerikan mutfak düzeni",
      "Taşyünü yalıtım ve çift cam doğrama",
    ],
    suitableFor: ["Manzaralı araziler", "Yayla ve göl kenarı", "Misafir ağırlayan aileler"],
  },
  {
    slug: "105-m2-3-1-aile-evi",
    name: "3+1 Modern Aile Evi",
    area: 105,
    rooms: "3+1",
    type: "tek-katli",
    typeLabel: "Tek Katlı",
    duration: "14-16 gün",
    image: images.model["105-m2-3-1-aile-evi"],
    badge: "Dört Mevsim",
    summary:
      "Tarsus, Erdemli ve Niğde-Bor hattı için güçlendirilmiş çatı ve çift kat duvar yalıtımlı aile konutu.",
    description:
      "Kalabalık aileler için tasarlanmış, kalıcı ikamet amaçlı model. Üç yatak odası, ayrı mutfak ve ferah bir salonla şehir dışındaki müstakil yaşamı tam karşılar. Niğde ve Aksaray gibi kışı sert bölgelerde çift kat duvar yalıtımı ve kar yüküne göre hesaplanmış çatı ile; Mersin ve Adana'da ise çatı üstü ısı kontrolü ve gölgeleme detaylarıyla uygulanır.",
    plan: [
      { name: "Salon", size: "28 m²" },
      { name: "Mutfak", size: "12 m²" },
      { name: "Ebeveyn Yatak Odası", size: "16 m²" },
      { name: "Yatak Odası 2", size: "12 m²" },
      { name: "Yatak Odası 3", size: "11 m²" },
      { name: "Banyo", size: "6 m²" },
      { name: "WC", size: "3 m²" },
      { name: "Hol + Veranda", size: "17 m²" },
    ],
    features: [
      "Çift kat duvar yalıtımı seçeneği",
      "Kar yüküne dayanıklı güçlendirilmiş çatı",
      "Ayrı banyo ve WC",
      "Kombi ve yerden ısıtma altyapısı seçeneği",
      "Anahtar teslim iç dekorasyon",
      "Ebeveyn banyolu seçenek",
    ],
    suitableFor: ["Kalıcı ikamet", "Kalabalık aileler", "Soğuk iklim bölgeleri"],
  },
  {
    slug: "140-m2-4-1-dubleks-villa",
    name: "4+1 Dubleks Villa",
    area: 140,
    rooms: "4+1",
    type: "dubleks",
    typeLabel: "Dubleks",
    duration: "20-25 gün",
    image: images.model["140-m2-4-1-dubleks-villa"],
    badge: "Lüks Seri",
    summary:
      "Dış cephe mantolamalı, asma tavan dekorasyonlu, teraslı iki katlı prefabrik villa.",
    description:
      "Müstakil lüks yaşam arayanlar için iki katlı villa modeli. Alt katta salon, mutfak, misafir WC ve bir oda; üst katta üç yatak odası, banyo ve teras yer alır. Betonarme villa görünümünü ve konforunu, prefabrik sistemin hızı ve maliyet öngörülebilirliğiyle birleştirir. Dış cephede mantolama ve dekoratif kaplama, iç mekânda gizli ışıklı asma tavan standart olarak sunulur.",
    plan: [
      { name: "Salon (zemin)", size: "34 m²" },
      { name: "Mutfak (zemin)", size: "14 m²" },
      { name: "Oda / Çalışma (zemin)", size: "12 m²" },
      { name: "Misafir WC (zemin)", size: "3 m²" },
      { name: "Ebeveyn Odası (üst)", size: "18 m²" },
      { name: "Yatak Odası 2 (üst)", size: "13 m²" },
      { name: "Yatak Odası 3 (üst)", size: "12 m²" },
      { name: "Banyo (üst)", size: "7 m²" },
      { name: "Teras + Merdiven", size: "27 m²" },
    ],
    features: [
      "Dış cephe mantolama ve dekoratif kaplama",
      "Gizli LED aydınlatmalı asma tavan",
      "İç merdiven ve üst kat terası",
      "Ebeveyn banyolu üst kat düzeni",
      "Yerden ısıtma altyapısı seçeneği",
      "Anahtar teslim: mutfak, banyo, boya dahil",
    ],
    suitableFor: ["Müstakil lüks yaşam", "Şehir çevresi arsalar", "Geniş aileler"],
  },
  {
    slug: "180-m2-5-1-dubleks",
    name: "5+1 Dubleks Geniş Villa",
    area: 180,
    rooms: "5+1",
    type: "dubleks",
    typeLabel: "Dubleks",
    duration: "28-35 gün",
    image: images.model["180-m2-5-1-dubleks"],
    badge: "Geniş Aile",
    summary:
      "İki ebeveyn banyosu, geniş teras ve ayrı misafir bölümüyle büyük aileler için üst seri.",
    description:
      "Birden fazla kuşağın birlikte yaşadığı ya da sık misafir ağırlayan aileler için planlanmış en geniş modelimiz. Zemin katta ayrı bir yatak odası ve banyo, üst katta dört oda ile aile üyelerine bağımsız alanlar tanımlanır. Geniş salon ve iki ayrı terasla açık-kapalı yaşam dengelenir. Dış cephede mantolama, iç mekânda tam kapsamlı dekorasyon standart olarak dahildir.",
    plan: [
      { name: "Salon (zemin)", size: "42 m²" },
      { name: "Mutfak + Kiler (zemin)", size: "18 m²" },
      { name: "Misafir Odası (zemin)", size: "14 m²" },
      { name: "Banyo (zemin)", size: "6 m²" },
      { name: "Ebeveyn Suiti (üst)", size: "24 m²" },
      { name: "Yatak Odası 2-3-4 (üst)", size: "38 m²" },
      { name: "Banyo (üst)", size: "8 m²" },
      { name: "Teraslar + Hol", size: "30 m²" },
    ],
    features: [
      "Zemin katta bağımsız misafir odası ve banyo",
      "Ebeveyn suiti ve ikinci banyo",
      "İki ayrı teras",
      "Dış cephe mantolama dahil",
      "Tam kapsamlı iç dekorasyon",
      "Yerden ısıtma ve klima altyapısı",
    ],
    suitableFor: ["Geniş ve çok kuşaklı aileler", "Büyük parseller", "Kalıcı ikamet"],
  },
];

export const getModel = (slug: string) => models.find((m) => m.slug === slug);
export const modelSlugs = models.map((m) => m.slug);
