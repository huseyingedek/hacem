import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Clock, BedDouble, Ruler, Layers3, Phone } from "lucide-react";
import { PageHero, SectionTitle, Badge } from "@/components/ui";
import Reveal, { Stagger, Item } from "@/components/Reveal";
import { ModelCard } from "@/components/Cards";
import ContactCard from "@/components/ContactCard";
import CTABand from "@/components/CTABand";
import { models, getModel } from "@/lib/models";
import { getService } from "@/lib/services";
import { site, waLink } from "@/lib/site";
import { pageMeta, JsonLd, breadcrumbLd, absUrl } from "@/lib/seo";

export function generateStaticParams() {
  return models.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = getModel(slug);
  if (!m) return {};
  return pageMeta({
    title: `${m.area} m² ${m.name} — Prefabrik Ev`,
    description: `${m.area} m² ${m.rooms} ${m.typeLabel.toLowerCase()} prefabrik ev modeli. ${m.duration} kurulum, anahtar teslim. Adana, Mersin, Niğde ve Aksaray'da ücretsiz keşif.`,
    path: `/prefabrik-evler/${m.slug}`,
    keywords: [
      `${m.area} m2 prefabrik ev`,
      `${m.rooms} prefabrik ev`,
      `${m.typeLabel.toLowerCase()} prefabrik ev`,
      "prefabrik ev modeli",
      "anahtar teslim prefabrik",
    ],
    image: m.image,
  });
}

export default async function ModelDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = getModel(slug);
  if (!m) notFound();

  const svc = getService("prefabrik-evler")!;
  const others = models.filter((x) => x.slug !== m.slug).slice(0, 3);
  const label = `${m.area} m² ${m.name}`;

  return (
    <>
      <PageHero
        eyebrow={`${m.typeLabel} · ${m.badge}`}
        title={`${m.area} m² ${m.name}`}
        desc={m.summary}
        crumbs={[
          { label: "Prefabrik Evler", href: "/prefabrik-evler" },
          { label: `${m.area} m² ${m.name}` },
        ]}
        image={m.image}
        imageAlt={`${m.area} m² ${m.name} prefabrik ev`}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/teklif-al"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-6 py-3.5 text-[14.5px] font-bold text-white shadow-lg shadow-brand-500/25 transition hover:-translate-y-0.5 hover:bg-brand-600"
          >
            Bu model için teklif al
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <a
            href={waLink(`Merhaba, "${label}" modeli için anahtar teslim fiyat ve kurulum detayı almak istiyorum.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-[14.5px] font-bold text-white transition hover:bg-emerald-700"
          >
            WhatsApp&apos;tan sor
          </a>
          <a
            href={`tel:${site.phones[0].tel}`}
            className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-[14.5px] font-bold text-white backdrop-blur transition hover:bg-white/20"
          >
            <Phone className="h-4 w-4 text-brand-400" aria-hidden />
            {site.phones[0].label}
          </a>
        </div>
      </PageHero>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <Reveal>
                <div className="relative aspect-10/7 overflow-hidden rounded-2xl border border-navy-100 bg-navy-50">
                  <Image
                    src={m.image}
                    alt={`${label} prefabrik ev modeli dış görünüm`}
                    fill
                    priority
                    sizes="(max-width:1024px) 100vw, 60vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>

              <Stagger className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { i: Ruler, k: "Alan", v: `${m.area} m²` },
                  { i: BedDouble, k: "Plan", v: m.rooms },
                  { i: Layers3, k: "Tip", v: m.typeLabel },
                  { i: Clock, k: "Kurulum", v: m.duration },
                ].map((x) => (
                  <Item key={x.k}>
                    <div className="rounded-xl border border-navy-100 bg-sand-50 p-4 text-center">
                      <x.i className="mx-auto h-5 w-5 text-brand-500" aria-hidden />
                      <p className="mt-2 text-[11.5px] font-semibold uppercase tracking-wide text-navy-400">
                        {x.k}
                      </p>
                      <p className="mt-0.5 font-heading text-[15px] font-extrabold text-navy-900">
                        {x.v}
                      </p>
                    </div>
                  </Item>
                ))}
              </Stagger>

              <Reveal delay={0.06}>
                <p className="mt-9 text-[16px] leading-[1.85] text-navy-700">{m.description}</p>
              </Reveal>

              <Reveal delay={0.08}>
                <h2 className="mt-10 font-heading text-[22px] font-extrabold text-navy-900">
                  Mekân dağılımı
                </h2>
                <div className="mt-5 overflow-hidden rounded-2xl border border-navy-100">
                  <table className="w-full text-left text-[14.5px]">
                    <caption className="sr-only">{label} oda ve alan dağılımı</caption>
                    <thead className="bg-navy-900 text-white">
                      <tr>
                        <th scope="col" className="px-5 py-3.5 font-heading text-[13.5px] font-bold">
                          Bölüm
                        </th>
                        <th scope="col" className="px-5 py-3.5 text-right font-heading text-[13.5px] font-bold">
                          Yaklaşık alan
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-navy-100 bg-white">
                      {m.plan.map((p) => (
                        <tr key={p.name} className="transition hover:bg-sand-50">
                          <td className="px-5 py-3 font-medium text-navy-700">{p.name}</td>
                          <td className="px-5 py-3 text-right font-bold text-navy-900">{p.size}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-3 text-[12.5px] text-navy-400">
                  Alanlar yaklaşık değerlerdir; oda dağılımı talebinize göre revize edilebilir.
                </p>
              </Reveal>

              <Reveal delay={0.1}>
                <h2 className="mt-10 font-heading text-[22px] font-extrabold text-navy-900">
                  Öne çıkan özellikler
                </h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {m.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 rounded-xl bg-sand-50 p-4">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" aria-hidden />
                      <span className="text-[14.5px] leading-relaxed text-navy-700">{f}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={0.12}>
                <div className="mt-10 rounded-2xl border border-navy-100 bg-navy-900 p-7 text-white">
                  <h2 className="font-heading text-[19px] font-extrabold">Kimler için uygun?</h2>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {m.suitableFor.map((t) => (
                      <span
                        key={t}
                        className="rounded-lg bg-white/10 px-3 py-2 text-[13px] font-semibold text-navy-100 ring-1 ring-white/15"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            <aside className="lg:col-span-5">
              <div className="lg:sticky lg:top-24">
                <Reveal dir="left">
                  <div className="mb-4 flex items-center justify-end">
                    <Badge>{m.badge}</Badge>
                  </div>
                  <ContactCard
                    title={`${label} fiyat teklifi`}
                    desc="Arsanızın konumu, zemin durumu ve seçtiğiniz malzemeler fiyatı doğrudan etkiler. Arayın ya da fotoğraf gönderin; keşif sonrası yazılı teklifinizi iletelim."
                    waText={`Merhaba, "${label}" modeli için anahtar teslim fiyat ve kurulum detayı almak istiyorum.`}
                  />
                </Reveal>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-t border-navy-100 bg-sand-50 py-16 sm:py-20">
        <div className="container-x">
          <Reveal>
            <SectionTitle eyebrow="Alternatifler" title="Diğer prefabrik modellerimiz" />
          </Reveal>
          <Stagger className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((o, i) => (
              <Item key={o.slug}>
                <ModelCard m={o} index={i} />
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      <CTABand title={`${label} için ücretsiz keşif planlayalım`} />

      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Ana Sayfa", path: "/" },
            { name: "Prefabrik Evler", path: "/prefabrik-evler" },
            { name: label, path: `/prefabrik-evler/${m.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Product",
            name: `${label} Prefabrik Ev`,
            description: m.description,
            image: absUrl(m.image),
            category: "Prefabrik Konut",
            brand: { "@type": "Brand", name: site.shortName },
            additionalProperty: [
              { "@type": "PropertyValue", name: "Alan", value: `${m.area} m²` },
              { "@type": "PropertyValue", name: "Oda", value: m.rooms },
              { "@type": "PropertyValue", name: "Tip", value: m.typeLabel },
              { "@type": "PropertyValue", name: "Kurulum süresi", value: m.duration },
            ],
          },
        ]}
      />
    </>
  );
}
