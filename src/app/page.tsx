import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Check, Phone, MessageCircle, Pointer, Sparkles } from "lucide-react";
import Hero from "@/components/Hero";
import Reveal, { Stagger, Item } from "@/components/Reveal";
import { SectionTitle } from "@/components/ui";
import { ServiceCard, ModelCard, RegionCard } from "@/components/Cards";
import BeforeAfter from "@/components/BeforeAfter";
import FaqAccordion from "@/components/FaqAccordion";
import CTABand from "@/components/CTABand";
import { services } from "@/lib/services";
import { models } from "@/lib/models";
import { regions } from "@/lib/regions";
import { generalFaqs } from "@/lib/faq";
import { JsonLd, faqLd, absUrl } from "@/lib/seo";
import { site, waLink, defaultWaText } from "@/lib/site";
import { images } from "@/lib/images";

const steps = [
  { n: "01", t: "Ücretsiz keşif", d: "Arsanıza veya binanıza gelip ölçüm, zemin ve ulaşım kontrolü yapıyoruz." },
  { n: "02", t: "Yazılı teklif", d: "Kalem kalem malzeme ve işçilik dökümü, net takvimle birlikte." },
  { n: "03", t: "Planlama", d: "Oda planı, malzeme seçimi ve iş programının birlikte netleştirilmesi." },
  { n: "04", t: "Uygulama", d: "Tek ekip, tek muhatap; günlük ilerleme bilgisi ve fotoğraflı takip." },
  { n: "05", t: "Kontrol", d: "Kontrol listesi, su testi ve detay rötuşlarının tamamlanması." },
  { n: "06", t: "Anahtar teslim", d: "Temiz alan teslimi ve işçilik garanti belgesinin verilmesi." },
];

const reasons = [
  "Dört ilde kendi mobil keşif ve montaj ekibimiz",
  "Bölgenin iklimine göre seçilen yalıtım paketi",
  "Sözleşmede yazan fiyat; iş ortasında sürpriz kalem yok",
  "Prefabrikten dekorasyona kadar tek muhatap",
  "TSE belgeli, 1. sınıf çatı, yalıtım ve boya malzemeleri",
  "İş bitiminde tertemiz alan teslimi",
];

const featured = services.filter((s) =>
  ["prefabrik-evler", "cati-ve-cati-tamirati"].includes(s.slug),
);
const rest = services.filter(
  (s) => !["prefabrik-evler", "cati-ve-cati-tamirati"].includes(s.slug),
);

export default function Home() {
  return (
    <>
      <Hero />

      {/* HİZMETLER */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-x">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionTitle
                eyebrow="Uçtan uca yapı, izolasyon ve dekorasyon"
                title="Hizmetlerimiz"
                desc="Çatı ve çatı tamiratından dam izolasyonuna, ısı yalıtımından alçıpan, alçı-sıva, boya ve anahtar teslim bina tadilatına kadar tüm işleriniz uzman ekibimizde."
              />
              <Link
                href="/hizmetlerimiz"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-navy-200 px-5 py-3 text-[14px] font-bold text-navy-800 transition hover:border-navy-900 hover:bg-navy-900 hover:text-white"
              >
                Tüm hizmetler
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </Reveal>

          <Stagger className="mt-12 grid gap-6 lg:grid-cols-2">
            {featured.map((s, i) => (
              <Item key={s.slug}>
                <ServiceCard s={s} index={i} />
              </Item>
            ))}
          </Stagger>

          <Stagger className="mt-6 grid gap-x-8 border-t border-navy-100 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((s) => (
              <Item key={s.slug}>
                <Link
                  href={`/hizmetlerimiz/${s.slug}`}
                  className="group flex items-start gap-4 border-b border-navy-100 py-5 transition"
                >
                  <span className="relative mt-0.5 h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-navy-50">
                    <Image
                      src={s.image}
                      alt=""
                      fill
                      sizes="56px"
                      className="object-cover transition duration-500 group-hover:scale-110"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-heading text-[15.5px] font-bold leading-snug text-navy-900 transition group-hover:text-brand-600">
                      {s.title}
                    </span>
                    <span className="mt-1 block text-[13.5px] leading-relaxed text-navy-500">
                      {s.short}
                    </span>
                  </span>
                  <ArrowRight
                    className="mt-1 h-4 w-4 shrink-0 text-navy-300 transition group-hover:translate-x-1 group-hover:text-brand-500"
                    aria-hidden
                  />
                </Link>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      {/* PREFABRİK MODELLER */}
      <section className="border-y border-navy-100 bg-sand-50 py-20 sm:py-24">
        <div className="container-x">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionTitle
                eyebrow="Yayla, bağ ve müstakil arsa çözümleri"
                title="Prefabrik ev modellerimiz"
                desc="Akdeniz'in yaylalarından İç Anadolu'nun kış şartlarına kadar her iklime uyumlu, yüksek taşyünü yalıtımlı anahtar teslim prefabrik evler."
              />
              <Link
                href="/prefabrik-evler"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-[14px] font-bold text-white transition hover:bg-brand-500"
              >
                Tüm modeller
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </Reveal>

          <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {models.map((m, i) => (
              <Item key={m.slug}>
                <ModelCard m={m} index={i} />
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ÇATI TAMİRATI — öne çıkan hizmet */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-x">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-navy-100 bg-navy-900">
              <div className="grid lg:grid-cols-2">
                <div className="relative order-1 h-56 sm:h-72 lg:order-2 lg:h-auto lg:min-h-[420px]">
                  <Image
                    src={images.hizmet["cati-ve-cati-tamirati"]}
                    alt="Çatı aktarma ve kiremit değişimi yapan usta ekip"
                    fill
                    sizes="(max-width:1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-linear-to-t from-navy-900 via-navy-900/20 to-transparent lg:bg-linear-to-r lg:from-navy-900 lg:via-navy-900/25 lg:to-transparent"
                    aria-hidden
                  />
                </div>

                <div className="order-2 p-7 sm:p-10 lg:order-1 lg:p-12">
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.2em] text-brand-400">
                    En çok yaptığımız iş
                  </p>
                  <h2 className="mt-3 font-heading text-[26px] font-extrabold leading-tight text-white sm:text-[32px]">
                    Çatı yapımı ve çatı tamiratı
                  </h2>
                  <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-navy-200">
                    Akıtan çatıyı tek seferde çözüyoruz. Keşifte sorunun kaynağını
                    gösteriyor, yapılacak işi ve süresini net söylüyoruz. Küçük
                    tamirattan komple çatı aktarmaya kadar her ölçekte iş alıyoruz.
                  </p>

                  <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    {[
                      "Çatı aktarma ve yenileme",
                      "Kiremit ve şıngıl değişimi",
                      "Çatı akıntısı tamiri",
                      "Dere, oluk ve iniş borusu yenileme",
                      "Çatı altı ısı yalıtımı",
                      "Baca dibi ve mahya onarımı",
                    ].map((t) => (
                      <li key={t} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand-400"
                          aria-hidden
                        />
                        <span className="text-[14.5px] leading-snug text-white">{t}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={`tel:${site.phones[0].tel}`}
                      className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-brand-500 px-6 py-3.5 text-[15px] font-bold text-white transition hover:bg-brand-600"
                    >
                      <Phone className="h-4.5 w-4.5" aria-hidden />
                      Çatı için ara
                    </a>
                    <Link
                      href="/hizmetlerimiz/cati-ve-cati-tamirati"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 px-6 py-3.5 text-[15px] font-bold text-white transition hover:border-white/50 hover:bg-white/10"
                    >
                      Çatı hizmetlerimiz
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* NEDEN BİZ + SÜREÇ */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <SectionTitle
                  eyebrow="Neden Hacem-Al?"
                  title="Tek muhatap, net fiyat, zamanında teslim"
                  desc="Yapı işlerinde asıl yorucu olan koordinasyondur. Biz iş programını kurar, ekipleri sıraya sokar ve çıkan her konuyu size tek kanaldan iletiriz."
                />
              </Reveal>
              <Stagger className="mt-8 space-y-3.5">
                {reasons.map((r) => (
                  <Item key={r}>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" aria-hidden />
                      <span className="text-[15px] font-medium leading-relaxed text-navy-700">
                        {r}
                      </span>
                    </div>
                  </Item>
                ))}
              </Stagger>
              <Reveal delay={0.1}>
                <Link
                  href="/hakkimizda"
                  className="mt-8 inline-flex items-center gap-2 rounded-xl bg-navy-900 px-6 py-3.5 text-[14.5px] font-bold text-white transition hover:bg-brand-500"
                >
                  Hakkımızda
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-navy-100 bg-sand-50 p-6 sm:p-9">
                <p className="text-[11.5px] font-bold uppercase tracking-[0.18em] text-brand-600">
                  Keşiften teslime
                </p>
                <h3 className="mt-2 font-heading text-[21px] font-extrabold text-navy-900">
                  Altı adımda çalışıyoruz
                </h3>
                <Stagger className="mt-7 space-y-0">
                  {steps.map((s, i) => (
                    <Item key={s.n}>
                      <div className="relative flex gap-5 pb-7 last:pb-0">
                        {i < steps.length - 1 && (
                          <span
                            className="absolute left-[17px] top-9 bottom-0 w-px bg-navy-200"
                            aria-hidden
                          />
                        )}
                        <span className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-navy-900 font-heading text-[13px] font-extrabold text-white">
                          {i + 1}
                        </span>
                        <span className="min-w-0 pt-1">
                          <span className="block font-heading text-[16px] font-bold text-navy-900">
                            {s.t}
                          </span>
                          <span className="mt-1.5 block text-[14px] leading-relaxed text-navy-500">
                            {s.d}
                          </span>
                        </span>
                      </div>
                    </Item>
                  ))}
                </Stagger>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ÖNCESİ / SONRASI */}
      <section className="border-y border-navy-100 bg-sand-50 py-20 sm:py-24">
        <div className="container-x">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal dir="right">
                <SectionTitle
                  eyebrow="Farkı kendi gözünüzle görün"
                  title="Öncesi & sonrası dönüşümlerimiz"
                  desc="Eskiyen, su akıtan çatılardan ham sıvalı mekânlara kadar yaşam alanlarınızı modern ve uzun ömürlü hale getiriyoruz. Çubuğu sağa-sola kaydırarak farkı inceleyin."
                />
                <ul className="mt-7 space-y-3">
                  {[
                    "Zamanında ve söz verilen bütçede anahtar teslim",
                    "TSE belgeli 1. sınıf yalıtım, çatı ve boya malzemeleri",
                    "İş bitiminde tertemiz alan teslimi",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-3">
                      <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" aria-hidden />
                      <span className="text-[14.5px] font-semibold text-navy-800">{t}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/hizmetlerimiz/tadilat-anahtar-teslim"
                  className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand-500 px-6 py-3.5 text-[14.5px] font-bold text-white transition hover:bg-brand-600"
                >
                  Tadilat hizmetimizi inceleyin
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <Reveal dir="left" delay={0.08}>
                <BeforeAfter
                  before={images.oncesi}
                  after={images.sonrasi}
                  beforeAlt="Tadilat öncesi ham ve yıpranmış iç mekân"
                  afterAlt="Tadilat sonrası asma tavanlı modern salon"
                />
                <p className="mt-3 flex items-center justify-center gap-2 text-[12.5px] text-navy-500">
                  <Pointer className="h-4 w-4 text-brand-500" aria-hidden />
                  Karşılaştırmak için mavi tutamacı sağa veya sola sürükleyin
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* BÖLGELER */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-x">
          <Reveal>
            <SectionTitle
              eyebrow="Çukurova ve İç Anadolu hizmet ağımız"
              title="Hizmet bölgelerimiz"
              desc="Dört ilde mobil keşif ve montaj ekiplerimizle aynı hafta içinde yerinde ölçüm yapıyor, iklim koşullarına en uygun yapı çözümünü sunuyoruz."
            />
          </Reveal>

          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-center">
            <Stagger className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {regions.map((r) => (
                <Item key={r.slug}>
                  <RegionCard
                    slug={r.slug}
                    city={r.city}
                    tagline={r.tagline}
                    districts={r.districts}
                    example={`Örnek: ${r.exampleWork}`}
                  />
                </Item>
              ))}
            </Stagger>
            <Reveal dir="left" className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-navy-100 bg-sand-50">
                <Image
                  src={images.harita}
                  alt="Adana, Mersin, Niğde ve Aksaray hizmet bölgeleri haritası"
                  width={1000}
                  height={760}
                  className="h-auto w-full"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* İLETİŞİM */}
      <section id="iletisim-bolumu" className="relative overflow-hidden bg-navy-900 py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-0 grid-pattern opacity-60" aria-hidden />
        <div className="container-x relative z-10">
          <div className="overflow-hidden rounded-3xl bg-white shadow-2xl lg:grid lg:grid-cols-12">
            <div className="bg-navy-950 p-8 text-white sm:p-10 lg:col-span-5">
              <span className="inline-block rounded-lg bg-brand-500/20 px-3 py-1 text-[11.5px] font-bold uppercase tracking-wider text-brand-300">
                Adana • Mersin • Niğde • Aksaray
              </span>
              <h2 className="mt-4 text-[clamp(1.5rem,2.6vw,2rem)] font-extrabold leading-tight">
                Ücretsiz yerinde keşif ve fiyat teklifi alın
              </h2>
              <p className="mt-4 text-[14.5px] leading-relaxed text-navy-300">
                Bizi arayın ya da WhatsApp&apos;tan arsanızın veya mevcut durumun fotoğrafını
                gönderin; ekibimiz adresinize gelerek ücretsiz ölçüm yapsın ve net maliyet
                hesabı çıkarsın.
              </p>
              <div className="mt-8 space-y-4">
                {site.phones.map((p, i) => (
                  <a key={p.tel} href={`tel:${p.tel}`} className="group flex items-center gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/10 text-brand-400 transition group-hover:bg-brand-500 group-hover:text-white">
                      <Phone className="h-5 w-5" aria-hidden />
                    </span>
                    <span>
                      <span className="block text-[11.5px] text-navy-400">
                        {i === 0 ? "Keşif hattı" : "Usta hattı"}
                      </span>
                      <span className="block font-heading text-[18px] font-bold">{p.label}</span>
                    </span>
                  </a>
                ))}
                <a
                  href={waLink(defaultWaText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-500/20 text-emerald-400 transition group-hover:bg-emerald-600 group-hover:text-white">
                    <MessageCircle className="h-5 w-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-[11.5px] text-navy-400">WhatsApp</span>
                    <span className="block font-heading text-[16px] font-bold">
                      Fotoğraf gönderip teklif alın
                    </span>
                  </span>
                </a>
              </div>
              <p className="mt-10 border-t border-white/10 pt-5 text-[12.5px] text-navy-400">
                {site.hours} — dört ilde mobil ekip
              </p>
            </div>

            <div className="p-8 sm:p-10 lg:col-span-7">
              <h3 className="font-heading text-[20px] font-extrabold text-navy-900">
                Aradıktan sonra nasıl ilerliyor?
              </h3>
              <p className="mt-2 text-[14.5px] text-navy-500">
                Keşif ve teklif ücretsizdir, hiçbir bağlayıcılığı yoktur.
              </p>
              <ol className="mt-7 space-y-5">
                {[
                  {
                    t: "Telefonda kısa bir ön görüşme",
                    d: "Hangi iş, hangi ilçe, yaklaşık metrekare — bunları konuşup gerçekçi bir fiyat aralığı paylaşırız.",
                  },
                  {
                    t: "Aynı hafta içinde yerinde keşif",
                    d: "Bölge ekibimiz adresinize gelir; ölçüm, zemin ve ulaşım kontrolü yapar, fotoğraflı tespit çıkarır.",
                  },
                  {
                    t: "Kalem kalem yazılı teklif",
                    d: "Malzeme ve işçilik ayrı ayrı yazılır, iş takvimi belirlenir. Sürpriz ara kalem çıkmaz.",
                  },
                  {
                    t: "Onayınızla iş programı başlar",
                    d: "Tek ekip, tek muhatap. Günlük ilerlemeyi fotoğraflarla paylaşırız.",
                  },
                ].map((x, i) => (
                  <li key={x.t} className="flex gap-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-navy-900 font-heading text-[14px] font-extrabold text-white">
                      {i + 1}
                    </span>
                    <span>
                      <span className="block font-heading text-[16px] font-bold text-navy-900">
                        {x.t}
                      </span>
                      <span className="mt-1 block text-[14px] leading-relaxed text-navy-500">
                        {x.d}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={`tel:${site.phones[0].tel}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand-500 px-6 py-4 text-[15px] font-bold text-white shadow-lg shadow-brand-500/25 transition hover:-translate-y-0.5 hover:bg-brand-600"
                >
                  <Phone className="h-4.5 w-4.5" aria-hidden />
                  {site.phones[0].label}
                </a>
                <a
                  href={waLink(defaultWaText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-emerald-600 px-6 py-4 text-[15px] font-bold text-white transition hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4.5 w-4.5" aria-hidden />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SSS */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Reveal>
                <SectionTitle
                  eyebrow="Merak edilenler"
                  title="Sık sorulan sorular"
                  desc="Aradığınız cevabı bulamadıysanız telefonla veya WhatsApp'tan sorabilirsiniz."
                />
                <Link
                  href="/sss"
                  className="mt-7 inline-flex items-center gap-2 rounded-xl border border-navy-200 px-5 py-3 text-[14px] font-bold text-navy-800 transition hover:border-navy-900 hover:bg-navy-900 hover:text-white"
                >
                  Tüm sorular
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <Reveal delay={0.08}>
                <FaqAccordion items={generalFaqs.slice(0, 6)} />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <CTABand />

      <JsonLd
        data={[
          faqLd(generalFaqs.slice(0, 6)),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Prefabrik ev modelleri",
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
