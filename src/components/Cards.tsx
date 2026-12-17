import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Ruler, BedDouble } from "lucide-react";
import Icon from "./Icon";
import { Badge } from "./ui";
import type { Service } from "@/lib/services";
import type { HouseModel } from "@/lib/models";

export function ServiceCard({ s, index = 0 }: { s: Service; index?: number }) {
  return (
    <Link
      href={`/hizmetlerimiz/${s.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-xl"
    >
      <div className="relative aspect-16/11 overflow-hidden bg-navy-50">
        <Image
          src={s.image}
          alt={`${s.title} görseli`}
          fill
          sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          priority={index < 2}
        />
        <span className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-xl bg-navy-900/90 text-brand-400 backdrop-blur transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white">
          <Icon name={s.icon} className="h-5.5 w-5.5" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-[18px] font-bold leading-snug text-navy-900 transition group-hover:text-brand-600">
          {s.title}
        </h3>
        <p className="mt-2.5 flex-1 text-[14px] leading-relaxed text-navy-500">{s.short}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-brand-600">
          Detayları gör
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

export function ModelCard({ m, index = 0 }: { m: HouseModel; index?: number }) {
  return (
    <Link
      href={`/prefabrik-evler/${m.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-xl"
    >
      <div className="relative aspect-10/7 overflow-hidden bg-navy-50">
        <Image
          src={m.image}
          alt={`${m.area} m² ${m.name} prefabrik ev modeli`}
          fill
          sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          priority={index < 2}
        />
        <span className="absolute left-4 top-4 rounded-lg bg-navy-900/90 px-2.5 py-1 text-[11.5px] font-bold text-white backdrop-blur">
          {m.typeLabel}
        </span>
        <span className="absolute right-4 top-4 rounded-lg bg-brand-500 px-2.5 py-1 text-[11.5px] font-bold text-white shadow">
          {m.badge}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-heading text-[18px] font-bold text-navy-900 transition group-hover:text-brand-600">
            {m.name}
          </h3>
          <span className="shrink-0 rounded-lg bg-brand-50 px-2.5 py-1 font-heading text-[15px] font-extrabold text-brand-600">
            {m.area} m²
          </span>
        </div>
        <p className="mt-2.5 flex-1 text-[14px] leading-relaxed text-navy-500">{m.summary}</p>
        <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl bg-sand-50 p-3 text-[11.5px] font-semibold text-navy-700">
          <span className="flex items-center gap-1.5">
            <BedDouble className="h-4 w-4 shrink-0 text-brand-500" aria-hidden />
            {m.rooms}
          </span>
          <span className="flex items-center gap-1.5">
            <Ruler className="h-4 w-4 shrink-0 text-brand-500" aria-hidden />
            {m.area} m²
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4 shrink-0 text-brand-500" aria-hidden />
            {m.duration}
          </span>
        </div>
        <span className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-brand-600">
          Plan ve fiyat teklifi
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

export function RegionCard({
  slug,
  city,
  tagline,
  districts,
  example,
}: {
  slug: string;
  city: string;
  tagline: string;
  districts: string[];
  example: string;
}) {
  return (
    <Link
      href={`/hizmet-bolgeleri/${slug}`}
      className="group flex h-full flex-col justify-between rounded-2xl border border-navy-100 bg-sand-50 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-navy-900 hover:bg-navy-900 hover:shadow-xl"
    >
      <div>
        <div className="mb-4 flex items-center justify-between">
          <Badge>{tagline}</Badge>
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-white text-navy-900 transition group-hover:bg-brand-500 group-hover:text-white">
            <ArrowRight className="h-4.5 w-4.5 -rotate-45" aria-hidden />
          </span>
        </div>
        <h3 className="font-heading text-[24px] font-extrabold text-navy-900 transition group-hover:text-white">
          {city}
        </h3>
        <p className="mt-2 text-[12.5px] font-semibold text-brand-600">
          {districts.slice(0, 5).join(" • ")}
        </p>
      </div>
      <p className="mt-5 border-t border-navy-100 pt-4 text-[12.5px] font-bold text-emerald-700 transition group-hover:border-white/15 group-hover:text-emerald-400">
        {example}
      </p>
    </Link>
  );
}
