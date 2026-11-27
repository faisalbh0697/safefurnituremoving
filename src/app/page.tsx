import type { Metadata } from "next";
import { HomeView } from "@/components/HomeView";

export const metadata: Metadata = {
  title: "نقل عفش الدمام ٢٤ ساعة | شراء مكيفات وأثاث | تنظيف منازل",
  description:
    "خدمات منزلية في الدمام والخبر والظهران والقطيف وصفوى ورأس تنورة: نقل منازل مع تركيب على مدار الساعة، شراء مكيفات وأثاث مستعمل، تحميل وتنزيل، تركيب ستائر، وتنظيف شقق وفلل. +966 56 729 2095",
  alternates: { canonical: "/" },
  keywords: [
    "نقل عفش الدمام",
    "نقل عفش الخبر",
    "نقل عفش الظهران",
    "نقل عفش القطيف",
    "نقل عفش رأس تنورة",
    "نقل عفش صفوى",
    "نقل منزل الدمام",
    "شراء مكيفات مستعملة الدمام",
    "شراء أثاث مستعمل الدمام",
    "تحميل وتنزيل الدمام",
    "تركيب ستائر الدمام",
    "تنظيف منازل الدمام",
    "house moving Dammam",
    "house moving Khobar Dhahran Qatif",
    "buy used AC Dammam",
  ],
  openGraph: {
    title: "نقل عفش وخدمات منزلية — الدمام ٢٤ ساعة",
    description:
      "نقل منازل مع تركيب، شراء مكيفات وأثاث، تحميل وتنزيل، ستائر، وتنظيف في الدمام والخبر والظهران والقطيف ورأس تنورة.",
    images: ["/images/crew-van-sofa.jpg"],
  },
};

export default function HomePage() {
  return <HomeView />;
}
