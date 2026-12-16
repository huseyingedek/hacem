"use client";

import Link from "next/link";
import { Phone, MessageCircle, ClipboardCheck } from "lucide-react";
import { site, waLink, defaultWaText } from "@/lib/site";

export default function MobileBar() {
  return (
    <div className="no-print fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 border-t border-navy-100 bg-white/95 shadow-[0_-6px_24px_-10px_rgba(12,26,43,0.25)] backdrop-blur md:hidden">
      <a
        href={`tel:${site.phones[0].tel}`}
        className="flex flex-col items-center justify-center gap-1 py-2.5 text-[11.5px] font-bold text-navy-900 active:bg-sand-100"
      >
        <Phone className="h-5 w-5 text-brand-500" aria-hidden />
        Hemen Ara
      </a>
      <a
        href={waLink(defaultWaText)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center justify-center gap-1 border-x border-navy-100 py-2.5 text-[11.5px] font-bold text-navy-900 active:bg-sand-100"
      >
        <MessageCircle className="h-5 w-5 text-emerald-600" aria-hidden />
        WhatsApp
      </a>
      <Link
        href="/teklif-al"
        className="flex flex-col items-center justify-center gap-1 bg-brand-500 py-2.5 text-[11.5px] font-bold text-white active:bg-brand-600"
      >
        <ClipboardCheck className="h-5 w-5" aria-hidden />
        Teklif Al
      </Link>
    </div>
  );
}
