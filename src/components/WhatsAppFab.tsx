"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { waLink, defaultWaText } from "@/lib/site";

export default function WhatsAppFab() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => setShow(window.scrollY > 420);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <a
      href={waLink(defaultWaText)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp ile iletişime geç"
      className={`no-print fixed bottom-[86px] right-4 z-50 hidden h-14 w-14 place-items-center md:grid rounded-full bg-emerald-600 text-white shadow-xl shadow-emerald-700/30 transition-all duration-300 md:bottom-7 md:right-7 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <span className="absolute inset-0 animate-pulse-ring rounded-full bg-emerald-500/60" aria-hidden />
      <MessageCircle className="relative h-7 w-7" aria-hidden />
    </a>
  );
}
