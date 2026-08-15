import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { FloatingActions } from "@/components/FloatingActions";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { JsonLd } from "@/components/JsonLd";
import { LocaleProvider } from "@/components/LocaleProvider";
import { SITE } from "@/lib/site";
import "./globals.css";

const cairo = localFont({
  src: "../fonts/Cairo-Variable.ttf",
  variable: "--font-cairo",
  display: "swap",
  weight: "200 1000",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f56901",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "نقل عفش الدمام ٢٤ ساعة | شراء مكيفات وأثاث | تنظيف منازل",
    template: "%s | الدمام – 0572801871",
  },
  description:
    "خدمات منزلية في الدمام والخبر والظهران والقطيف ورأس تنورة: نقل منازل ٢٤ ساعة مع تركيب، شراء مكيفات وأثاث، تحميل وتنزيل، تركيب ستائر، وتنظيف منازل.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ar_SA",
    alternateLocale: "en_US",
    url: SITE.url,
    siteName: "Safe Furniture Moving Dammam",
    title: "نقل عفش وخدمات منزلية — الدمام",
    description:
      "نقل منازل مع تركيب على مدار الساعة، شراء مكيفات وأثاث، تنظيف وتركيب ستائر في الدمام.",
    images: [{ url: "/images/crew-van-sofa.jpg", width: 1200, height: 630, alt: "نقل عفش الدمام" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "نقل عفش الدمام ٢٤ ساعة – 0572801871",
    description: "نقل، شراء مكيفات وأثاث، تحميل، ستائر، وتنظيف منازل في الدمام.",
    images: ["/images/crew-van-sofa.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className={`${cairo.className} antialiased`}>
        <LocaleProvider>
          <JsonLd />
          <Header />
          <main id="content" className="min-w-0">
            {children}
          </main>
          <Footer />
          <LanguageSwitcher />
          <FloatingActions />
        </LocaleProvider>
      </body>
    </html>
  );
}
