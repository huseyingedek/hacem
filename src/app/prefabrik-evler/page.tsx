import Link from "next/link";
import { ArrowRight, Hammer, ShieldCheck, Snowflake, Timer } from "lucide-react";
import { PageHero, SectionTitle } from "@/components/ui";
import Reveal, { Stagger, Item } from "@/components/Reveal";
import ModelsGrid from "@/components/ModelsGrid";
import FaqAccordion from "@/components/FaqAccordion";
import CTABand from "@/components/CTABand";
import { models } from "@/lib/models";
import { getService } from "@/lib/services";
import { regions } from "@/lib/regions";
import { pageMeta, JsonLd, breadcrumbLd, faqLd, absUrl } from "@/lib/seo";
import { images } from "@/lib/images";

const svc = getService("prefabrik-evler")!;

export const metadata = pageMeta({
  title: "Prefabrik Ev Modelleri ve Planları",
  description:
    "50 m²'den 105 m²'ye tek katlı prefabrik ev modelleri: yayla evi, bağ evi ve kalıcı konut. Dört ilde anahtar teslim kurulum.",
  path: "/prefabrik-evler",
  keywords: [
    "prefabrik ev modelleri",
    "prefabrik ev fiyatları",
    "tek katlı prefabrik ev",
    "yayla evi prefabrik",
    "yayla evi",
    "bağ evi",
  ],
});

const highlights = [
  { icon: Hammer, t: "Hafif çelik karkas", d: "Galvanizli profil taşıyıcı sistem, betonarmeye göre çok daha düşük kütle." },
  { icon: Snowflake, t: "Bölgeye göre yalıtım", d: "Taşyünü kalınlığı rakıma ve kullanım amacına göre belirlenir." },
  { icon: Timer, t: "7-35 gün teslim", d: "Temel hazır olduktan sonra model büyüklüğüne göre hızlı montaj." },
  { icon: ShieldCheck, t: "Anahtar teslim", d: "Elektrik, su, mutfak, banyo, boya dahil; tek muhatapla teslim." },
];

export default function PrefabrikPage() {
  return (
    <>
      <PageHero
        eyebrow="Yayla, bağ ve müstakil arsa çözümleri"
        title="Prefabrik ev modellerimiz"
        desc="50 m² kompakt bağ evinden 105 m² aile evine kadar tek katlı modeller; her birini arsanızın iklimine ve kullanım amacınıza göre uyarlıyoruz."
        crumbs={[{ label: "Prefabrik Evler" }]}
        image={images.model["105-m2-3-1-aile-evi"]}
        imageAlt="Anahtar teslim prefabrik aile evi"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="container-x">
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((h) => (
              <Item key={h.t}>
                <div className="h-full rounded-2xl border border-navy-100 bg-sand-50 p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy-900 text-brand-400">
                    <h.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h2 className="mt-4 font-heading text-[16.5px] font-bold text-navy-900">{h.t}</h2>
                  <p className="mt-2 text-[14px] leading-relaxed text-navy-500">{h.d}</p>
                </div>
              </Item>
            ))}
          </Stagger>

          <div className="mt-14">
            <Reveal>
              <SectionTitle
                eyebrow="Modeller"
                title="Size uygun planı seçin"
                desc="Her modelin oda dağılımı, kurulum süresi ve öne çıkan özellikleri sayfasında ayrıntılı listelenmiştir."
              />
            </Reveal>
            <div className="mt-9">
              <ModelsGrid />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-navy-100 bg-sand-50 py-16 sm:py-20">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <SectionTitle
                  eyebrow="Süreç"
                  title="Arsadan anahtar teslimine"
                  desc={svc.intro}
                />
                <div className="mt-7 flex flex-wrap gap-2">
                  {regions.map((r) => (
                    <Link
                      key={r.slug}
                      href={`/hizmet-bolgeleri/${r.slug}`}
                      className="rounded-lg bg-white px-3 py-2 text-[12.5px] font-bold text-navy-700 ring-1 ring-navy-200 transition hover:bg-navy-900 hover:text-white"
                    >
                      {r.loc} prefabrik ev
                    </Link>
                  ))}
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <Stagger className="grid gap-4 sm:grid-cols-2">
                {svc.process.map((p, i) => (
                  <Item key={p.title}>
                    <div className="h-full rounded-2xl border border-navy-100 bg-white p-5">
                      <span className="font-heading text-[24px] font-extrabold text-brand-200">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-1 font-heading text-[15.5px] font-bold text-navy-900">
                        {p.title}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-navy-500">{p.text}</p>
                    </div>
                  </Item>
                ))}
              </Stagger>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-x max-w-4xl">
          <Reveal>
            <SectionTitle center eyebrow="Prefabrik ev" title="Sık sorulan sorular" />
          </Reveal>
          <Reveal delay={0.06}>
            <div className="mt-9">
              <FaqAccordion items={svc.faqs} />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 text-center">
              <Link
                href="/hizmetlerimiz/prefabrik-evler"
                className="inline-flex items-center gap-2 rounded-xl border border-navy-200 px-6 py-3.5 text-[14.5px] font-bold text-navy-800 transition hover:border-navy-900 hover:bg-navy-900 hover:text-white"
              >
                Prefabrik ev hizmet detayı
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand title="Arsanıza hangi model uyar, birlikte bakalım" />

      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Ana Sayfa", path: "/" },
            { name: "Prefabrik Evler", path: "/prefabrik-evler" },
          ]),
          faqLd(svc.faqs),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Prefabrik ev modelleri",
            numberOfItems: models.length,
            itemListElement: models.map((m, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: `${m.area} m² ${m.name}`,
              url: absUrl(`/prefabrik-evler/${m.slug}`),
            })),
          },
        ]}
      />
    </>
  );
}
