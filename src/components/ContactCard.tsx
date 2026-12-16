import { Phone, MessageCircle, Clock, MapPin } from "lucide-react";
import { site, waLink } from "@/lib/site";

/**
 * Formun yerine geçen doğrudan iletişim bloğu.
 * variant="light"  → beyaz zemin (sayfa içi kutular)
 * variant="dark"   → lacivert zemin (öne çıkan bölümler)
 */
export default function ContactCard({
  title = "Ücretsiz keşif için hemen arayın",
  desc = "Arsanızın veya mevcut durumun fotoğrafını WhatsApp'tan gönderirseniz ön değerlendirmeyi aynı gün yapar, keşif randevusu planlarız.",
  waText,
  variant = "light",
}: {
  title?: string;
  desc?: string;
  waText?: string;
  variant?: "light" | "dark";
}) {
  const dark = variant === "dark";
  const text = waText ?? `Merhaba, ${site.shortName} için bilgi ve fiyat teklifi almak istiyorum.`;

  return (
    <div
      className={`rounded-2xl p-6 sm:p-7 ${
        dark ? "bg-navy-950 text-white" : "border border-navy-100 bg-white shadow-lg"
      }`}
    >
      <h2
        className={`font-heading text-[20px] font-extrabold leading-snug ${
          dark ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      <p className={`mt-2.5 text-[14.5px] leading-relaxed ${dark ? "text-navy-300" : "text-navy-500"}`}>
        {desc}
      </p>

      <div className="mt-6 space-y-3">
        {site.phones.map((p, i) => (
          <a
            key={p.tel}
            href={`tel:${p.tel}`}
            className={`group flex items-center gap-4 rounded-xl px-4 py-3.5 transition ${
              dark
                ? "bg-white/5 ring-1 ring-white/10 hover:bg-brand-500 hover:ring-brand-500"
                : "bg-sand-50 ring-1 ring-navy-100 hover:bg-navy-900"
            }`}
          >
            <span
              className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg transition ${
                dark
                  ? "bg-white/10 text-brand-400 group-hover:bg-white/20 group-hover:text-white"
                  : "bg-navy-900 text-brand-400 group-hover:bg-white group-hover:text-navy-900"
              }`}
            >
              <Phone className="h-4.5 w-4.5" aria-hidden />
            </span>
            <span className="min-w-0">
              <span
                className={`block text-[11.5px] font-semibold uppercase tracking-wide transition ${
                  dark ? "text-navy-400 group-hover:text-white/80" : "text-navy-400 group-hover:text-navy-300"
                }`}
              >
                {i === 0 ? "Keşif hattı" : "Usta hattı"}
              </span>
              <span
                className={`block font-heading text-[18px] font-extrabold transition ${
                  dark ? "text-white" : "text-navy-900 group-hover:text-white"
                }`}
              >
                {p.label}
              </span>
            </span>
          </a>
        ))}

        <a
          href={waLink(text)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 rounded-xl bg-emerald-600 px-4 py-3.5 text-white transition hover:bg-emerald-700"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white/15">
            <MessageCircle className="h-4.5 w-4.5" aria-hidden />
          </span>
          <span>
            <span className="block text-[11.5px] font-semibold uppercase tracking-wide text-emerald-100">
              WhatsApp
            </span>
            <span className="block font-heading text-[15.5px] font-extrabold">
              Fotoğraf gönderip teklif alın
            </span>
          </span>
        </a>
      </div>

      <div
        className={`mt-6 space-y-2.5 border-t pt-5 text-[12.5px] ${
          dark ? "border-white/10 text-navy-400" : "border-navy-100 text-navy-500"
        }`}
      >
        <p className="flex items-center gap-2">
          <Clock className="h-4 w-4 shrink-0 text-brand-500" aria-hidden />
          {site.hours}
        </p>
        <p className="flex items-start gap-2">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden />
          Adana • Mersin • Niğde • Aksaray genelinde ücretsiz yerinde keşif
        </p>
      </div>
    </div>
  );
}
