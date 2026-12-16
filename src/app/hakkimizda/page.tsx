import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Users, Target, HeartHandshake } from "lucide-react";
import { PageHero, SectionTitle } from "@/components/ui";
import Reveal, { Stagger, Item } from "@/components/Reveal";
import Counter from "@/components/Counter";
import CTABand from "@/components/CTABand";
import { services } from "@/lib/services";
import { regions } from "@/lib/regions";
import { images } from "@/lib/images";
import { pageMeta, JsonLd, breadcrumbLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Hakkımızda",
  description:
    "Adana, Mersin, Niğde ve Aksaray'da prefabrik ev, çatı, izolasyon ve dekorasyon işleri yapan Hacem-Al Prefabrik Yapı Dekorasyon hakkında.",
  path: "/hakkimizda",
  keywords: ["hacem-al", "yapı dekorasyon firması", "prefabrik ev firması adana"],
});

const values = [
  {
    icon: Target,
    t: "Net fiyat, net takvim",
    d: "Teklifte yazan rakam ve tarih bağlayıcıdır. Kapsam değişmediği sürece iş ortasında ek kalem çıkmaz.",
  },
  {
    icon: Users,
    t: "Tek muhatap",
    d: "Sıvacı, elektrikçi, çatıcı ve boyacıyı ayrı ayrı aramanız gerekmez; koordinasyonu biz yaparız.",
  },
  {
    icon: HeartHandshake,
    t: "İş bittikten sonra da ulaşılabiliriz",
    d: "Teslimden sonra çıkan bir konuda aynı numaradan bize ulaşabilir, yerinde kontrol isteyebilirsiniz.",
  },
];

const stats = [
  { v: 4, s: " il", l: "Hizmet bölgesi" },
  { v: 8, s: "", l: "Farklı uzmanlık alanı" },
  { v: 6, s: "", l: "Prefabrik ev modeli" },
  { v: 100, s: "%", l: "Anahtar teslim işçilik" },
];

export default function HakkimizdaPage() {
  return (
    <>
      <PageHero
        eyebrow="Biz kimiz?"
        title="Hacem-Al Prefabrik Yapı Dekorasyon"
        desc="Prefabrik ev kurulumundan çatıya, izolasyondan iç dekorasyona kadar yapı işlerinin tamamını tek elden yürüten bir ekibiz. Çukurova ve İç Anadolu'da, kendi ekiplerimizle çalışıyoruz."
        crumbs={[{ label: "Hakkımızda" }]}
        image={images.hakkimizda}
        imageAlt="Hacem-Al ekibi şantiyede"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="container-x">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-navy-100 bg-sand-50">
                <Image
                  src={images.hakkimizda}
                  alt="Hacem-Al prefabrik ev montaj sahası"
                  width={1000}
                  height={700}
                  priority
                  className="h-auto w-full"
                />
              </div>
            </Reveal>
            <div className="lg:col-span-6">
              <Reveal dir="left">
                <SectionTitle
                  eyebrow="Çalışma şeklimiz"
                  title="İşin tamamını üstlenen bir ekip"
                />
                <div className="prose-tr mt-6 text-[15.5px] text-navy-600">
                  <p>
                    Yapı işlerinde en çok yaşanan sorun, her kalemin ayrı bir ustaya emanet
                    edilmesi ve aradaki boşlukların müşteriye kalmasıdır. Çatıyı yapan ekiple
                    izolasyonu yapan ekip birbirini beklemez, sıvacı gelmeden boyacı gelir ve iş
                    iki kere yapılır.
                  </p>
                  <p>
                    Hacem-Al olarak kurduğumuz düzen bunun tam tersi: keşiften teslime kadar tek
                    bir iş programı, tek bir sorumlu. Prefabrik ev kuruyorsak temelden mutfak
                    dolabına; tadilat yapıyorsak sökümden son kat boyaya kadar tüm aşamalar aynı
                    plan içinde ilerler.
                  </p>
                  <p>
                    Dört ilde birden çalışmamızın nedeni de bu: Adana ve Mersin&apos;in yaz sıcağı
                    ile Niğde ve Aksaray&apos;ın sert kışı farklı çözümler gerektiriyor ve bu
                    bölgelerin tamamında yıllardır iş yapıyoruz. Bu yüzden hangi detayın nerede
                    sorun çıkardığını biliyoruz.
                  </p>
                </div>
                <Link
                  href="/hizmetlerimiz"
                  className="mt-7 inline-flex items-center gap-2 rounded-xl bg-navy-900 px-6 py-3.5 text-[14.5px] font-bold text-white transition hover:bg-brand-500"
                >
                  Hizmetlerimizi inceleyin
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-navy-100 bg-navy-900 py-14">
        <div className="container-x">
          <Stagger className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((s) => (
              <Item key={s.l}>
                <div className="text-center">
                  <p className="font-heading text-[clamp(1.8rem,4vw,2.6rem)] font-extrabold text-white">
                    <Counter to={s.v} suffix={s.s} />
                  </p>
                  <p className="mt-1.5 text-[13px] text-navy-300">{s.l}</p>
                </div>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-x">
          <Reveal>
            <SectionTitle center eyebrow="Değerlerimiz" title="Bizden ne bekleyebilirsiniz?" />
          </Reveal>
          <Stagger className="mt-10 grid gap-6 lg:grid-cols-3">
            {values.map((v) => (
              <Item key={v.t}>
                <div className="h-full rounded-2xl border border-navy-100 bg-sand-50 p-7">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy-900 text-brand-400">
                    <v.icon className="h-5.5 w-5.5" aria-hidden />
                  </span>
                  <h3 className="mt-5 font-heading text-[17.5px] font-bold text-navy-900">{v.t}</h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-navy-600">{v.d}</p>
                </div>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="border-t border-navy-100 bg-sand-50 py-16 sm:py-20">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <h2 className="font-heading text-[24px] font-extrabold text-navy-900">
                Yaptığımız işler
              </h2>
              <ul className="mt-5 space-y-3">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/hizmetlerimiz/${s.slug}`}
                      className="flex items-start gap-3 text-[15px] font-medium text-navy-700 transition hover:text-brand-600"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" aria-hidden />
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal dir="left">
              <h2 className="font-heading text-[24px] font-extrabold text-navy-900">
                Çalıştığımız bölgeler
              </h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {regions.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/hizmet-bolgeleri/${r.slug}`}
                    className="group rounded-2xl border border-navy-100 bg-white p-5 transition hover:border-navy-900 hover:bg-navy-900"
                  >
                    <span className="block font-heading text-[18px] font-extrabold text-navy-900 transition group-hover:text-white">
                      {r.city}
                    </span>
                    <span className="mt-1 block text-[12.5px] text-navy-500 transition group-hover:text-navy-300">
                      {r.districts.slice(0, 4).join(" • ")}
                    </span>
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CTABand />

      <JsonLd
        data={breadcrumbLd([
          { name: "Ana Sayfa", path: "/" },
          { name: "Hakkımızda", path: "/hakkimizda" },
        ])}
      />
    </>
  );
}
