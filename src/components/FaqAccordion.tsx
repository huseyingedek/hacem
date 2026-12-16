"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Plus } from "lucide-react";
import type { Faq } from "@/lib/faq";

export default function FaqAccordion({
  items,
  defaultOpen = 0,
}: {
  items: Faq[];
  defaultOpen?: number | null;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);

  return (
    <div className="divide-y divide-navy-100 overflow-hidden rounded-2xl border border-navy-100 bg-white">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition hover:bg-sand-50 sm:px-6"
              >
                <span className="text-[15.5px] font-bold text-navy-900">{f.q}</span>
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-300 ${
                    isOpen ? "rotate-45 bg-brand-500 text-white" : "bg-sand-100 text-navy-600"
                  }`}
                >
                  <Plus className="h-4 w-4" aria-hidden />
                </span>
              </button>
            </h3>
            {/* Cevap her zaman HTML'e basılır, sadece yüksekliği kapanır.
                Koşullu render edilirse kapalı cevaplar sayfa kaynağında hiç
                yer almaz; Google göremez ve SSS şeması sayfadaki içerikle
                uyuşmaz. */}
            <motion.div
              initial={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
              animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <p className="px-5 pb-6 text-[15px] leading-relaxed text-navy-600 sm:px-6">
                {f.a}
              </p>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
