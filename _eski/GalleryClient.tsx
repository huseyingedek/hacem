"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, MapPin, ChevronLeft, ChevronRight } from "lucide-react";
import { gallery, galleryCategories, type GalleryItem } from "@/lib/gallery";

export default function GalleryClient() {
  const [cat, setCat] = useState("Tümü");
  const [idx, setIdx] = useState<number | null>(null);

  const items = useMemo(
    () => (cat === "Tümü" ? gallery : gallery.filter((g) => g.category === cat)),
    [cat]
  );

  const active: GalleryItem | null = idx === null ? null : items[idx] ?? null;
  const go = (d: number) =>
    setIdx((i) => (i === null ? null : (i + d + items.length) % items.length));

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {galleryCategories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => {
              setCat(c);
              setIdx(null);
            }}
            className={`rounded-xl px-4 py-2.5 text-[13.5px] font-bold transition ${
              cat === c
                ? "bg-navy-900 text-white shadow-md"
                : "bg-sand-100 text-navy-600 hover:bg-sand-200"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {items.map((g, i) => (
            <motion.button
              key={g.id}
              layout
              type="button"
              onClick={() => setIdx(i)}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.28 }}
              className="group overflow-hidden rounded-2xl border border-navy-100 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <span className="relative block aspect-4/3 overflow-hidden bg-navy-100">
                <Image
                  src={g.image}
                  alt={`${g.title} — ${g.city}`}
                  fill
                  sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-lg bg-navy-900/85 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur">
                  {g.category}
                </span>
              </span>
              <span className="block p-5">
                <span className="flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-wide text-brand-600">
                  <MapPin className="h-3.5 w-3.5" aria-hidden />
                  {g.city}
                </span>
                <span className="mt-1.5 block font-heading text-[16px] font-bold text-navy-900">
                  {g.title}
                </span>
                <span className="mt-1.5 line-clamp-2 block text-[13.5px] leading-relaxed text-navy-500">
                  {g.description}
                </span>
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] grid place-items-center bg-navy-950/85 p-4 backdrop-blur-sm"
            onClick={() => setIdx(null)}
          >
            <motion.div
              initial={{ scale: 0.94, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl overflow-hidden rounded-2xl bg-white"
            >
              <div className="relative aspect-16/10 bg-navy-100">
                <Image
                  src={active.image}
                  alt={`${active.title} — ${active.city}`}
                  fill
                  sizes="(max-width:1024px) 100vw, 900px"
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => setIdx(null)}
                  aria-label="Kapat"
                  className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-navy-900/80 text-white transition hover:bg-brand-500"
                >
                  <X className="h-5 w-5" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Önceki"
                  className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-navy-900 transition hover:bg-white"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Sonraki"
                  className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-navy-900 transition hover:bg-white"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden />
                </button>
              </div>
              <div className="p-6">
                <span className="flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wide text-brand-600">
                  <MapPin className="h-3.5 w-3.5" aria-hidden />
                  {active.city} · {active.category}
                </span>
                <h2 className="mt-2 font-heading text-[20px] font-extrabold text-navy-900">
                  {active.title}
                </h2>
                <p className="mt-2 text-[14.5px] leading-relaxed text-navy-600">
                  {active.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
