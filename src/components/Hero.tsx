"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Phone, MessageCircle } from "lucide-react";
import { site, waLink, defaultWaText } from "@/lib/site";
import { images } from "@/lib/images";

const facts = [
  { k: "Hizmet bölgesi", v: "Adana · Mersin · Niğde · Aksaray" },
  { k: "Prefabrik model", v: "50 – 105 m² arası 4 tip" },
  { k: "Keşif ve teklif", v: "Ücretsiz, bağlayıcılığı yok" },
  { k: "Çalışma şekli", v: "Tek ekip, tek muhatap" },
];

const fade = (d: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay: d, ease: [0.22, 1, 0.36, 1] as const },
});

export default function Hero() {
  return (
    <section className="relative isolate bg-navy-950">
      <div className="lg:grid lg:min-h-[640px] lg:grid-cols-12">
        {/* GÖRSEL */}
        <div className="relative order-2 h-[280px] sm:h-[380px] lg:col-span-5 lg:h-auto xl:col-span-6">
          <Image
            src={images.hero}
            alt="Toros yaylalarında anahtar teslim prefabrik ev"
            fill
            priority
            sizes="(max-width:1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-linear-to-r from-navy-950 via-navy-950/25 to-transparent lg:from-navy-950 lg:via-navy-950/10"
            aria-hidden
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-navy-950 to-transparent lg:hidden" aria-hidden />
        </div>

        {/* METİN */}
        <div className="relative order-1 lg:col-span-7 xl:col-span-6">
          <div className="px-5 pb-14 pt-10 sm:px-8 lg:py-20 xl:py-24 lg:pl-[max(1.5rem,calc((100vw-78rem)/2+1.5rem))] lg:pr-14">
            <motion.p
              {...fade(0)}
              className="text-[12px] font-bold uppercase tracking-[0.2em] text-brand-400"
            >
              Prefabrik yapı &amp; dekorasyon
            </motion.p>

            <motion.h1
              {...fade(0.07)}
              className="mt-5 max-w-[16ch] text-[clamp(2.1rem,4.4vw,3.35rem)] font-extrabold leading-[1.08] tracking-tight text-white"
            >
              Anahtar teslim prefabrik ev ve yapı tadilatı
            </motion.h1>

            <motion.p
              {...fade(0.14)}
              className="mt-6 max-w-[52ch] text-[16px] leading-relaxed text-navy-200"
            >
              Arsanıza sıfırdan prefabrik ev kuruyor; mevcut binanızın çatısını, izolasyonunu
              ve iç dekorasyonunu tek ekiple yeniliyoruz. Keşiften teslime kadar tek iş
              programı, tek sorumlu.
            </motion.p>

            <motion.div {...fade(0.21)} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={`tel:${site.phones[0].tel}`}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-brand-500 px-7 py-4 text-[15.5px] font-bold text-white transition hover:bg-brand-600"
              >
                <Phone className="h-5 w-5" aria-hidden />
                {site.phones[0].label}
              </a>
              <a
                href={waLink(defaultWaText)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/25 px-7 py-4 text-[15.5px] font-bold text-white transition hover:border-white/50 hover:bg-white/10"
              >
                <MessageCircle className="h-5 w-5 text-emerald-400" aria-hidden />
                WhatsApp&apos;tan yazın
              </a>
            </motion.div>

            <motion.div {...fade(0.28)} className="mt-6">
              <Link
                href="/prefabrik-evler"
                className="group inline-flex items-center gap-2 text-[14.5px] font-bold text-navy-200 transition hover:text-white"
              >
                <span className="border-b border-white/25 pb-0.5 transition group-hover:border-white">
                  Prefabrik ev modellerini inceleyin
                </span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* KÜNYE ŞERİDİ */}
      <div className="relative z-10 border-t border-white/10 bg-navy-900">
        <div className="container-x">
          <dl className="grid divide-y divide-white/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-white/10">
            {facts.map((f, i) => (
              <div
                key={f.k}
                className={`py-5 lg:px-7 ${i === 0 ? "lg:pl-0" : ""} ${
                  i === facts.length - 1 ? "lg:pr-0" : ""
                } ${i % 2 === 1 ? "sm:border-l sm:border-white/10 sm:pl-6 lg:border-l lg:pl-7" : ""}`}
              >
                <dt className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-brand-400">
                  {f.k}
                </dt>
                <dd className="mt-1.5 text-[14.5px] font-semibold leading-snug text-white">
                  {f.v}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
