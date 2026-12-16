import Link from "next/link";
import { Phone, MessageCircle, ArrowRight } from "lucide-react";
import { site, waLink, defaultWaText } from "@/lib/site";
import Reveal from "./Reveal";

export default function CTABand({
  title = "Projeniz için ücretsiz keşif planlayalım",
  desc = "Adana, Mersin, Niğde ve Aksaray genelinde yerinde ölçüm yapıyor, aynı hafta içinde yazılı fiyat teklifinizi iletiyoruz.",
}: {
  title?: string;
  desc?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-16 sm:py-20">
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-60" aria-hidden />
      <div
        className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-brand-500/20 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl"
        aria-hidden
      />
      <div className="container-x relative z-10">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-[clamp(1.6rem,3vw,2.3rem)] font-extrabold leading-tight text-white">
                {title}
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-navy-200">{desc}</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
              <Link
                href="/teklif-al"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand-500 px-6 py-4 text-[15px] font-bold text-white shadow-lg shadow-brand-500/25 transition hover:-translate-y-0.5 hover:bg-brand-600"
              >
                Keşif Talebi
                <ArrowRight className="h-4.5 w-4.5" aria-hidden />
              </Link>
              <a
                href={`tel:${site.phones[0].tel}`}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/20 bg-white/5 px-6 py-4 text-[15px] font-bold text-white backdrop-blur transition hover:bg-white/15"
              >
                <Phone className="h-4.5 w-4.5 text-brand-400" aria-hidden />
                {site.phones[0].label}
              </a>
              <a
                href={waLink(defaultWaText)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-emerald-600 px-6 py-4 text-[15px] font-bold text-white transition hover:bg-emerald-700"
              >
                <MessageCircle className="h-4.5 w-4.5" aria-hidden />
                WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
