export type GalleryItem = {
  id: string;
  title: string;
  category: string;
  city: string;
  image: string;
  description: string;
};

export const galleryCategories = [
  "Tümü",
  "Prefabrik Ev",
  "Çatı",
  "İzolasyon",
  "Dekorasyon",
  "Tadilat",
];

export const gallery: GalleryItem[] = [
  {
    id: "g1",
    title: "Pozantı 85 m² Yayla Evi",
    category: "Prefabrik Ev",
    city: "Adana",
    image: "/gorseller/galeri-prefabrik-1.svg",
    description:
      "Toros hattında, geniş verandalı tek katlı yayla evi. Kar yüküne göre hesaplanmış çatı ve kalınlaştırılmış taşyünü yalıtım.",
  },
  {
    id: "g2",
    title: "Tarsus 105 m² Aile Evi",
    category: "Prefabrik Ev",
    city: "Mersin",
    image: "/gorseller/galeri-prefabrik-2.svg",
    description:
      "Sahil hattında çift kat duvar yalıtımlı, üç yatak odalı kalıcı ikamet konutu.",
  },
  {
    id: "g3",
    title: "Ortaköy 140 m² Dubleks Villa",
    category: "Prefabrik Ev",
    city: "Aksaray",
    image: "/gorseller/galeri-prefabrik-3.svg",
    description:
      "Dış cephe mantolamalı, teraslı iki katlı villa. İç mekânda gizli ışıklı asma tavan uygulaması.",
  },
  {
    id: "g4",
    title: "Apartman Çatı Aktarma",
    category: "Çatı",
    city: "Niğde",
    image: "/gorseller/galeri-cati-1.svg",
    description:
      "Yaşlanmış kiremit örtünün sökümü, altlık ve su yalıtım örtüsünün yenilenmesi, dere-oluk değişimi.",
  },
  {
    id: "g5",
    title: "Çelik Makas Çatı İmalatı",
    category: "Çatı",
    city: "Aksaray",
    image: "/gorseller/galeri-cati-2.svg",
    description:
      "Rüzgâr emişine göre bağlantı sıklığı artırılmış, sandviç panel kaplamalı çelik çatı.",
  },
  {
    id: "g6",
    title: "Teras Membran İzolasyonu",
    category: "İzolasyon",
    city: "Adana",
    image: "/gorseller/galeri-izolasyon-1.svg",
    description:
      "Eski örtünün sökümü, eğim düzenlemesi ve şaloma ile tam yapışık bitümlü membran uygulaması.",
  },
  {
    id: "g7",
    title: "Dış Cephe Mantolama",
    category: "İzolasyon",
    city: "Niğde",
    image: "/gorseller/galeri-izolasyon-2.svg",
    description:
      "Taşyünü levha, donatı filesi ve dekoratif son kat ile tamamlanan bina geneli mantolama.",
  },
  {
    id: "g8",
    title: "Gizli Işıklı Asma Tavan",
    category: "Dekorasyon",
    city: "Mersin",
    image: "/gorseller/galeri-dekorasyon-1.svg",
    description:
      "Salon ve koridorda kademeli asma tavan, LED bant ve spot hattının tavan içinde çözümü.",
  },
  {
    id: "g9",
    title: "Saten Alçı ve Boya",
    category: "Dekorasyon",
    city: "Adana",
    image: "/gorseller/galeri-dekorasyon-2.svg",
    description:
      "Mastarlı alçı, saten perdah ve iki kat silinebilir iç cephe boyası ile yenilenen daire.",
  },
  {
    id: "g10",
    title: "Komple Daire Tadilatı",
    category: "Tadilat",
    city: "Adana",
    image: "/gorseller/galeri-tadilat-1.svg",
    description:
      "Söküm, tesisat yenileme, fayans, zemin, alçıpan ve boya dahil anahtar teslim daire yenileme.",
  },
  {
    id: "g11",
    title: "Banyo Yenileme",
    category: "Tadilat",
    city: "Mersin",
    image: "/gorseller/galeri-tadilat-2.svg",
    description:
      "Su yalıtımı yenilenmiş, seramik, vitrifiye ve armatür montajı tamamlanmış banyo.",
  },
  {
    id: "g12",
    title: "Mutfak Yenileme",
    category: "Tadilat",
    city: "Aksaray",
    image: "/gorseller/galeri-tadilat-3.svg",
    description:
      "Tezgâh, dolap, fayans ve aydınlatmanın birlikte planlandığı komple mutfak yenileme.",
  },
];
