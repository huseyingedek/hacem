import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Phone, MessageCircle } from "lucide-react";
import { PageHero, SectionTitle, Badge } from "@/components/ui";
import Reveal, { Stagger, Item } from "@/components/Reveal";
import Icon from "@/components/Icon";
import FaqAccordion from "@/components/FaqAccordion";
import ContactCard from "@/components/ContactCard";
import CTABand from "@/components/CTABand";
import { services, getService } from "@/lib/services";
import { regions } from "@/lib/regions";
import { site, waLink } from "@/lib/site";
import { pageMeta, JsonLd, breadcrumbLd, faqLd, serviceLd } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({
    title: s.metaTitle,
    description: s.metaDescription,
    path: `/hizmetlerimiz/${s.slug}`,
    keywords: s.keywords,
  });
}

export default async function ServiceDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const others = services.filter((x) => x.slug !== s.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow="Hizmetlerimiz"
        title={s.title}
        desc={s.short}
        crumbs={[
          { label: "Hizmetlerimiz", href: "/hizmetlerimiz" },
          { label: s.title },
        ]}
        image={s.image}
        imageAlt={`${s.title} uygulaması`}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/teklif-al"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-6 py-3.5 text-[14.5px] font-bold text-white shadow-lg shadow-brand-500/25 transition hover:-translate-y-0.5 hover:bg-brand-600"
          >
            Ücretsiz keşif talep et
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
            href={waLink(`Merhaba, "${s.title}" hizmetiniz hakkında bilgi ve fiyat teklifi almak istiyorum.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-[14.5px] font-bold text-white transition hover:bg-emerald-700"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            WhatsApp
          </a>
        </div>
      </PageHero>

      {/* GİRİŞ */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <Reveal>
                <div className="relative aspect-16/11 overflow-hidden rounded-2xl border border-navy-100 bg-navy-50">
                  <Image
                    src={s.image}
                    alt={`${s.title} uygulaması görseli`}
                    fill
                    priority
                    sizes="(max-width:1024px) 100vw, 60vw"
                    className="object-cover"
                  />
                  <span className="absolute left-5 top-5 grid h-12 w-12 place-items-center rounded-xl bg-navy-900/90 text-brand-400 backdrop-blur">
                    <Icon name={s.icon} className="h-6 w-6" />
                  </span>
                </div>
              </Reveal>
              <Reveal delay={0.06}>
                <p className="mt-8 text-[16.5px] leading-[1.85] text-navy-700">{s.intro}</p>
              </Reveal>

              <div className="mt-10 space-y-9 prose-tr">
                {s.sections.map((sec, i) => (
                  <Reveal key={sec.heading} delay={0.04 * i}>
                    <article>
                      <h2 className="font-heading text-[22px] font-extrabold text-navy-900">
                        {sec.heading}
                      </h2>
                      <p className="mt-3 text-[15.5px] leading-[1.85] text-navy-600">{sec.body}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="lg:sticky lg:top-24">
                <Reveal dir="left">
                  <div className="rounded-2xl border border-navy-100 bg-sand-50 p-6 sm:p-7">
                    <h2 className="font-heading text-[18px] font-extrabold text-navy-900">
                      Bu hizmette neler var?
                    </h2>
                    <ul className="mt-5 space-y-3">
                      {s.features.map((f) => (
                        <li key={f} className="flex items-start gap-3">
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" aria-hidden />
                          <span className="text-[14.5px] leading-relaxed text-navy-700">{f}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex flex-wrap gap-2 border-t border-navy-200/60 pt-5">
                      {regions.map((r) => (
                        <Link
                          key={r.slug}
                          href={`/hizmet-bolgeleri/${r.slug}`}
                          className="inline-flex min-h-11 items-center"
                        >
                          <Badge tone="navy">{r.city}</Badge>
                        </Link>
                      ))}
                    </div>
                  </div>
                </Reveal>

                <Reveal dir="left" delay={0.08}>
                  <div className="mt-6">
                    <ContactCard
                      title={`${s.title} için teklif alın`}
                      desc="Bizi arayın ya da WhatsApp'tan fotoğraf gönderin; aynı hafta içinde keşfe gelelim."
                      waText={`Merhaba, "${s.title}" hizmetiniz için ücretsiz keşif ve fiyat teklifi almak istiyorum.`}
                    />
                  </div>
                </Reveal>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* SÜREÇ */}
      <section className="border-y border-navy-100 bg-sand-50 py-16 sm:py-20">
        <div className="container-x">
          <Reveal>
            <SectionTitle
              eyebrow="Nasıl çalışıyoruz?"
              title="Uygulama adımları"
              desc="Her aşamada ne yapıldığını ve sırada ne olduğunu bilirsiniz."
            />
          </Reveal>
          <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {s.process.map((p, i) => (
              <Item key={p.title}>
                <div className="group flex h-full gap-4 rounded-2xl border border-navy-100 bg-white p-6 transition hover:border-brand-200 hover:shadow-lg">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-navy-900 font-heading text-[14px] font-extrabold text-white transition group-hover:bg-brand-500">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-heading text-[16px] font-bold text-navy-900">{p.title}</h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-navy-500">{p.text}</p>
                  </div>
                </div>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      {/* SSS */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-x max-w-4xl">
          <Reveal>
            <SectionTitle center eyebrow={s.title} title="Sık sorulan sorular" />
          </Reveal>
          <Reveal delay={0.06}>
            <div className="mt-9">
              <FaqAccordion items={s.faqs} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* DİĞER HİZMETLER */}
      <section className="border-t border-navy-100 bg-sand-50 py-16 sm:py-20">
        <div className="container-x">
          <Reveal>
            <SectionTitle eyebrow="Devamı var" title="Diğer hizmetlerimiz" />
          </Reveal>
          <Stagger className="mt-9 grid gap-5 sm:grid-cols-3">
            {others.map((o) => (
              <Item key={o.slug}>
                <Link
                  href={`/hizmetlerimiz/${o.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-6 transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy-50 text-navy-700 transition group-hover:bg-brand-500 group-hover:text-white">
                    <Icon name={o.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-heading text-[16.5px] font-bold text-navy-900 transition group-hover:text-brand-600">
                    {o.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-navy-500">
                    {o.short}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-bold text-brand-600">
                    İncele
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      <CTABand title={`${s.title} için ücretsiz keşif planlayalım`} />

      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Ana Sayfa", path: "/" },
            { name: "Hizmetlerimiz", path: "/hizmetlerimiz" },
            { name: s.title, path: `/hizmetlerimiz/${s.slug}` },
          ]),
          serviceLd({
            name: s.title,
            description: s.metaDescription,
            path: `/hizmetlerimiz/${s.slug}`,
          }),
          faqLd(s.faqs),
        ]}
      />
    </>
  );
}
