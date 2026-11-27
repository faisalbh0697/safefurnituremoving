import type { Metadata } from "next";
import { ContactView } from "./view";

export const metadata: Metadata = {
  title: "اتصل الآن — نقل وخدمات منزلية الدمام",
  description:
    "احجز نقل منزل، بيع مكيف أو أثاث، تحميل، تركيب ستائر أو تنظيف في الدمام. اتصال وواتساب +966 56 729 2095",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <ContactView />;
}
