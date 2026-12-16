import { PageHero, SectionTitle } from "@/components/ui";
import Reveal from "@/components/Reveal";
import GalleryClient from "@/components/GalleryClient";
import BeforeAfter from "@/components/BeforeAfter";
import CTABand from "@/components/CTABand";
import { pageMeta, JsonLd, breadcrumbLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Galeri — Tamamladığımız İşlerden Örnekler",
  description:
    "Adana, Mersin, Niğde ve Aksaray'da tamamladığımız prefabrik ev, çatı, dam izolasyonu, mantolama, alçıpan ve tadilat işlerinden örnekler.",
  path: "/galeri",
  keywords: ["prefabrik ev galeri", "çatı tamiratı örnekleri", "tadilat öncesi sonrası"],
});

export default function GaleriPage() {
  return (
    <>
      <PageHero
        eyebrow="İşlerimizden örnekler"
        title="Galeri"
        desc="Prefabrik evlerden çatı ve izolasyona, iç dekorasyondan komple tadilata kadar tamamladığımız işlerden bir seçki."
        crumbs={[{ label: "Galeri" }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="container-x">
          <GalleryClient />
        </div>
      </section>

      <section className="border-t border-navy-100 bg-sand-50 py-16 sm:py-20">
        <div className="container-x">
          <Reveal>
            <SectionTitle
              center
              eyebrow="Dönüşüm"
              title="Öncesi & sonrası"
              desc="Çubuğu sağa-sola kaydırarak aynı mekânın tadilat öncesi ve sonrasını karşılaştırın."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mx-auto mt-10 max-w-4xl">
              <BeforeAfter
                before="/gorseller/oncesi.svg"
                after="/gorseller/sonrasi.svg"
                beforeAlt="Tadilat öncesi yıpranmış, nemli iç mekân"
                afterAlt="Tadilat sonrası gizli ışıklı asma tavanlı modern salon"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand title="Sıradaki iş sizinki olsun" />

      <JsonLd
        data={breadcrumbLd([
          { name: "Ana Sayfa", path: "/" },
          { name: "Galeri", path: "/galeri" },
        ])}
      />
    </>
  );
}
