import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero, SectionTitle } from "@/components/ui";
import Reveal, { Stagger, Item } from "@/components/Reveal";
import { ServiceCard } from "@/components/Cards";
import CTABand from "@/components/CTABand";
import FaqAccordion from "@/components/FaqAccordion";
import { services } from "@/lib/services";
import { regions } from "@/lib/regions";
import { generalFaqs } from "@/lib/faq";
import { pageMeta, JsonLd, breadcrumbLd, faqLd, absUrl } from "@/lib/seo";
import { images } from "@/lib/images";

export const metadata = pageMeta({
  title: "Hizmetlerimiz — Prefabrik Ev, Çatı, İzolasyon",
  description:
    "Prefabrik ev kurulumu, çatı tamiratı, dam izolasyonu, mantolama, alçıpan, sıva, boya ve anahtar teslim tadilat. Dört ilde tek ekiple.",
  path: "/hizmetlerimiz",
  keywords: [
    "yapı dekorasyon hizmetleri",
    "prefabrik ev",
    "çatı tamiratı",
    "dam izolasyonu",
    "mantolama",
    "alçıpan",
    "boya badana",
  ],
});

export default function HizmetlerPage() {
  return (
    <>
      <PageHero
        eyebrow="Uçtan uca yapı çözümleri"
        title="Hizmetlerimiz"
        desc="Arsanızda sıfırdan prefabrik ev kurulumundan, mevcut binanızın çatısına, izolasyonuna ve iç dekorasyonuna kadar tüm işler tek ekipten, tek muhatapla."
        crumbs={[{ label: "Hizmetlerimiz" }]}
        image={images.hizmet["tadilat-anahtar-teslim"]}
        imageAlt="Anahtar teslim yapı ve dekorasyon işleri"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="container-x">
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Item key={s.slug}>
                <ServiceCard s={s} index={i} />
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="border-y border-navy-100 bg-sand-50 py-16 sm:py-20">
        <div className="container-x">
          <Reveal>
            <SectionTitle
              eyebrow="Bölgeye göre öncelikler"
              title="Hangi şehirde hangi iş öne çıkıyor?"
              desc="Aynı hizmet her ilde aynı şekilde uygulanmaz. İklim, rakım ve yapı stoğu, hangi çözümün öncelikli olduğunu belirler."
            />
          </Reveal>
          <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {regions.map((r) => (
              <Item key={r.slug}>
                <div className="h-full rounded-2xl border border-navy-100 bg-white p-6">
                  <h3 className="font-heading text-[19px] font-extrabold text-navy-900">
                    {r.city}
                  </h3>
                  <p className="mt-1 text-[12.5px] font-semibold text-brand-600">{r.climate}</p>
                  <ul className="mt-4 space-y-2">
                    {r.focusServices.map((fs) => {
                      const s = services.find((x) => x.slug === fs);
                      if (!s) return null;
                      return (
                        <li key={fs}>
                          <Link
                            href={`/hizmetlerimiz/${s.slug}`}
                            className="flex items-start gap-2 text-[13.5px] font-medium text-navy-600 transition hover:text-brand-600"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden />
                            {s.title}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                  <Link
                    href={`/hizmet-bolgeleri/${r.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-bold text-navy-900 transition hover:text-brand-600"
                  >
                    {r.city} sayfası
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                </div>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-x max-w-4xl">
          <Reveal>
            <SectionTitle center eyebrow="Merak edilenler" title="Sık sorulan sorular" />
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mt-10">
              <FaqAccordion items={generalFaqs} defaultOpen={null} />
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand />

      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Ana Sayfa", path: "/" },
            { name: "Hizmetlerimiz", path: "/hizmetlerimiz" },
          ]),
          faqLd(generalFaqs),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Hizmetlerimiz",
            itemListElement: services.map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: s.title,
              url: absUrl(`/hizmetlerimiz/${s.slug}`),
            })),
          },
        ]}
      />
    </>
  );
}
