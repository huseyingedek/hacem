import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero, SectionTitle } from "@/components/ui";
import Reveal from "@/components/Reveal";
import FaqAccordion from "@/components/FaqAccordion";
import CTABand from "@/components/CTABand";
import { generalFaqs } from "@/lib/faq";
import { services } from "@/lib/services";
import { pageMeta, JsonLd, breadcrumbLd, faqLd } from "@/lib/seo";
import { images } from "@/lib/images";

export const metadata = pageMeta({
  title: "Sık Sorulan Sorular",
  description:
    "Prefabrik ev, çatı tamiratı, dam izolasyonu, mantolama, alçıpan ve tadilat hakkında en çok sorulan sorular ve cevapları.",
  path: "/sss",
  keywords: ["prefabrik ev sss", "çatı tamiratı soruları", "tadilat soruları"],
});

const all = [...generalFaqs, ...services.flatMap((s) => s.faqs)];

export default function SssPage() {
  return (
    <>
      <PageHero
        eyebrow="Merak edilenler"
        title="Sık sorulan sorular"
        desc="Keşiften ödemeye, sürelerden garantiye kadar en çok sorulan konuları burada topladık."
        crumbs={[{ label: "Sık Sorulan Sorular" }]}
        image={images.hizmet["alcipan-asma-tavan"]}
        imageAlt="Alçıpan ve asma tavan uygulaması"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="container-x max-w-4xl">
          <Reveal>
            <SectionTitle eyebrow="Genel" title="Çalışma düzenimiz" />
          </Reveal>
          <Reveal delay={0.06}>
            <div className="mt-8">
              <FaqAccordion items={generalFaqs} />
            </div>
          </Reveal>

          {services.map((s, i) => (
            <div key={s.slug} className="mt-14">
              <Reveal>
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <SectionTitle eyebrow="Hizmete özel" title={s.title} as="h2" />
                  <Link
                    href={`/hizmetlerimiz/${s.slug}`}
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-brand-600 transition hover:gap-2.5"
                  >
                    Hizmet sayfası
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <div className="mt-6">
                  <FaqAccordion items={s.faqs} defaultOpen={i === 0 ? 0 : null} />
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <CTABand title="Cevabını bulamadığınız bir soru mu var?" desc="Telefonla veya WhatsApp'tan yazın; aynı gün içinde dönüş yapalım." />

      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Ana Sayfa", path: "/" },
            { name: "Sık Sorulan Sorular", path: "/sss" },
          ]),
          faqLd(all),
        ]}
      />
    </>
  );
}
