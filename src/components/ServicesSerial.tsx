"use client";

import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { useLocale } from "./LocaleProvider";

export function ServicesSerial({ hideHeader = false }: { hideHeader?: boolean }) {
  const { t } = useLocale();

  return (
    <section id="services" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {hideHeader ? null : (
          <header className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold tracking-[0.2em] text-brand">01 — 06</p>
            <h2 className="mt-3 text-2xl font-extrabold text-navy sm:text-4xl">
              {t.servicesHeading}
            </h2>
            <p className="mt-4 text-[15px] leading-8 text-zinc-600">{t.servicesIntro}</p>
          </header>
        )}

        <ol className="mt-8 space-y-6 sm:mt-12 sm:space-y-10 lg:space-y-16">
          {t.services.map((service, index) => {
            const imageStart = index % 2 === 0;
            return (
              <li
                key={service.slug}
                id={service.slug}
                className="grid min-w-0 items-center gap-0 overflow-hidden rounded-2xl bg-zinc-50 ring-1 ring-black/5 lg:grid-cols-2 lg:gap-0"
              >
                <div className={imageStart ? "lg:order-1" : "lg:order-2"}>
                  <div className="relative aspect-[16/10] lg:aspect-[5/4]">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <span className="absolute start-3 top-3 rounded-md bg-white/95 px-3 py-1 text-sm font-extrabold text-brand shadow-sm sm:start-4 sm:top-4">
                      {service.number}
                    </span>
                  </div>
                </div>

                <div className={`p-4 sm:p-10 ${imageStart ? "lg:order-2" : "lg:order-1"}`}>
                  <h3 className="text-xl font-extrabold leading-snug text-navy sm:text-3xl">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-7 text-zinc-700 sm:mt-4 sm:leading-8">
                    {service.short}
                  </p>
                  <div className="mt-5 flex flex-col gap-3 sm:mt-6 sm:flex-row sm:flex-wrap">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex w-full items-center justify-center rounded-md bg-navy px-5 py-3 text-sm font-bold text-white hover:bg-navy/90 sm:w-auto sm:py-2.5"
                    >
                      {t.readMore}
                    </Link>
                    <a
                      href={SITE.phoneHref}
                      className="inline-flex w-full items-center justify-center rounded-md bg-brand px-5 py-3 text-sm font-bold text-white hover:bg-brand-dark sm:w-auto sm:py-2.5"
                    >
                      {t.callNow}
                    </a>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
