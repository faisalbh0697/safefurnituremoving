"use client";

import Image from "next/image";
import { useLocale } from "./LocaleProvider";
import { WavyDivider } from "./WavyDivider";

export function CityCards() {
  const { t } = useLocale();

  return (
    <section className="bg-zinc-100 pt-10 sm:pt-16" aria-labelledby="city-cards-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 id="city-cards-heading" className="sr-only">
          {t.cityCardsHeading}
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {t.cityCards.map((card) => (
            <li
              key={card.title}
              className="min-w-0 overflow-hidden rounded-xl border-2 border-brand bg-white shadow-md"
            >
              <article>
                <div className="relative aspect-[16/10]">
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="text-lg font-extrabold text-brand">{card.title}</h3>
                  <p className="mt-3 text-[15px] leading-8 text-zinc-800">{card.body}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
      <WavyDivider variant="orange" />
    </section>
  );
}
