import Link from "next/link";
import { Phone, MessageCircle, MapPin, Mail, Clock, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
import { site, waLink, defaultWaText } from "@/lib/site";
import { services } from "@/lib/services";
import { regions } from "@/lib/regions";

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-navy-300">
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-60" aria-hidden />
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-brand-500/10 blur-3xl"
        aria-hidden
      />

      <div className="container-x relative z-10 pt-16 pb-10">
        <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo variant="light" />
            <p className="mt-5 max-w-sm text-[14.5px] leading-relaxed">
              Adana, Mersin, Niğde ve Aksaray&apos;da anahtar teslim prefabrik ev yapımı ve
              kurulumu, çatı tamiratı, dam izolasyonu, ısı yalıtımı, alçıpan, alçı-sıva ve
              boya işlerinde tek muhatap çözüm ortağınız.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {site.phones.map((p) => (
                <a
                  key={p.tel}
                  href={`tel:${p.tel}`}
                  className="flex items-center gap-2 rounded-xl bg-white/5 px-3.5 py-2.5 text-[13.5px] font-bold text-white ring-1 ring-white/10 transition hover:bg-brand-500 hover:ring-brand-500"
                >
                  <Phone className="h-4 w-4" aria-hidden />
                  {p.label}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-heading text-[15px] font-bold text-white">Hizmetlerimiz</h2>
            <ul className="mt-4 space-y-1.5 text-[14px] sm:space-y-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/hizmetlerimiz/${s.slug}`}
                    className="-my-1 inline-block py-1.5 transition hover:text-brand-400"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-heading text-[15px] font-bold text-white">Bölgeler</h2>
            <ul className="mt-4 space-y-1.5 text-[14px] sm:space-y-2.5">
              {regions.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/hizmet-bolgeleri/${r.slug}`}
                    className="-my-1 inline-block py-1.5 transition hover:text-brand-400"
                  >
                    {r.city}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="mt-7 font-heading text-[15px] font-bold text-white">Kurumsal</h2>
            <ul className="mt-4 space-y-1.5 text-[14px] sm:space-y-2.5">
              <li><Link href="/hakkimizda" className="-my-1 inline-block py-1.5 transition hover:text-brand-400">Hakkımızda</Link></li>
              <li><Link href="/sss" className="-my-1 inline-block py-1.5 transition hover:text-brand-400">Sık Sorulan Sorular</Link></li>
              <li><Link href="/iletisim" className="-my-1 inline-block py-1.5 transition hover:text-brand-400">İletişim</Link></li>
              <li><Link href="/gizlilik-politikasi" className="-my-1 inline-block py-1.5 transition hover:text-brand-400">Gizlilik & KVKK</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-heading text-[15px] font-bold text-white">İletişim & Keşif</h2>
            <ul className="mt-4 space-y-4 text-[14px]">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" aria-hidden />
                <span>Adana • Mersin • Niğde • Aksaray genelinde ücretsiz yerinde keşif</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" aria-hidden />
                <span>{site.hours}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" aria-hidden />
                <a href={`mailto:${site.email}`} className="-my-1 inline-block py-1.5 transition hover:text-brand-400">
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden />
                <a
                  href={waLink(defaultWaText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-emerald-300"
                >
                  WhatsApp&apos;tan fotoğraf gönderip teklif alın
                </a>
              </li>
            </ul>
            <Link
              href="/teklif-al"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-[14px] font-bold text-white transition hover:bg-brand-600"
            >
              Teklif Al
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-7 text-[12.5px] text-navy-400 sm:flex-row">
          <p>© {YEAR} {site.name}. Tüm hakları saklıdır.</p>
          <p className="text-center sm:text-right">
            Prefabrik ev • Çatı • Dam izolasyonu • Isı yalıtımı • Alçıpan • Alçı-sıva • Boya • Anahtar teslim tadilat
          </p>
        </div>
      </div>
    </footer>
  );
}
