import { site } from "./site";
import { services } from "./services";
import type { Metadata } from "next";

export const absUrl = (path = "/") =>
  new URL(path, site.url).toString();

export function pageMeta({
  title,
  description,
  path,
  keywords,
  image = "/og-kapak.png",
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
}): Metadata {
  return {
    title,
    description,
    keywords,
    alternates: { canonical: absUrl(path) },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      url: absUrl(path),
      siteName: site.name,
      title,
      description,
      images: [{ url: absUrl(image), width: 1200, height: 630, alt: site.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absUrl(image)],
    },
  };
}

/** Hizmet verdiğimiz iller — hem şemada hem sayfalarda aynı liste kullanılır */
const CITIES = ["Adana", "Mersin", "Niğde", "Aksaray"] as const;

const areaServedLd = (cities: readonly string[] = CITIES) =>
  cities.map((name) => ({
    "@type": "AdministrativeArea",
    name,
    containedInPlace: { "@type": "Country", name: "Türkiye" },
  }));

/**
 * Firmanın ana varlığı. Tek bir @id altında tanımlanır; diğer şemalar
 * (Service, Product, ContactPage) bu @id'ye referans verir, bloğu tekrarlamaz.
 *
 * ÖNEMLİ: Buraya yalnızca sitede görünen ve doğrulanabilir bilgiler yazılır.
 * Puan/yorum (aggregateRating) uydurulmaz; gerçek yorum toplanmadan eklenmemeli.
 */
export const organizationLd = () => ({
  "@type": ["GeneralContractor", "HomeAndConstructionBusiness", "LocalBusiness"],
  "@id": absUrl("/#organization"),
  name: site.name,
  alternateName: site.shortName,
  url: site.url,
  image: absUrl("/og-kapak.png"),
  logo: {
    "@type": "ImageObject",
    "@id": absUrl("/#logo"),
    url: absUrl("/gorseller/logo.svg"),
    caption: site.name,
  },
  description: site.description,
  slogan: site.slogan,
  telephone: site.phones.map((p) => p.tel),
  email: site.email,
  priceRange: "₺₺",
  currenciesAccepted: "TRY",
  paymentAccepted: "Nakit, Havale/EFT",
  // Hizmet bölgesinde çalışan firma: açık adres yok, merkez il belirtiliyor.
  address: {
    "@type": "PostalAddress",
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    addressCountry: "TR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: site.geo.lat,
    longitude: site.geo.lng,
  },
  areaServed: areaServedLd(),
  contactPoint: site.phones.map((p, i) => ({
    "@type": "ContactPoint",
    telephone: p.tel,
    contactType: i === 0 ? "customer service" : "technical support",
    areaServed: "TR",
    availableLanguage: ["Turkish"],
  })),
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "20:00",
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Hizmetlerimiz",
    itemListElement: services.map((sv, i) => ({
      "@type": "Offer",
      position: i + 1,
      itemOffered: {
        "@type": "Service",
        "@id": absUrl(`/hizmetlerimiz/${sv.slug}#service`),
        name: sv.title,
        url: absUrl(`/hizmetlerimiz/${sv.slug}`),
      },
    })),
  },
  knowsAbout: [
    "Prefabrik ev",
    "Çatı tamiratı",
    "Dam izolasyonu",
    "Isı yalıtımı",
    "Mantolama",
    "Alçıpan",
    "Alçı sıva",
    "Boya badana",
    "Anahtar teslim tadilat",
  ],
  ...(Object.values(site.social).some(Boolean)
    ? { sameAs: Object.values(site.social).filter(Boolean) }
    : {}),
});

/**
 * Her sayfada basılan temel graf: site + firma.
 * Tekil bloklar yerine @graph kullanmak, şemaların birbirine @id ile
 * bağlanmasını ve tekrar etmemesini sağlar.
 */
export const siteLd = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": absUrl("/#website"),
      url: site.url,
      name: site.name,
      alternateName: site.shortName,
      description: site.description,
      inLanguage: "tr-TR",
      publisher: { "@id": absUrl("/#organization") },
    },
    organizationLd(),
  ],
});

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: absUrl(it.path),
  })),
});

export const faqLd = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const serviceLd = ({
  name,
  description,
  path,
  areaServed = [...CITIES],
  id,
}: {
  name: string;
  description: string;
  path: string;
  areaServed?: string[];
  id?: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": id ?? absUrl(`${path}#service`),
  name,
  description,
  serviceType: name,
  url: absUrl(path),
  provider: { "@id": absUrl("/#organization") },
  areaServed: areaServedLd(areaServed),
  availableChannel: {
    "@type": "ServiceChannel",
    serviceUrl: absUrl(path),
    servicePhone: { "@type": "ContactPoint", telephone: site.phones[0].tel },
  },
});

/**
 * Bölge sayfaları için: "şu ilde şu hizmet" kombinasyonlarını listeler.
 * Yerel aramalarda en güçlü sinyallerden biri budur.
 */
export const regionServicesLd = ({
  city,
  cityPath,
  items,
}: {
  city: string;
  cityPath: string;
  items: { title: string; slug: string; short: string }[];
}) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: `${city} hizmetlerimiz`,
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Service",
      "@id": absUrl(`${cityPath}#${it.slug}`),
      name: `${city} ${it.title}`,
      description: it.short,
      serviceType: it.title,
      url: absUrl(`/hizmetlerimiz/${it.slug}`),
      provider: { "@id": absUrl("/#organization") },
      areaServed: areaServedLd([city]),
    },
  })),
});

export function JsonLd({ data }: { data: object | object[] }) {
  const payload = Array.isArray(data) ? data : [data];
  return (
    <>
      {payload.map((d, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, "\\u003c") }}
        />
      ))}
    </>
  );
}
