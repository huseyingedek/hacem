"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ModelCard } from "./Cards";
import { models } from "@/lib/models";

const filters = [
  { key: "all", label: "Tümü" },
  { key: "tek-katli", label: "Tek Katlı" },
  { key: "dubleks", label: "Dubleks" },
] as const;

export default function ModelsGrid() {
  const [f, setF] = useState<string>("all");
  const list = f === "all" ? models : models.filter((m) => m.type === f);

  return (
    <>
      <div className="inline-flex rounded-xl bg-sand-100 p-1.5">
        {filters.map((x) => (
          <button
            key={x.key}
            type="button"
            onClick={() => setF(x.key)}
            className={`rounded-lg px-5 py-2.5 text-[13.5px] font-bold transition ${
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
