"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "./LocaleProvider";

export function ServiceCards() {
  const { t } = useLocale();

  return (
    <section id="services" className="bg-white py-10 sm:py-16" aria-labelledby="service-cards-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 id="service-cards-heading" className="sr-only">
          {t.servicesHeading}
        </h2>
        <ul className="grid gap-4 sm:gap-6 md:grid-cols-3">
          {t.services.map((service) => (
            <li key={service.slug} className="min-w-0">
              <Link
                href={`/services/${service.slug}`}
                className="block overflow-hidden rounded-2xl border-[3px] border-navy bg-white shadow-md transition hover:shadow-lg"
              >
                <article>
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5 sm:p-6">
                    <h3 className="text-lg font-extrabold text-navy">{service.title}</h3>
                    <p className="mt-3 text-[15px] leading-8 text-zinc-800">{service.short}</p>
                  </div>
                </article>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
