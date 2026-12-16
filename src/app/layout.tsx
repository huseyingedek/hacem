import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import WhatsAppFab from "@/components/WhatsAppFab";
import { site } from "@/lib/site";
import { JsonLd, siteLd, absUrl } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Prefabrik Ev, Çatı ve Yapı Dekorasyon | Adana, Mersin, Niğde",
    template: `%s | ${site.shortName}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  generator: "Next.js",
  keywords: [
    "prefabrik ev",
    "prefabrik ev kurulumu",
    "prefabrik ev adana",
    "prefabrik ev mersin",
    "prefabrik ev niğde",
    "prefabrik ev aksaray",
    "çatı tamiratı",
    "dam izolasyonu",
    "ısı yalıtımı",
    "mantolama",
    "alçıpan",
    "alçı sıva",
    "boya badana",
    "anahtar teslim tadilat",
    "yapı dekorasyon",
  ],
  category: "construction",
  alternates: { canonical: site.url },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: site.url,
    siteName: site.name,
    title: "Anahtar Teslim Prefabrik Ev, Çatı ve Yapı Dekorasyon | Hacem-Al",
    description: site.description,
    images: [{ url: absUrl("/og-kapak.png"), width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hacem-Al Prefabrik Yapı Dekorasyon",
    description: site.description,
    images: [absUrl("/og-kapak.png")],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: true, address: true },
};

export const viewport: Viewport = {
  themeColor: "#0c1a2b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      {/* suppressHydrationWarning: ColorZilla, Grammarly gibi tarayıcı eklentileri
          <body> etiketine kendi attribute'larını ekliyor (ör. cz-shortcut-listen).
          Bu yalnızca body'nin kendi attribute'larını susturur, içerikteki gerçek
          hydration hatalarını gizlemez. */}
      <body className="pb-[68px] antialiased md:pb-0" suppressHydrationWarning>
        <a
          href="#icerik"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand-500 focus:px-4 focus:py-2 focus:font-bold focus:text-white"
        >
          İçeriğe geç
        </a>
        <Header />
        <main id="icerik">{children}</main>
        <Footer />
        <MobileBar />
        <WhatsAppFab />
        <JsonLd
          data={[
            siteLd(),
          ]}
        />
      </body>
    </html>
  );
}
