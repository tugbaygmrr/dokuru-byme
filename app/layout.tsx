import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito, Caveat, Bricolage_Grotesque } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

// Başlıklar için özel font
const heading = localFont({
  src: "./fonts/BalooBhai-Regular.ttf",
  variable: "--font-heading",
  display: "swap",
});

const display = Fredoka({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

// Hero için premium modern display fontu
const hero = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-hero",
  display: "swap",
});

const body = Nunito({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

const hand = Caveat({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  variable: "--font-hand",
  display: "swap",
});

const SITE_URL = "https://dokuru.tr";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "DOKURU! — Meyvenin En Çıtır Hali",
    template: "%s · DOKURU!",
  },
  description:
    "Dondurularak kurutulmuş gerçek meyve atıştırmalıkları. Çilek, ananas, mango, muz, böğürtlen ve daha fazlası — çıtır çıtır, ilave sıkıcılık içermez. Her pakette sürpriz sticker.",
  keywords: [
    "dondurularak kurutulmuş meyve",
    "çıtır meyve atıştırmalık",
    "sağlıklı atıştırmalık",
    "freeze dried",
    "DOKURU",
    "kuru meyve",
  ],
  authors: [{ name: "DOKURU!" }],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: SITE_URL,
    siteName: "DOKURU!",
    title: "DOKURU! — Meyvenin En Çıtır Hali",
    description:
      "Gerçek meyveleri dondurduk, kuruttuk ve aşırı eğlenceli paketlere koyduk. İlave sıkıcılık içermez.",
    images: [{ url: "/images/products/strawberry-pack.svg", width: 360, height: 460, alt: "DOKURU Çilek paketi" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "DOKURU! — Meyvenin En Çıtır Hali",
    description: "Çıtır çıtır gerçek meyve atıştırmalıkları. Her pakette sürpriz sticker.",
  },
  category: "food",
};

export const viewport: Viewport = {
  themeColor: "#FFF4DA",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${display.variable} ${hero.variable} ${heading.variable} ${body.variable} ${hand.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:border-[3px] focus:border-ink focus:bg-sunny focus:px-4 focus:py-2 focus:font-display focus:font-semibold"
        >
          İçeriğe geç
        </a>
        {children}
      </body>
    </html>
  );
}
