import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MapPin, Phone, MessageCircle, CheckCircle2 } from "lucide-react";
import { PageHero, SectionTitle, Badge } from "@/components/ui";
import Reveal, { Stagger, Item } from "@/components/Reveal";
import { ServiceCard, ModelCard } from "@/components/Cards";
import FaqAccordion from "@/components/FaqAccordion";
import ContactCard from "@/components/ContactCard";
import CTABand from "@/components/CTABand";
import { regions, getRegion } from "@/lib/regions";
import { services } from "@/lib/services";
import { models } from "@/lib/models";
import { site, waLink } from "@/lib/site";
import { pageMeta, JsonLd, breadcrumbLd, faqLd, absUrl, regionServicesLd } from "@/lib/seo";
import { images } from "@/lib/images";

export function generateStaticParams() {
  return regions.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const r = getRegion(slug);
  if (!r) return {};
  return pageMeta({
    title: r.metaTitle,
    description: r.metaDescription,
    path: `/hizmet-bolgeleri/${r.slug}`,
    keywords: r.keywords,
  });
}


/** Her bölge sayfasının üst görseli — farklı fotoğraf kullanalım diye eşledik */
const bolgeGorseli: Record<string, string> = {
  adana: images.hizmet["tadilat-anahtar-teslim"],
  mersin: images.model["90-m2-2-1-veranda"],
  nigde: images.hizmet["isi-yalitimi-mantolama"],
  aksaray: images.model["75-m2-2-1-yayla-evi"],
};

export default async function RegionDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const r = getRegion(slug);
  if (!r) notFound();

  const focus = r.focusServices
    .map((f) => services.find((s) => s.slug === f))
    .filter(Boolean) as typeof services;
  const others = regions.filter((x) => x.slug !== r.slug);

  return (
    <>
      <PageHero
        eyebrow={r.tagline}
        title={`${r.loc} prefabrik ev, çatı, izolasyon ve dekorasyon`}
        desc={r.intro}
        crumbs={[
          { label: "Hizmet Bölgeleri", href: "/hizmet-bolgeleri" },
          { label: r.city },
        ]}
        image={bolgeGorseli[r.slug] ?? images.hero}
        imageAlt={`${r.loc} tamamlanan yapı işi`}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/teklif-al"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-6 py-3.5 text-[14.5px] font-bold text-white shadow-lg shadow-brand-500/25 transition hover:-translate-y-0.5 hover:bg-brand-600"
          >
            {r.city} için ücretsiz keşif
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <a
            href={`tel:${site.phones[0].tel}`}
            className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-[14.5px] font-bold text-white backdrop-blur transition hover:bg-white/20"
          >
            <Phone className="h-4 w-4 text-brand-400" aria-hidden />
            {site.phones[0].label}
          </a>
          <a
            href={waLink(`Merhaba, ${r.city} için keşif ve fiyat teklifi almak istiyorum.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-[14.5px] font-bold text-white transition hover:bg-emerald-700"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            WhatsApp
          </a>
        </div>
      </PageHero>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-x">
          <Reveal>
            <SectionTitle
              eyebrow={`${r.city} — ${r.climate}`}
              title={`${r.loc} öne çıkan çözümlerimiz`}
            />
          </Reveal>
          <Stagger className="mt-10 grid gap-6 lg:grid-cols-3">
            {r.highlights.map((h) => (
              <Item key={h.title}>
                <div className="h-full rounded-2xl border border-navy-100 bg-sand-50 p-6 sm:p-7">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy-900 text-brand-400">
                    <MapPin className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-4 font-heading text-[17px] font-bold text-navy-900">
                    {h.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-navy-600">{h.text}</p>
                </div>
              </Item>
            ))}
          </Stagger>

          <Reveal delay={0.06}>
            <div className="mt-10 rounded-2xl border border-navy-100 bg-navy-900 p-7 text-white sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-brand-400">
                    Örnek projemiz
                  </p>
                  <p className="mt-2 font-heading text-[19px] font-extrabold">{r.exampleWork}</p>
                </div>
                <Link
                  href="/prefabrik-evler"
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white/10 px-5 py-3 text-[14px] font-bold text-white ring-1 ring-white/20 transition hover:bg-brand-500 hover:ring-brand-500"
                >
                  Modelleri inceleyin
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* İLÇELER */}
      <section className="border-y border-navy-100 bg-sand-50 py-16 sm:py-20">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <Reveal>
                <SectionTitle
                  eyebrow="Keşif ağı"
                  title={`${r.gen} hangi ilçelerine geliyoruz?`}
                  desc={`${r.city} genelinde merkez ve kırsal ilçeler dahil tüm bölgelerde keşif ve uygulama yapıyoruz. Keşif ücretsizdir.`}
                />
                <ul className="mt-7 space-y-3">
                  {[
                    "Yerinde ücretsiz ölçüm ve fotoğraflı tespit",
                    "Kalem kalem yazılı fiyat teklifi",
                    "Aynı hafta içinde keşif randevusu",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" aria-hidden />
                      <span className="text-[14.5px] font-semibold text-navy-800">{t}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <Reveal dir="left">
                <ul className="flex flex-wrap gap-2">
                  {r.districts.map((d) => (
                    <li
                      key={d}
                      className="rounded-xl border border-navy-100 bg-white px-4 py-2.5 text-[13.5px] font-semibold text-navy-700"
                    >
                      {d}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal dir="left" delay={0.08}>
                <div className="mt-8">
                  <ContactCard
                    title={`${r.city} için ücretsiz keşif`}
                    desc={`${r.city} bölge ekibimiz aynı hafta içinde adresinize gelir. Arayın ya da WhatsApp'tan fotoğraf gönderin.`}
                    waText={`Merhaba, ${r.city} için ücretsiz keşif ve fiyat teklifi almak istiyorum.`}
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ODAK HİZMETLER */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-x">
          <Reveal>
            <SectionTitle
              eyebrow="Bölgeye özel"
              title={`${r.loc} en çok talep gören hizmetler`}
            />
          </Reveal>
          <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {focus.map((s, i) => (
              <Item key={s.slug}>
                <ServiceCard s={s} index={i} />
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      {/* MODELLER */}
      <section className="border-y border-navy-100 bg-sand-50 py-16 sm:py-20">
        <div className="container-x">
          <Reveal>
            <SectionTitle
              eyebrow="Prefabrik"
              title={`${r.city} için uygun prefabrik modeller`}
              desc="Model seçimini arsanızın rakımı, kullanım amacınız ve aile büyüklüğünüze göre birlikte belirliyoruz."
            />
          </Reveal>
          <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {models.slice(0, 3).map((m, i) => (
              <Item key={m.slug}>
                <ModelCard m={m} index={i} />
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      {/* SSS + DİĞER İLLER */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <Reveal>
                <SectionTitle eyebrow={r.city} title="Sık sorulan sorular" />
              </Reveal>
              <Reveal delay={0.06}>
                <div className="mt-8">
                  <FaqAccordion items={r.faqs} />
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <Reveal dir="left">
                <h2 className="font-heading text-[20px] font-extrabold text-navy-900">
                  Diğer hizmet bölgelerimiz
                </h2>
                <div className="mt-5 space-y-3">
                  {others.map((o) => (
                    <Link
                      key={o.slug}
                      href={`/hizmet-bolgeleri/${o.slug}`}
                      className="group flex items-center justify-between gap-4 rounded-2xl border border-navy-100 bg-sand-50 p-5 transition hover:border-navy-900 hover:bg-navy-900"
                    >
                      <span>
                        <span className="block font-heading text-[17px] font-bold text-navy-900 transition group-hover:text-white">
                          {o.city}
                        </span>
                        <span className="mt-0.5 block text-[12.5px] text-navy-500 transition group-hover:text-navy-300">
                          {o.tagline}
                        </span>
                      </span>
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-navy-900 transition group-hover:bg-brand-500 group-hover:text-white">
                        <ArrowRight className="h-4 w-4" aria-hidden />
                      </span>
                    </Link>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {services.map((s) => (
                    <Link key={s.slug} href={`/hizmetlerimiz/${s.slug}`}>
                      <Badge tone="navy">{s.title}</Badge>
                    </Link>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <CTABand title={`${r.city} genelinde ücretsiz keşif`} />

      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Ana Sayfa", path: "/" },
            { name: "Hizmet Bölgeleri", path: "/hizmet-bolgeleri" },
            { name: r.city, path: `/hizmet-bolgeleri/${r.slug}` },
          ]),
          faqLd(r.faqs),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": absUrl(`/hizmet-bolgeleri/${r.slug}#service`),
            name: `${r.city} prefabrik ev, çatı ve yapı dekorasyon hizmetleri`,
            description: r.metaDescription,
            url: absUrl(`/hizmet-bolgeleri/${r.slug}`),
            provider: { "@id": absUrl("/#organization") },
            areaServed: {
              "@type": "City",
              name: r.city,
              containedInPlace: { "@type": "Country", name: "Türkiye" },
              containsPlace: r.districts.map((d) => ({ "@type": "Place", name: d })),
            },
          },
          // "İl + hizmet" kombinasyonları: yerel aramanın en güçlü sinyali
          regionServicesLd({
            city: r.city,
            cityPath: `/hizmet-bolgeleri/${r.slug}`,
            items: focus.map((f) => ({ title: f.title, slug: f.slug, short: f.short })),
          }),
        ]}
      />
    </>
  );
}
