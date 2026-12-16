import Link from "next/link";
import { site } from "@/lib/site";

/**
 * Marka yazısı — simge/logo yok, sadece yazı.
 * "Hacem Al" koyu, "Yapı" vurgu renginde.
 */
export default function Logo({
  variant = "dark",
  className = "",
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  const main = variant === "light" ? "text-white" : "text-navy-900";
  return (
    <Link
      href="/"
      aria-label={`${site.name} ana sayfa`}
      className={`group inline-flex items-baseline gap-[0.3em] whitespace-nowrap font-heading text-[22px] font-extrabold leading-none tracking-tight sm:text-[24px] ${className}`}
    >
      <span className={`${main} transition-colors duration-300`}>Hacem Al</span>
      <span className="text-brand-500 transition-colors duration-300 group-hover:text-brand-400">
        Yapı
      </span>
    </Link>
  );
}
