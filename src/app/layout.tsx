import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import "@/components/shared.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { PageTransition } from "@/components/PageTransition";
import { Motion } from "@/components/Motion";
import { SITE } from "@/data/site";

const serif = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.origin),
  title: {
    default: "VELMORA — італійський ресторан авторської кухні в Києві",
    template: "%s — VELMORA",
  },
  description:
    "VELMORA — італійський ресторан авторської кухні в Старому Києві: домашня паста, сезонні продукти, вечірнє світло та уважний сервіс. Демонстраційний проєкт.",
  applicationName: SITE.fullName,
  openGraph: { type: "website", locale: "uk_UA", siteName: SITE.fullName },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#141310",
  width: "device-width",
  initialScale: 1,
};

// Фиксируем высоту экрана в --vh: в Telegram/Instagram на iPhone высота меняется при прокрутке.
// Запоминаем только значения > 200 px (iPhone иногда отдаёт 0 при открытии из другого приложения).
const vhScript = `(function(){var w=innerWidth,d=document.documentElement,mouse=matchMedia('(hover: hover)').matches,ok=0;d.classList.add('js');function s(){var h=innerHeight;if(h>200){d.style.setProperty('--vh',h/100+'px');ok=1}}s();addEventListener('resize',function(){if(mouse||!ok||innerWidth!==w){w=innerWidth;s()}})})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: vhScript }} />
      </head>
      <body>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <SmoothScroll />
        <PageTransition />
        <Motion />
      </body>
    </html>
  );
}
