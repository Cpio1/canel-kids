import type { Metadata, Viewport } from "next";
import { Comfortaa, Nunito } from "next/font/google";
import type { ReactNode } from "react";
import { SITE } from "@/config/site";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import "./globals.css";

// Both fonts include the Cyrillic-ext subset: Ә Ғ Қ Ң Ө Ұ Ү Һ І render correctly.
const nunito = Nunito({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-nunito",
  display: "swap",
});
const comfortaa = Comfortaa({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["500", "700"],
  variable: "--font-comfortaa",
  display: "swap",
});

const title = "«Сәнел» бөбекжай балабақшасы — Ясли-детский сад «Сәнел» | Түрген";
const description =
  "«Сәнел» бөбекжай балабақшасы, Түрген ауылы: 1,5–5 жас, 5 топ, қазақ және орыс тілдері, 4 мезгіл тамақтану. Ясли-детский сад «Сәнел», село Тургень: дети от 1,5 до 5 лет, 5 групп, обучение на казахском и русском языках, четырёхразовое питание.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title,
  description,
  applicationName: "Сәнел",
  keywords: [
    "Сәнел",
    "балабақша",
    "бөбекжай",
    "Түрген",
    "Еңбекшіқазақ ауданы",
    "детский сад",
    "ясли",
    "Тургень",
    "Енбекшиказахский район",
    "детский сад Тургень",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "kk_KZ",
    alternateLocale: ["ru_RU"],
    siteName: "Сәнел",
    title,
    description,
    images: [{ url: "/images/candy-house.webp", width: 800, height: 791, alt: "Сәнел" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/candy-house.webp"] },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: "#FFF9F3",
  colorScheme: "only light",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="kk" className={`${nunito.variable} ${comfortaa.variable}`} style={{ colorScheme: "light" }}>
      <body>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
