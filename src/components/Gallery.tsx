import Image from "next/image";

const GALLERY = [
  { src: "/images/gallery-1.jpeg", alt: "دينا نقل محملة بالعفش" },
  { src: "/images/gallery-1.png", alt: "شاحنة نقل أمام موقع العمل" },
  { src: "/images/hero-2.png", alt: "عمال يحمّلون الكراتين إلى الشاحنة" },
  { src: "/images/gallery-3.jpg", alt: "فريق نقل مع كراتين ودينا" },
  { src: "/images/gallery-3.png", alt: "عمالة نقل محترفة" },
  { src: "/images/packing-home.jpg", alt: "تغليف وتحميل كراتين المنزل" },
  { src: "/images/gallery-8.png", alt: "تفريغ العفش من الشاحنة" },
  { src: "/images/packing-fragile.png", alt: "كراتين مرتبة داخل الشاحنة" },
  { src: "/images/gallery-11.png", alt: "تحميل أثاث منزلي" },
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
