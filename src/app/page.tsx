import type { Metadata } from "next";
import { HomeView } from "@/components/HomeView";

export const metadata: Metadata = {
  title: "نقل عفش الدمام ٢٤ ساعة | شراء مكيفات وأثاث | تنظيف منازل",
  description:
    "خدمات منزلية في الدمام: نقل منازل مع تركيب على مدار الساعة، شراء مكيفات وأثاث مستعمل، تحميل وتنزيل، تركيب ستائر، وتنظيف شقق وفلل. 0572801871",
  alternates: { canonical: "/" },
  keywords: [
    "نقل عفش الدمام",
    "نقل منزل الدمام",
    "شراء مكيفات مستعملة الدمام",
    "شراء أثاث مستعمل الدمام",
    "تحميل وتنزيل الدمام",
    "تركيب ستائر الدمام",
    "تنظيف منازل الدمام",
    "house moving Dammam",
    "buy used AC Dammam",
  ],
  openGraph: {
    title: "نقل عفش وخدمات منزلية — الدمام ٢٤ ساعة",
    description:
      "نقل منازل مع تركيب، شراء مكيفات وأثاث، تحميل وتنزيل، ستائر، وتنظيف في الدمام.",
    images: ["/images/hero-1.jpg"],
  },
};

export default function HomePage() {
  return <HomeView />;
}
