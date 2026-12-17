"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ModelCard } from "./Cards";
import { models } from "@/lib/models";

const filters = [
  { key: "all", label: "Tümü" },
  { key: "yayla", label: "Yayla & Bağ Evi" },
  { key: "kalici", label: "Kalıcı Konut" },
] as const;

export default function ModelsGrid() {
  const [f, setF] = useState<string>("all");
  const list =
    f === "all"
      ? models
      : f === "yayla"
        ? models.filter((m) => m.area <= 75)
        : models.filter((m) => m.area > 75);

  return (
    <>
      <div className="inline-flex max-w-full flex-wrap gap-1 rounded-xl bg-sand-100 p-1.5">
        {filters.map((x) => (
          <button
            key={x.key}
            type="button"
            onClick={() => setF(x.key)}
            className={`rounded-lg px-4 py-2.5 text-[13px] font-bold whitespace-nowrap transition sm:px-5 sm:text-[13.5px] ${
              f === x.key ? "bg-navy-900 text-white shadow-sm" : "text-navy-600 hover:text-navy-900"
            }`}
          >
            {x.label}
          </button>
        ))}
      </div>

      <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((m, i) => (
            <motion.div
              key={m.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.26 }}
            >
              <ModelCard m={m} index={i} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
