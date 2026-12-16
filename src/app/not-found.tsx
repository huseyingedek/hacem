import Link from "next/link";
import { Home, ArrowRight } from "lucide-react";
import { services } from "@/lib/services";

export const metadata = { title: "Sayfa bulunamadı" };

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-24">
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-60" aria-hidden />
      <div className="container-x relative z-10 text-center">
        <p className="font-heading text-[clamp(4rem,12vw,8rem)] font-extrabold leading-none text-brand-500">
          404
        </p>
        <h1 className="mt-4 text-[clamp(1.5rem,3vw,2.2rem)] font-extrabold text-white">
          Aradığınız sayfa bulunamadı
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-relaxed text-navy-300">
          Bağlantı değişmiş veya sayfa kaldırılmış olabilir. Aşağıdan hizmetlerimize ya da ana
          sayfaya dönebilirsiniz.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-6 py-3.5 text-[14.5px] font-bold text-white transition hover:bg-brand-600"
          >
            <Home className="h-4 w-4" aria-hidden />
            Ana sayfa
          </Link>
          <Link
            href="/teklif-al"
            className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-[14.5px] font-bold text-white transition hover:bg-white/20"
          >
            Teklif al
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <div className="mx-auto mt-12 flex max-w-3xl flex-wrap justify-center gap-2">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/hizmetlerimiz/${s.slug}`}
              className="rounded-lg bg-white/5 px-3.5 py-2 text-[12.5px] font-semibold text-navy-200 ring-1 ring-white/10 transition hover:bg-brand-500 hover:text-white"
            >
              {s.title}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
