import Link from "next/link";
import { Phone, MessageCircle, Mail, Clock, MapPin, ArrowRight } from "lucide-react";
import { PageHero, SectionTitle } from "@/components/ui";
import Reveal, { Stagger, Item } from "@/components/Reveal";
import ContactCard from "@/components/ContactCard";
import { site, waLink, defaultWaText } from "@/lib/site";
import { regions } from "@/lib/regions";
import { pageMeta, JsonLd, breadcrumbLd, absUrl } from "@/lib/seo";
import { images } from "@/lib/images";

export const metadata = pageMeta({
  title: "İletişim — Telefon, WhatsApp ve Keşif",
  description:
    "Hacem-Al Prefabrik Yapı Dekorasyon iletişim bilgileri. 0530 239 66 78 / 0506 702 72 68. Adana, Mersin, Niğde ve Aksaray'da ücretsiz yerinde keşif.",
  path: "/iletisim",
  keywords: ["hacem-al iletişim", "prefabrik ev telefon", "yapı dekorasyon iletişim"],
});

export default function IletisimPage() {
  return (
    <>
      <PageHero
        eyebrow="Bize ulaşın"
        title="İletişim"
        desc="En hızlı yol telefon veya WhatsApp. Arsanızın ya da mevcut durumun fotoğrafını gönderirseniz ön değerlendirmeyi aynı gün yapabiliriz."
        crumbs={[{ label: "İletişim" }]}
        image={images.hizmet["cati-ve-cati-tamirati"]}
        imageAlt="Çatı uygulaması yapan ekip"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="container-x">
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {site.phones.map((p, i) => (
              <Item key={p.tel}>
                <a
                  href={`tel:${p.tel}`}
                  className="group flex h-full flex-col rounded-2xl border border-navy-100 bg-sand-50 p-6 transition hover:-translate-y-1 hover:border-brand-200 hover:bg-white hover:shadow-lg"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy-900 text-brand-400 transition group-hover:bg-brand-500 group-hover:text-white">
                    <Phone className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="mt-4 text-[12px] font-semibold uppercase tracking-wide text-navy-400">
                    {i === 0 ? "Keşif hattı" : "Usta hattı"}
                  </span>
                  <span className="mt-1 font-heading text-[19px] font-extrabold text-navy-900">
                    {p.label}
                  </span>
                </a>
              </Item>
            ))}
            <Item>
              <a
                href={waLink(defaultWaText)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-2xl border border-emerald-200 bg-emerald-50 p-6 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-600 text-white">
                  <MessageCircle className="h-5 w-5" aria-hidden />
                </span>
                <span className="mt-4 text-[12px] font-semibold uppercase tracking-wide text-emerald-700">
                  WhatsApp
                </span>
                <span className="mt-1 font-heading text-[16px] font-extrabold text-emerald-900">
                  Fotoğraf gönderip teklif alın
                </span>
              </a>
            </Item>
            <Item>
              <a
                href={`mailto:${site.email}`}
                className="group flex h-full flex-col rounded-2xl border border-navy-100 bg-sand-50 p-6 transition hover:-translate-y-1 hover:border-brand-200 hover:bg-white hover:shadow-lg"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy-900 text-brand-400 transition group-hover:bg-brand-500 group-hover:text-white">
                  <Mail className="h-5 w-5" aria-hidden />
                </span>
                <span className="mt-4 text-[12px] font-semibold uppercase tracking-wide text-navy-400">
                  E-posta
                </span>
                <span className="mt-1 font-heading text-[15px] font-extrabold break-all text-navy-900">
                  {site.email}
                </span>
              </a>
            </Item>
          </Stagger>

          <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <SectionTitle
                  eyebrow="Çalışma saatleri ve bölge"
                  title="Nerelere geliyoruz?"
                />
                <div className="mt-6 space-y-4">
                  <div className="flex items-start gap-3.5 rounded-2xl border border-navy-100 bg-sand-50 p-5">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" aria-hidden />
                    <div>
                      <p className="font-heading text-[15px] font-bold text-navy-900">
                        Çalışma saatleri
                      </p>
                      <p className="mt-1 text-[14px] text-navy-600">{site.hours}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5 rounded-2xl border border-navy-100 bg-sand-50 p-5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" aria-hidden />
                    <div>
                      <p className="font-heading text-[15px] font-bold text-navy-900">
                        Hizmet bölgeleri
                      </p>
                      <p className="mt-1 text-[14px] text-navy-600">
                        Adana, Mersin, Niğde ve Aksaray&apos;ın tüm ilçeleri — yerinde keşif
                        ücretsizdir.
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {regions.map((r) => (
                          <Link
                            key={r.slug}
                            href={`/hizmet-bolgeleri/${r.slug}`}
                            className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-[12.5px] font-bold text-navy-700 ring-1 ring-navy-200 transition hover:bg-navy-900 hover:text-white"
                          >
                            {r.city}
                            <ArrowRight className="h-3 w-3" aria-hidden />
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <Reveal dir="left">
                <ContactCard
                  variant="dark"
                  title="Ücretsiz keşif için bize ulaşın"
                  desc="Telefonla arayabilir ya da WhatsApp'tan arsanızın / mevcut durumun fotoğrafını gönderebilirsiniz. Ön değerlendirmeyi aynı gün yapar, keşif randevusunu planlarız."
                />
              </Reveal>
              <Reveal dir="left" delay={0.08}>
                <div className="mt-6 rounded-2xl border border-navy-100 bg-sand-50 p-6 sm:p-7">
                  <h2 className="font-heading text-[18px] font-extrabold text-navy-900">
                    Ararken şunları hazır tutun
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {[
                      "Hangi işi yaptırmak istediğiniz (prefabrik ev, çatı, izolasyon, tadilat…)",
                      "İl ve ilçe bilgisi",
                      "Yaklaşık metrekare veya oda sayısı",
                      "Varsa arsanın / mevcut yapının fotoğrafları",
                    ].map((t) => (
                      <li key={t} className="flex items-start gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden />
                        <span className="text-[14.5px] leading-relaxed text-navy-700">{t}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 text-[13px] leading-relaxed text-navy-500">
                    Bu bilgilerle telefonda gerçekçi bir fiyat aralığı paylaşabiliriz. Bağlayıcı
                    teklif için yerinde keşif gerekir ve keşif ücretsizdir.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Ana Sayfa", path: "/" },
            { name: "İletişim", path: "/iletisim" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            url: absUrl("/iletisim"),
            name: "İletişim",
            mainEntity: { "@id": absUrl("/#organization") },
          },
        ]}
      />
    </>
  );
}
