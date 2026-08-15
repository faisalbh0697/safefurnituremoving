import { ar } from "@/content/ar";
import { SITE } from "@/lib/site";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: "Safe Furniture Moving Dammam",
    alternateName: "نقل الأثاث والخدمات المنزلية — الدمام",
    url: SITE.url,
    telephone: SITE.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dammam",
      addressRegion: "Eastern Province",
      addressCountry: "SA",
    },
    areaServed: ["Ras Tanura", "Safwa", "Qatif", "Dammam", "Dhahran", "Khobar"],
    image: `${SITE.url}/images/logo.png`,
    openingHours: "Mo-Su 00:00-23:59",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "خدمات الدمام",
      itemListElement: ar.services.map((service, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.seoDescription,
          url: `${SITE.url}/services/${service.slug}`,
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
