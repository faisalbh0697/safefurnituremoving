"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useLocale } from "./LocaleProvider";
import { WavyDivider } from "./WavyDivider";

export function HeroSlider() {
  const { t } = useLocale();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % t.slides.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, [t.slides.length]);

  const slide = t.slides[index];
  const isBanner = Boolean(slide.isBanner);

  return (
    <section className="relative isolate overflow-hidden bg-navy" aria-roledescription="carousel">
      <div className="relative min-h-[380px] sm:min-h-[520px] lg:min-h-[620px]">
        {t.slides.map((item, i) => (
          <Image
            key={item.image}
            src={item.image}
            alt={item.title}
            fill
            priority={i === 0}
            sizes="100vw"
            className={`object-cover object-center transition-opacity duration-700 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        {!isBanner && <div className="absolute inset-0 bg-black/40" />}

        {!isBanner && (
          <div className="absolute inset-0 flex items-end justify-center px-4 pb-16 pt-10 sm:items-center sm:px-6 sm:pb-10 sm:pt-0">
            <div className="w-full max-w-5xl text-center text-white">
              <h1 className="text-[1.35rem] font-extrabold leading-snug sm:text-4xl">
                {slide.title}
              </h1>
              <p className="mx-auto mt-2.5 max-w-3xl text-[13px] leading-6 text-white/95 sm:mt-3 sm:text-lg sm:leading-7">
                {slide.description}
              </p>
            </div>
          </div>
        )}

        {isBanner && (
          <h1 className="sr-only">{slide.title}</h1>
        )}

        <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-1 sm:bottom-8 sm:gap-2">
          {t.slides.map((item, i) => (
            <button
              key={item.title}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
              onClick={() => setIndex(i)}
              className="grid h-11 w-11 place-items-center"
            >
              <span
                className={`h-2.5 w-2.5 rounded-full border border-white ${
                  i === index ? "bg-brand" : "bg-white"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
      <WavyDivider />
    </section>
  );
}
