"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Check, MessageCircle, Mail, RotateCcw } from "lucide-react";
import { site, waLink } from "@/lib/site";
import { services } from "@/lib/services";
import { regions } from "@/lib/regions";
import { models } from "@/lib/models";

type State = {
  name: string;
  phone: string;
  city: string;
  district: string;
  service: string;
  model: string;
  notes: string;
  kvkk: boolean;
};

const empty: State = {
  name: "",
  phone: "",
  city: "Adana",
  district: "",
  service: services[0].title,
  model: "",
  notes: "",
  kvkk: false,
};

export default function QuoteForm({
  defaultService,
  defaultCity,
  defaultModel,
  compact = false,
}: {
  defaultService?: string;
  defaultCity?: string;
  defaultModel?: string;
  compact?: boolean;
}) {
  const [f, setF] = useState<State>({
    ...empty,
    service: defaultService ?? empty.service,
    city: defaultCity ?? empty.city,
    model: defaultModel ?? "",
    notes: defaultModel ? `"${defaultModel}" modeli için fiyat ve kurulum bilgisi almak istiyorum.` : "",
  });
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const set = <K extends keyof State>(k: K, v: State[K]) =>
    setF((p) => ({ ...p, [k]: v }));

  const message =
    `Merhaba, ${site.shortName} için keşif talebi:\n\n` +
    `Ad Soyad: ${f.name}\n` +
    `Telefon: ${f.phone}\n` +
    `Şehir/İlçe: ${f.city}${f.district ? ` / ${f.district}` : ""}\n` +
    `Hizmet: ${f.service}\n` +
    (f.model ? `Model: ${f.model}\n` : "") +
    (f.notes ? `\nDetay: ${f.notes}\n` : "");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.name.trim() || f.phone.replace(/\D/g, "").length < 10) {
      setErr("Lütfen adınızı ve geçerli bir telefon numarası girin.");
      return;
    }
    if (!f.kvkk) {
      setErr("Devam etmek için aydınlatma metnini onaylamanız gerekiyor.");
      return;
    }
    setErr(null);
    setSent(true);
    window.open(waLink(message), "_blank", "noopener,noreferrer");
  };

  const field =
    "w-full rounded-xl border border-navy-200 bg-white px-4 py-3 text-[14.5px] text-navy-900 outline-none transition placeholder:text-navy-300 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15";
  const labelCls = "mb-1.5 block text-[13.5px] font-semibold text-navy-800";

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {!sent ? (
          <motion.form
            key="form"
            onSubmit={submit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -8 }}
            className="space-y-4"
            noValidate
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="qf-name" className={labelCls}>
                  Adınız Soyadınız <span className="text-brand-500">*</span>
                </label>
                <input
                  id="qf-name"
                  className={field}
                  value={f.name}
                  onChange={(e) => set("name", e.target.value)}
                  placeholder="Örn: Mehmet Demir"
                  autoComplete="name"
                  required
                />
              </div>
              <div>
                <label htmlFor="qf-phone" className={labelCls}>
                  Telefon <span className="text-brand-500">*</span>
                </label>
                <input
                  id="qf-phone"
                  type="tel"
                  inputMode="tel"
                  className={field}
                  value={f.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  placeholder="0 (5XX) XXX XX XX"
                  autoComplete="tel"
                  required
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="qf-city" className={labelCls}>
                  Şehir <span className="text-brand-500">*</span>
                </label>
                <select
                  id="qf-city"
                  className={field}
                  value={f.city}
                  onChange={(e) => set("city", e.target.value)}
                >
                  {regions.map((r) => (
                    <option key={r.slug} value={r.city}>
                      {r.city}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="qf-district" className={labelCls}>
                  İlçe / Mahalle
                </label>
                <input
                  id="qf-district"
                  className={field}
                  value={f.district}
                  onChange={(e) => set("district", e.target.value)}
                  placeholder="Örn: Pozantı, Tarsus, Bor, Ortaköy"
                />
              </div>
            </div>

            <div className={compact ? "" : "grid gap-4 sm:grid-cols-2"}>
              <div>
                <label htmlFor="qf-service" className={labelCls}>
                  Hizmet <span className="text-brand-500">*</span>
                </label>
                <select
                  id="qf-service"
                  className={field}
                  value={f.service}
                  onChange={(e) => set("service", e.target.value)}
                >
                  {services.map((s) => (
                    <option key={s.slug} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>
              {!compact && (
                <div>
                  <label htmlFor="qf-model" className={labelCls}>
                    Prefabrik model (opsiyonel)
                  </label>
                  <select
                    id="qf-model"
                    className={field}
                    value={f.model}
                    onChange={(e) => set("model", e.target.value)}
                  >
                    <option value="">Seçiniz</option>
                    {models.map((m) => (
                      <option key={m.slug} value={`${m.area} m² ${m.name}`}>
                        {m.area} m² {m.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            <div>
              <label htmlFor="qf-notes" className={labelCls}>
                Proje detayı / metrekare
              </label>
              <textarea
                id="qf-notes"
                rows={compact ? 2 : 3}
                className={field}
                value={f.notes}
                onChange={(e) => set("notes", e.target.value)}
                placeholder="Örn: Pozantı'daki arsama 75 m² 2+1 prefabrik ev yaptırmak istiyorum."
              />
            </div>

            <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-sand-50 p-3.5 text-[12.5px] leading-relaxed text-navy-600">
              <input
                type="checkbox"
                checked={f.kvkk}
                onChange={(e) => set("kvkk", e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-[#f15a22]"
              />
              <span>
                İletişim bilgilerimin yalnızca keşif ve teklif süreci için kullanılmasını kabul
                ediyorum.
              </span>
            </label>

            {err && (
              <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-[13.5px] font-medium text-red-700">
                {err}
              </p>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-4 text-[15px] font-bold text-white shadow-lg shadow-brand-500/25 transition hover:-translate-y-0.5 hover:bg-brand-600"
            >
              <Send className="h-5 w-5" aria-hidden />
              Ücretsiz Keşif & Fiyat Teklifi Gönder
            </button>
            <p className="text-center text-[12px] text-navy-400">
              Form WhatsApp üzerinden iletilir — ek uygulama gerekmez.
            </p>
          </motion.form>
        ) : (
          <motion.div
            key="ok"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6"
          >
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-emerald-600 text-white">
                <Check className="h-6 w-6" aria-hidden />
              </span>
              <div className="min-w-0">
                <h3 className="font-heading text-[17px] font-bold text-emerald-900">
                  Talebiniz hazırlandı
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-emerald-800">
                  Sayın {f.name}, {f.city}
                  {f.district ? ` (${f.district})` : ""} bölgesi için &ldquo;{f.service}&rdquo;
                  keşif talebiniz WhatsApp penceresinde açıldı. Pencere açılmadıysa aşağıdaki
                  butonları kullanabilirsiniz.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={waLink(message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-[13.5px] font-bold text-white transition hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden />
                    WhatsApp ile gönder
                  </a>
                  <a
                    href={`mailto:${site.email}?subject=${encodeURIComponent(
                      "Keşif talebi — " + f.service
                    )}&body=${encodeURIComponent(message)}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-emerald-300 bg-white px-4 py-2.5 text-[13.5px] font-bold text-emerald-800 transition hover:bg-emerald-100"
                  >
                    <Mail className="h-4 w-4" aria-hidden />
                    E-posta ile gönder
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setF({ ...empty });
                    }}
                    className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-[13.5px] font-bold text-emerald-800 underline-offset-4 hover:underline"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden />
                    Yeni talep
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
