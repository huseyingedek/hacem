import Link from "next/link";
import { PageHero } from "@/components/ui";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";
import { pageMeta, JsonLd, breadcrumbLd } from "@/lib/seo";
import { images } from "@/lib/images";

export const metadata = pageMeta({
  title: "Gizlilik Politikası ve KVKK Aydınlatma Metni",
  description:
    "Hacem-Al Prefabrik Yapı Dekorasyon olarak kişisel verilerinizi nasıl işlediğimize dair aydınlatma metni ve gizlilik politikası.",
  path: "/gizlilik-politikasi",
});

const blocks: { h: string; p: string[] }[] = [
  {
    h: "Veri sorumlusu",
    p: [
      `${site.name} ("Hacem-Al"), 6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında veri sorumlusu sıfatıyla hareket eder. Bu metin, web sitemiz üzerinden ilettiğiniz bilgilerin hangi amaçla işlendiğini açıklamak için hazırlanmıştır.`,
    ],
  },
  {
    h: "Hangi verileri topluyoruz?",
    p: [
      "Web sitemizdeki keşif ve teklif formunu doldurduğunuzda adınız, telefon numaranız, bulunduğunuz şehir ve ilçe ile projenize dair yazdığınız açıklamaları iletmiş olursunuz. Formu göndermeniz hâlinde bu bilgiler, tarafınızca başlatılan WhatsApp veya e-posta mesajının içeriği olarak bize ulaşır.",
      "Sitemiz; reklam takibi, profilleme veya üçüncü taraf analiz amacıyla çerez kullanmaz. Barındırma sağlayıcısının teknik kayıtları (sunucu günlükleri) dışında arka planda veri toplanmaz.",
    ],
  },
  {
    h: "Verileri hangi amaçla kullanıyoruz?",
    p: [
      "İlettiğiniz bilgiler yalnızca talebinize dönüş yapmak, keşif randevusu planlamak, fiyat teklifi hazırlamak ve iş süreci boyunca sizinle iletişim kurmak için kullanılır. Bu bilgiler pazarlama listesine eklenmez, satılmaz ve üçüncü kişilerle paylaşılmaz.",
    ],
  },
  {
    h: "Saklama süresi",
    p: [
      "Talebiniz sonuçlandıktan sonra iletişim bilgileriniz, yasal saklama yükümlülükleri ve olası garanti süreçleri için gerekli olan süre boyunca saklanır; bu sürenin sonunda silinir.",
    ],
  },
  {
    h: "Haklarınız",
    p: [
      "KVKK'nın 11. maddesi uyarınca kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, düzeltilmesini veya silinmesini isteme haklarına sahipsiniz. Taleplerinizi aşağıdaki iletişim kanallarından bize iletebilirsiniz.",
    ],
  },
];

export default function GizlilikPage() {
  return (
    <>
      <PageHero
        eyebrow="Yasal"
        title="Gizlilik politikası ve KVKK aydınlatma metni"
        desc="Web sitemiz üzerinden ilettiğiniz bilgilerin nasıl işlendiğini açıkça anlatmak istiyoruz."
        crumbs={[{ label: "Gizlilik Politikası" }]}
        image={images.hizmet["alci-siva"]}
        imageAlt=""
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="container-x max-w-3xl">
          {blocks.map((b, i) => (
            <Reveal key={b.h} delay={i * 0.04}>
              <article className="mb-10">
                <h2 className="font-heading text-[21px] font-extrabold text-navy-900">{b.h}</h2>
                <div className="prose-tr mt-3 text-[15.5px] text-navy-600">
                  {b.p.map((t) => (
                    <p key={t.slice(0, 24)}>{t}</p>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}

          <Reveal>
            <div className="rounded-2xl border border-navy-100 bg-sand-50 p-6 sm:p-7">
              <h2 className="font-heading text-[18px] font-extrabold text-navy-900">İletişim</h2>
              <ul className="mt-4 space-y-2 text-[15px] text-navy-700">
                {site.phones.map((p) => (
                  <li key={p.tel}>
                    <a href={`tel:${p.tel}`} className="font-semibold hover:text-brand-600">
                      {p.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${site.email}`} className="font-semibold hover:text-brand-600">
                    {site.email}
                  </a>
                </li>
              </ul>
              <Link
                href="/iletisim"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-[14px] font-bold text-white transition hover:bg-brand-500"
              >
                İletişim sayfası
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <JsonLd
        data={breadcrumbLd([
          { name: "Ana Sayfa", path: "/" },
          { name: "Gizlilik Politikası", path: "/gizlilik-politikasi" },
        ])}
      />
    </>
  );
}
