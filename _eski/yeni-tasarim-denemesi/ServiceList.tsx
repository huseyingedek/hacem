"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/services";

export default function ServiceList() {
  const [active, setActive] = useState(0);
  const cur = services[active];

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      {/* numaralı liste */}
      <ul className="lg:col-span-7">
        {services.map((s, i) => (
          <li key={s.slug} className="border-t border-line last:border-b">
            <Link
              href={`/hizmetlerimiz/${s.slug}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group flex items-start gap-5 py-6 transition-colors sm:gap-7 sm:py-7"
            >
              <span
                className={`sec-no mt-2 w-7 shrink-0 transition-colors ${
                  active === i ? "text-clay-600" : "text-ink-500"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* mobilde küçük görsel */}
              <span className="relative block h-16 w-20 shrink-0 overflow-hidden bg-paper-300 lg:hidden">
                <Image
                  src={s.image}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </span>

              <span className="min-w-0 flex-1">
                <span className="flex items-start justify-between gap-4">
                  <span
                    className={`font-display text-[clamp(1.15rem,2.2vw,1.65rem)] leading-tight transition-colors ${
                      active === i ? "text-clay-600" : "text-ink-900"
                    }`}
                  >
                    {s.title}
                  </span>
                  <ArrowUpRight
                    className={`mt-1 h-5 w-5 shrink-0 transition-all duration-300 ${
                      active === i ? "text-clay-500 opacity-100" : "text-ink-500 opacity-40"
                    } group-hover:translate-x-0.5 group-hover:-translate-y-0.5`}
                    aria-hidden
                  />
                </span>
                <span className="mt-2 block max-w-lg text-[14px] leading-relaxed text-ink-500">
                  {s.short}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* sabit görsel paneli */}
      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-28">
          <div className="relative aspect-3/4 w-full overflow-hidden bg-paper-300">
            <AnimatePresence mode="wait">
              <motion.div
                key={cur.slug}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={cur.image}
                  alt={`${cur.title} uygulaması`}
                  fill
                  sizes="40vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex items-center justify-between border-x border-b border-line px-4 py-3">
            <span className="sec-no text-ink-500">{String(active + 1).padStart(2, "0")}</span>
            <span className="truncate pl-4 text-[13px] text-ink-700">{cur.title}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
