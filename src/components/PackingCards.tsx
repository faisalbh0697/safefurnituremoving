"use client";

import Image from "next/image";
import { SITE } from "@/lib/site";
import { useLocale } from "./LocaleProvider";

export function PackingCards() {
  const { t } = useLocale();

  return (
    <section className="bg-navy py-10 sm:py-16" aria-labelledby="packing-cards-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 id="packing-cards-heading" className="sr-only">
          {t.packingCardsHeading}
        </h2>
        <ul className="grid gap-4 sm:gap-6 md:grid-cols-3">
          {t.packingCards.map((card) => (
            <li key={card.title} className="min-w-0">
              <article className="relative flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-xl border-[3px] border-brand shadow-lg sm:min-h-[32rem]">
                <Image
                  src={card.image}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/55" />
                <div className="relative z-10 p-5 sm:p-6">
                  <h3 className="text-xl font-extrabold leading-snug text-white">{card.title}</h3>
                  <p className="mt-3 text-[15px] leading-8 text-white/95">{card.body}</p>
                  <a
                    href={SITE.phoneHref}
                    className="mt-6 inline-flex w-full items-center justify-center rounded-md bg-brand px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-brand-dark"
                  >
                    {t.callNow}
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
