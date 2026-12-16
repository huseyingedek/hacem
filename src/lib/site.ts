export const site = {
  name: "Hacem-Al Prefabrik Yapı Dekorasyon",
  shortName: "Hacem-Al",
  legalName: "Hacem-Al Prefabrik Yapı Dekorasyon",
  url: "https://hacemalyapidekorasyon.com",
  domain: "hacemalyapidekorasyon.com",
  slogan: "Anahtar teslim prefabrik ev, çatı, izolasyon ve dekorasyon",
  description:
    "Adana, Mersin, Niğde ve Aksaray'da anahtar teslim prefabrik ev, çatı, dam izolasyonu, mantolama, alçıpan ve boya işleri. Ücretsiz yerinde keşif.",
  foundingYear: 2010,
  phones: [
    { label: "0530 239 66 78", tel: "+905302396678", wa: "905302396678", primary: true },
    { label: "0506 702 72 68", tel: "+905067027268", wa: "905067027268", primary: false },
  ],
  email: "info@hacemalyapidekorasyon.com",
  /**
   * Hizmet bölgesinde çalışan bir firma (service-area business) olduğumuz için
   * şemaya açık adres yazılmıyor; yalnızca merkez il/bölge belirtiliyor.
   * Firmanın müşteri kabul ettiği fiziki bir ofisi varsa buraya gerçek adresi
   * yazıp seo.tsx içindeki PostalAddress bloğuna streetAddress ekleyebilirsiniz.
   */
  address: {
    city: "Adana",
    region: "Adana",
    country: "TR",
  },
  /** Hizmet bölgesinin merkez noktası (Adana merkez) — ofis koordinatı değildir */
  geo: { lat: 37.0, lng: 35.3213 },
  hours: "Pazartesi - Cumartesi 08:00 - 20:00",
  social: {
    instagram: "",
    facebook: "",
    youtube: "",
  },
} as const;

export const primaryPhone = site.phones[0];

export const waLink = (text?: string, index = 0) =>
  `https://wa.me/${site.phones[index].wa}${
    text ? `?text=${encodeURIComponent(text)}` : ""
  }`;

export const defaultWaText =
  "Merhaba, Hacem-Al Prefabrik Yapı Dekorasyon hizmetleriniz hakkında bilgi ve fiyat teklifi almak istiyorum.";

export const nav = [
  { label: "Ana Sayfa", href: "/" },
  { label: "Hizmetlerimiz", href: "/hizmetlerimiz" },
  { label: "Prefabrik Evler", href: "/prefabrik-evler" },
  { label: "Hizmet Bölgeleri", href: "/hizmet-bolgeleri" },
  { label: "Hakkımızda", href: "/hakkimizda" },
  { label: "İletişim", href: "/iletisim" },
];
