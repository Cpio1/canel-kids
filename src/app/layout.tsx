import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { SITE } from "@/config/site";
import { LanguageProvider } from "@/i18n/LanguageProvider";

// Self-hosted fonts (Fontsource, variable weights) — no Google Fonts request at build time.
// Both include the cyrillic-ext subset: Ә Ғ Қ Ң Ө Ұ Ү Һ І render correctly.
// CSS variables --font-nunito / --font-comfortaa are defined in globals.css.
import "@fontsource-variable/nunito/wght.css";
import "@fontsource-variable/comfortaa/wght.css";
import "./globals.css";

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
    <html lang="kk" style={{ colorScheme: "only light" }}>
      <body>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
