import type { Metadata } from "next";
import { BlogListView } from "./view";

export const metadata: Metadata = {
  title: "مدونة نقل العفش والخدمات المنزلية في الدمام",
  description:
    "نصائح عن نقل المنازل ٢٤ ساعة، بيع المكيفات والأثاث المستعمل، وتنظيف المنازل وتركيب الستائر في الدمام.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return <BlogListView />;
}
