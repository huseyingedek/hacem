import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { PageHero, SectionTitle } from "@/components/ui";
import Reveal, { Stagger, Item } from "@/components/Reveal";
import { RegionCard } from "@/components/Cards";
import CTABand from "@/components/CTABand";
import { regions } from "@/lib/regions";
import { images } from "@/lib/images";
import { pageMeta, JsonLd, breadcrumbLd, absUrl } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Hizmet Bölgeleri — Adana, Mersin, Niğde",
  description:
    "Adana, Mersin, Niğde ve Aksaray ilçelerinde prefabrik ev, çatı, izolasyon ve dekorasyon. Aynı hafta içinde yerinde ücretsiz ölçüm.",
  path: "/hizmet-bolgeleri",
  keywords: [
    "adana yapı dekorasyon",
    "mersin prefabrik",
    "niğde mantolama",
    "aksaray tadilat",
    "hizmet bölgeleri",
  ],
});

export default function BolgelerPage() {
  return (
    <>
      <PageHero
        eyebrow="Çukurova ve İç Anadolu hizmet ağımız"
        title="Hizmet bölgelerimiz"
        desc="Dört ilde kendi keşif ve montaj ekiplerimizle çalışıyoruz. Her bölgenin iklimi farklı olduğu için çözümü de bulunduğunuz yere göre kuruyoruz."
        crumbs={[{ label: "Hizmet Bölgeleri" }]}
        image={images.hero}
        imageAlt="Çukurova ve İç Anadolu'da prefabrik ev uygulaması"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-navy-100 bg-sand-50">
                <Image
                  src={images.harita}
                  alt="Adana, Mersin, Niğde ve Aksaray hizmet bölgeleri haritası"
                  width={1000}
                  height={760}
                  priority
                  className="h-auto w-full"
                />
              </div>
            </Reveal>
            <Stagger className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {regions.map((r) => (
                <Item key={r.slug}>
                  <RegionCard
                    slug={r.slug}
                    city={r.city}
                    tagline={r.tagline}
                    districts={r.districts}
                    example={`Örnek: ${r.exampleWork}`}
                  />
                </Item>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <section className="border-y border-navy-100 bg-sand-50 py-16 sm:py-20">
        <div className="container-x">
          <Reveal>
            <SectionTitle
              eyebrow="İlçe ilçe"
              title="Hangi ilçelere geliyoruz?"
              desc="Aşağıdaki ilçelerin tamamında keşif ve uygulama yapıyoruz. Listede göremediğiniz bir yer varsa telefonla teyit edebilirsiniz."
            />
          </Reveal>
          <Stagger className="mt-10 grid gap-6 sm:grid-cols-2">
            {regions.map((r) => (
              <Item key={r.slug}>
                <div className="h-full rounded-2xl border border-navy-100 bg-white p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="flex items-center gap-2 font-heading text-[20px] font-extrabold text-navy-900">
                      <MapPin className="h-5 w-5 text-brand-500" aria-hidden />
                      {r.city}
                    </h2>
                    <Link
                      href={`/hizmet-bolgeleri/${r.slug}`}
                      className="inline-flex items-center gap-1.5 text-[13px] font-bold text-brand-600 transition hover:gap-2.5"
                    >
                      Detay
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </Link>
                  </div>
                  <p className="mt-2 text-[13.5px] text-navy-500">{r.climate}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {r.districts.map((d) => (
                      <li
                        key={d}
                        className="rounded-lg bg-sand-100 px-2.5 py-1.5 text-[12.5px] font-semibold text-navy-700"
                      >
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      <CTABand />

      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Ana Sayfa", path: "/" },
            { name: "Hizmet Bölgeleri", path: "/hizmet-bolgeleri" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Hizmet bölgeleri",
            itemListElement: regions.map((r, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: r.city,
              url: absUrl(`/hizmet-bolgeleri/${r.slug}`),
            })),
          },
        ]}
      />
    </>
  );
}
