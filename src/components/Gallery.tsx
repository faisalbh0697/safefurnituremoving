import Image from "next/image";

const GALLERY = [
  { src: "/images/crew-van-sofa.jpg", alt: "فريق نقل يحمّل كنبة إلى الشاحنة" },
  { src: "/images/crew-truck-sofa.jpg", alt: "تحميل كنبة إلى شاحنة النقل" },
  { src: "/images/crew-wrapped-living.jpg", alt: "تغليف الأثاث ونقله داخل المنزل" },
  { src: "/images/crew-stairs.jpg", alt: "نقل أثاث مغلف عبر السلالم" },
  { src: "/images/crew-fridge.jpg", alt: "نقل ثلاجة بعربة يدوية" },
  { src: "/images/crew-packing.jpg", alt: "تغليف الأثاث بالبطانيات والبلاستيك" },
  { src: "/images/crew-sofa-room.webp", alt: "نقل كنبة داخل المنزل" },
  { src: "/images/crew-wrapped-lift.jpg", alt: "رفع أثاث مغلف بعناية" },
  { src: "/images/crew-truck-load.jpg", alt: "تحميل أثاث مغلف إلى الشاحنة" },
] as const;

export function Gallery() {
  return (
    <section className="bg-sky-100 py-10 sm:py-16" aria-label="معرض أعمال النقل">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-lg border-[3px] border-brand p-0.5 ring-2 ring-navy sm:border-[6px] sm:p-1 sm:ring-[3px]">
          <ul className="grid grid-cols-2 gap-1 bg-white p-1 sm:grid-cols-3 sm:gap-2 sm:p-2">
            {GALLERY.map((item) => (
              <li
                key={item.src}
                className="relative aspect-[4/3] min-w-0 overflow-hidden rounded-sm border border-navy sm:rounded-md sm:border-2"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="object-cover"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
