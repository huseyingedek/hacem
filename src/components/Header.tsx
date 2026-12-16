"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  MessageCircle,
  MapPin,
  ShieldCheck,
  ClipboardCheck,
} from "lucide-react";
import Logo from "./Logo";
import { site, waLink, defaultWaText } from "@/lib/site";
import { services } from "@/lib/services";
import { models } from "@/lib/models";
import { regions } from "@/lib/regions";

type MenuItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; hint?: string }[];
};

const menu: MenuItem[] = [
  { label: "Ana Sayfa", href: "/" },
  {
    label: "Hizmetlerimiz",
    href: "/hizmetlerimiz",
    children: services.map((s) => ({
      label: s.title,
      href: `/hizmetlerimiz/${s.slug}`,
      hint: s.short,
    })),
  },
  {
    label: "Prefabrik Evler",
    href: "/prefabrik-evler",
    children: models.map((m) => ({
      label: `${m.area} m² ${m.name}`,
      href: `/prefabrik-evler/${m.slug}`,
      hint: `${m.typeLabel} · ${m.duration}`,
    })),
  },
  {
    label: "Hizmet Bölgeleri",
    href: "/hizmet-bolgeleri",
    children: regions.map((r) => ({
      label: r.city,
      href: `/hizmet-bolgeleri/${r.slug}`,
      hint: r.tagline,
    })),
  },
  { label: "Hakkımızda", href: "/hakkimizda" },
  { label: "İletişim", href: "/iletisim" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openSub, setOpenSub] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setOpenSub(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* Üst şerit */}
      <div className="hidden border-b border-white/10 bg-navy-950 text-[12.5px] text-navy-200 md:block">
        <div className="container-x flex h-10 items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2 font-medium text-white">
              <MapPin className="h-3.5 w-3.5 text-brand-400" aria-hidden />
              Adana • Mersin • Niğde • Aksaray — ücretsiz yerinde keşif
            </span>
            <span className="hidden items-center gap-1.5 lg:flex">
              <ShieldCheck className="h-3.5 w-3.5 text-brand-400" aria-hidden />
              Yazılı işçilik garantisi
            </span>
          </div>
          <div className="flex items-center gap-4">
            {site.phones.map((p) => (
              <a
                key={p.tel}
                href={`tel:${p.tel}`}
                className="flex items-center gap-1.5 font-semibold transition hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 text-brand-400" aria-hidden />
                {p.label}
              </a>
            ))}
            <a
              href={waLink(defaultWaText)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-semibold text-emerald-400 transition hover:text-emerald-300"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? "border-navy-100 bg-white/90 shadow-[0_6px_24px_-12px_rgba(12,26,43,0.3)] backdrop-blur-lg"
            : "border-transparent bg-white"
        }`}
      >
        <div className="container-x flex h-[72px] items-center justify-between gap-4">
          <Logo />

          <nav className="hidden items-center xl:flex" aria-label="Ana menü">
            {menu.map((m) => (
              <div
                key={m.href}
                className="relative"
                onMouseEnter={() => setHover(m.label)}
                onMouseLeave={() => setHover(null)}
              >
                <Link
                  href={m.href}
                  className={`flex items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-2 text-[13.5px] font-semibold transition ${
                    isActive(m.href)
                      ? "text-brand-600"
                      : "text-navy-700 hover:text-brand-600"
                  }`}
                >
                  {m.label}
                  {m.children && (
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${
                        hover === m.label ? "rotate-180" : ""
                      }`}
                      aria-hidden
                    />
                  )}
                </Link>
                {isActive(m.href) && (
                  <motion.span
                    layoutId="navActive"
                    className="absolute inset-x-3 -bottom-[1px] h-[3px] rounded-full bg-brand-500"
                  />
                )}
                <AnimatePresence>
                  {m.children && hover === m.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-1/2 top-full z-50 w-[520px] -translate-x-1/2 pt-3"
                    >
                      <div className="overflow-hidden rounded-2xl border border-navy-100 bg-white p-2 shadow-[0_24px_60px_-20px_rgba(12,26,43,0.4)]">
                        <ul className="grid grid-cols-2 gap-1">
                          {m.children.map((c) => (
                            <li key={c.href}>
                              <Link
                                href={c.href}
                                className="block rounded-xl px-3 py-2.5 transition hover:bg-sand-100"
                              >
                                <span className="block text-[13.5px] font-semibold text-navy-900">
                                  {c.label}
                                </span>
                                {c.hint && (
                                  <span className="mt-0.5 line-clamp-2 block text-[12px] leading-snug text-navy-500">
                                    {c.hint}
                                  </span>
                                )}
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <Link
                          href={m.href}
                          className="mt-1 block rounded-xl bg-navy-900 px-3 py-2.5 text-center text-[13px] font-bold text-white transition hover:bg-brand-500"
                        >
                          Tümünü gör
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${site.phones[0].tel}`}
              className="hidden items-center gap-2 whitespace-nowrap rounded-xl border border-navy-200 px-4 py-2.5 text-[13.5px] font-bold text-navy-800 transition hover:border-navy-900 hover:bg-navy-900 hover:text-white sm:flex xl:hidden 2xl:flex"
            >
              <Phone className="h-4 w-4" aria-hidden />
              {site.phones[0].label}
            </a>
            <Link
              href="/teklif-al"
              className="hidden items-center gap-2 whitespace-nowrap rounded-xl bg-brand-500 px-4 py-2.5 text-[13.5px] font-bold text-white shadow-lg shadow-brand-500/25 transition hover:-translate-y-0.5 hover:bg-brand-600 md:flex"
            >
              <ClipboardCheck className="h-4 w-4" aria-hidden />
              Ücretsiz Keşif
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
              aria-expanded={open}
              className="grid h-11 w-11 place-items-center rounded-xl text-navy-900 transition hover:bg-sand-100 xl:hidden"
            >
              {open ? <Menu className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobil menü */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[60] bg-navy-950/60 backdrop-blur-sm xl:hidden"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed inset-y-0 right-0 z-[70] flex w-[min(92vw,400px)] flex-col bg-white xl:hidden"
            >
              <div className="flex items-center justify-between border-b border-navy-100 px-5 py-4">
                <Logo />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Menüyü kapat"
                  className="grid h-10 w-10 place-items-center rounded-xl text-navy-700 hover:bg-sand-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-4 py-4" aria-label="Mobil menü">
                <ul className="space-y-1">
                  {menu.map((m) => (
                    <li key={m.href}>
                      <div className="flex items-stretch gap-1">
                        <Link
                          href={m.href}
                          className={`flex-1 rounded-xl px-4 py-3 text-[15px] font-semibold ${
                            isActive(m.href)
                              ? "bg-brand-50 text-brand-700"
                              : "text-navy-800 hover:bg-sand-100"
                          }`}
                        >
                          {m.label}
                        </Link>
                        {m.children && (
                          <button
                            type="button"
                            aria-label={`${m.label} alt menüsü`}
                            aria-expanded={openSub === m.label}
                            onClick={() =>
                              setOpenSub(openSub === m.label ? null : m.label)
                            }
                            className="grid w-11 place-items-center rounded-xl text-navy-500 hover:bg-sand-100"
                          >
                            <ChevronDown
                              className={`h-4 w-4 transition-transform ${
                                openSub === m.label ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                        )}
                      </div>
                      <AnimatePresence initial={false}>
                        {m.children && openSub === m.label && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden pl-3"
                          >
                            {m.children.map((c) => (
                              <li key={c.href}>
                                <Link
                                  href={c.href}
                                  className="block border-l-2 border-navy-100 py-2.5 pl-4 text-[14px] font-medium text-navy-600 hover:border-brand-500 hover:text-brand-600"
                                >
                                  {c.label}
                                </Link>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="space-y-2 border-t border-navy-100 p-4">
                <Link
                  href="/teklif-al"
                  className="flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-4 py-3.5 text-[15px] font-bold text-white"
                >
                  <ClipboardCheck className="h-4.5 w-4.5" aria-hidden />
                  Ücretsiz Keşif & Teklif
                </Link>
                <div className="grid grid-cols-2 gap-2">
                  {site.phones.map((p) => (
                    <a
                      key={p.tel}
                      href={`tel:${p.tel}`}
                      className="flex items-center justify-center gap-1.5 rounded-xl border border-navy-200 px-2 py-3 text-[13px] font-bold text-navy-800"
                    >
                      <Phone className="h-4 w-4 text-brand-500" aria-hidden />
                      {p.label}
                    </a>
                  ))}
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
