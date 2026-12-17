import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-[0.16em] ${
        light ? "text-brand-300" : "text-brand-600"
      }`}
    >
      <span className="h-px w-7 bg-current opacity-60" aria-hidden />
      {children}
    </span>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  desc,
  center = false,
  light = false,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  desc?: ReactNode;
  center?: boolean;
  light?: boolean;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <div className={`${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <Tag
        className={`mt-3 text-[clamp(1.75rem,3.4vw,2.6rem)] font-extrabold leading-[1.15] ${
          light ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </Tag>
      {desc && (
        <p
          className={`mt-4 text-[16px] leading-relaxed ${
            light ? "text-navy-200" : "text-navy-600"
          }`}
        >
          {desc}
        </p>
      )}
    </div>
  );
}

export function Breadcrumbs({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <nav aria-label="Sayfa yolu" className="text-[13.5px]">
      <ol className="flex flex-wrap items-center gap-x-1 gap-y-0.5 text-navy-300">
        <li>
          <Link href="/" className="-my-1 inline-block py-1.5 transition hover:text-white">
            Ana Sayfa
          </Link>
        </li>
        {items.map((it) => (
          <li key={it.label} className="flex items-center gap-1">
            <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden />
            {it.href ? (
              <Link href={it.href} className="-my-1 inline-block py-1.5 transition hover:text-white">
                {it.label}
              </Link>
            ) : (
              <span className="font-semibold text-white">{it.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({
  eyebrow,
  title,
  desc,
  crumbs,
  image,
  imageAlt = "",
  children,
}: {
  eyebrow?: string;
  title: string;
  desc?: string;
  crumbs: { label: string; href?: string }[];
  /** Arka plan fotoğrafı — `images` dosyasından bir yol verin */
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-900 pb-16 pt-10 sm:pb-20 sm:pt-12">
      {image && (
        <>
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-linear-to-r from-navy-950 via-navy-950/80 to-navy-950/25"
            aria-hidden
          />
          <div
            className="absolute inset-0 bg-linear-to-t from-navy-950/85 via-navy-950/10 to-navy-950/55"
            aria-hidden
          />
        </>
      )}
      <div
        className={`pointer-events-none absolute inset-0 grid-pattern ${image ? "opacity-25" : "opacity-70"}`}
        aria-hidden
      />
      {!image && (
        <>
          <div
            className="pointer-events-none absolute -right-32 -top-40 h-[28rem] w-[28rem] rounded-full bg-brand-500/15 blur-3xl"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl"
            aria-hidden
          />
        </>
      )}
      <div className="container-x relative z-10">
        <Breadcrumbs items={crumbs} />
        <div className="mt-7 max-w-3xl">
          {eyebrow && <Eyebrow light>{eyebrow}</Eyebrow>}
          <h1 className="mt-3 text-[clamp(1.9rem,4.4vw,3.1rem)] font-extrabold leading-[1.12] text-white">
            {title}
          </h1>
          {desc && (
            <p className="mt-5 text-[16.5px] leading-relaxed text-navy-200">{desc}</p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}

export function Badge({
  children,
  tone = "brand",
}: {
  children: ReactNode;
  tone?: "brand" | "navy" | "emerald" | "white";
}) {
  const tones = {
    brand: "bg-brand-50 text-brand-700 ring-brand-200",
    navy: "bg-navy-50 text-navy-700 ring-navy-200",
    emerald: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    white: "bg-white/10 text-white ring-white/20",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11.5px] font-bold ring-1 ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
