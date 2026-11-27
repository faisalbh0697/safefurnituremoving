import type { Metadata } from "next";
import { ServicesListView } from "./view";

export const metadata: Metadata = {
  title: "خدماتنا في الدمام — نقل، شراء أثاث ومكيفات، تنظيف",
  description:
    "ست خدمات في الدمام: نقل منازل ٢٤ ساعة مع تركيب، شراء مكيفات وأثاث، تحميل وتنزيل، تركيب ستائر، وتنظيف منازل. +966 56 729 2095",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "خدماتنا في الدمام",
    description:
      "نقل منازل، شراء مكيفات وأثاث، تحميل وتنزيل، تركيب ستائر، وتنظيف منازل في الدمام.",
    images: ["/images/crew-van-sofa.jpg"],
  },
};

export default function ServicesPage() {
  return <ServicesListView />;
}
