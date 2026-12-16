import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { PageHero, SectionTitle } from "@/components/ui";
import Reveal, { Stagger, Item } from "@/components/Reveal";
import ContactCard from "@/components/ContactCard";
import { services } from "@/lib/services";
import { regions } from "@/lib/regions";
import { pageMeta, JsonLd, breadcrumbLd } from "@/lib/seo";
import { images } from "@/lib/images";

export const metadata = pageMeta({
  title: "Ücretsiz Keşif ve Fiyat Teklifi",
  description:
    "Prefabrik ev, çatı, izolasyon, mantolama ve tadilat işleriniz için ücretsiz yerinde keşif ve yazılı fiyat teklifi. Dört ilde hizmet.",
  path: "/teklif-al",
  keywords: ["prefabrik ev fiyat teklifi", "ücretsiz keşif", "tadilat fiyat teklifi"],
});

const steps = [
  {
    t: "Telefonda kısa bir ön görüşme",
    d: "Hangi iş, hangi ilçe ve yaklaşık metrekare — bunları konuşup size gerçekçi bir fiyat aralığı söyleriz.",
  },
  {
    t: "Aynı hafta içinde yerinde keşif",
    d: "Bölge ekibimiz adresinize gelir; ölçüm, zemin ve ulaşım kontrolü yapar, fotoğraflı tespit çıkarır.",
  },
  {
    t: "Kalem kalem yazılı teklif",
    d: "Malzeme ve işçilik ayrı ayrı yazılır, iş takvimi belirlenir. Kapsam değişmedikçe sürpriz ara kalem çıkmaz.",
  },
  {
    t: "Onayınızla iş programı başlar",
    d: "Tek ekip, tek muhatap. Günlük ilerlemeyi fotoğraf ve kısa videolarla paylaşırız.",
  },
];

export default function TeklifPage() {
  return (
    <>
      <PageHero
        eyebrow="Ücretsiz ve bağlayıcı değil"
        title="Keşif ve fiyat teklifi alın"
        desc="Bizi arayın ya da WhatsApp'tan fotoğraf gönderin; ekibimiz adresinize gelerek ücretsiz ölçüm yapsın ve net maliyet hesabı çıkarsın."
        crumbs={[{ label: "Teklif Al" }]}
        image={images.model["140-m2-4-1-dubleks-villa"]}
        imageAlt="Dubleks prefabrik villa"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <Reveal>
                <ContactCard
                  variant="dark"
                  title="Ücretsiz keşif için hemen arayın"
                  desc="Telefonla ulaşmak en hızlısı. WhatsApp'tan arsanızın veya mevcut durumun fotoğrafını gönderirseniz ön değerlendirmeyi aynı gün yaparız."
                />
              </Reveal>
              <Reveal delay={0.08}>
                <ul className="mt-6 space-y-3">
                  {[
                    "Keşif ve teklif tamamen ücretsizdir",
                    "Teklif bağlayıcı değildir, karar size aittir",
                    "Dört ilin tüm ilçelerine geliyoruz",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" aria-hidden />
                      <span className="text-[14.5px] font-medium text-navy-700">{t}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal dir="left">
                <SectionTitle eyebrow="Süreç" title="Aradıktan sonra nasıl ilerliyor?" />
              </Reveal>
              <Stagger className="mt-8 space-y-4">
                {steps.map((x, i) => (
                  <Item key={x.t}>
                    <div className="flex gap-4 rounded-2xl border border-navy-100 bg-sand-50 p-5 sm:p-6">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-navy-900 font-heading text-[14px] font-extrabold text-white">
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="font-heading text-[16.5px] font-bold text-navy-900">{x.t}</h3>
                        <p className="mt-1.5 text-[14.5px] leading-relaxed text-navy-500">{x.d}</p>
                      </div>
                    </div>
                  </Item>
                ))}
              </Stagger>

              <Reveal dir="left" delay={0.1}>
                <div className="mt-8 rounded-2xl border border-navy-100 bg-white p-6 sm:p-7">
                  <h2 className="font-heading text-[17px] font-extrabold text-navy-900">
                    Ararken şunları hazır tutun
                  </h2>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {[
                      "Yaptırmak istediğiniz iş",
                      "İl ve ilçe bilgisi",
                      "Yaklaşık metrekare / oda sayısı",
                      "Varsa mevcut durumun fotoğrafları",
                    ].map((t) => (
                      <li key={t} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden />
                        <span className="text-[14px] text-navy-600">{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-navy-100 bg-sand-50 py-16 sm:py-20">
        <div className="container-x">
          <Reveal>
            <SectionTitle
              center
              eyebrow="Ne için teklif alıyorsunuz?"
              title="Hizmet ve bölge sayfaları"
              desc="İlgilendiğiniz işin detaylarını inceledikten sonra aramak isterseniz, her sayfada iletişim bilgilerimiz hazır."
            />
          </Reveal>
          <Reveal delay={0.06}>
            <div className="mx-auto mt-9 flex max-w-4xl flex-wrap justify-center gap-2">
              {services.map((s) => (
                <Link
                  key={s.slug}
                  href={`/hizmetlerimiz/${s.slug}`}
                  className="rounded-xl border border-navy-200 bg-white px-4 py-2.5 text-[13.5px] font-semibold text-navy-700 transition hover:border-navy-900 hover:bg-navy-900 hover:text-white"
                >
                  {s.title}
                </Link>
              ))}
              {regions.map((r) => (
                <Link
                  key={r.slug}
                  href={`/hizmet-bolgeleri/${r.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-brand-50 px-4 py-2.5 text-[13.5px] font-bold text-brand-700 ring-1 ring-brand-200 transition hover:bg-brand-500 hover:text-white hover:ring-brand-500"
                >
                  {r.city}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <JsonLd
        data={breadcrumbLd([
          { name: "Ana Sayfa", path: "/" },
          { name: "Teklif Al", path: "/teklif-al" },
        ])}
      />
    </>
  );
}
