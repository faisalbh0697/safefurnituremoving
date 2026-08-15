"use client";

import Image from "next/image";
import { SITE } from "@/lib/site";
import { useLocale } from "./LocaleProvider";
import { WhatsAppIcon } from "./WhatsAppIcon";

const COLLAGE = {
  top: "/images/crew-packing.jpg",
  bottom: "/images/crew-fridge.jpg",
  tall: "/images/crew-stairs.jpg",
} as const;

export function IntroSection() {
  const { t } = useLocale();
  const copy = t.intro;

  return (
    <section className="border-b-2 border-brand bg-white py-10 sm:py-16" aria-labelledby="intro-heading">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14">
        <div className="min-w-0">
          <h2
            id="intro-heading"
            className="text-xl font-extrabold leading-snug text-zinc-900 sm:text-3xl lg:text-[2rem]"
          >
            {copy.heading}{" "}
            <a href={SITE.phoneHref} className="inline-block text-brand" dir="ltr">
              {SITE.phone}
            </a>
          </h2>
          <p className="mt-2 text-lg font-extrabold leading-snug text-zinc-900 sm:text-2xl">
            {copy.subheading} <span className="text-brand">{copy.city}</span>
          </p>
          <span className="mt-4 block h-px w-16 bg-brand" aria-hidden />
          <p className="mt-5 max-w-xl text-[15px] leading-7 text-zinc-700 sm:leading-8">{copy.body}</p>
          <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap">
            <a
              href={SITE.phoneHref}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-brand-dark sm:w-auto sm:py-2.5"
            >
              <PhoneIcon />
              {copy.callLabel}
            </a>
            <a
              href={SITE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-whatsapp px-5 py-3 text-sm font-bold text-white shadow-md transition hover:brightness-95 sm:w-auto sm:py-2.5"
            >
              <WhatsAppIcon />
              {copy.whatsappLabel}
            </a>
          </div>
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-[1.15fr_0.85fr] sm:grid-rows-2 sm:gap-4">
          <div className="relative aspect-[16/10] overflow-hidden rounded-md border-2 border-dotted border-brand shadow-md sm:col-start-1 sm:row-start-1">
            <Image
              src={COLLAGE.top}
              alt={copy.imageAlts.top}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 55vw, 28vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-md border-[3px] border-brand shadow-md sm:col-start-1 sm:row-start-2">
            <Image
              src={COLLAGE.bottom}
              alt={copy.imageAlts.bottom}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 55vw, 28vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-md border-2 border-dashed border-navy shadow-md sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:aspect-auto sm:h-full sm:min-h-0">
            <Image
              src={COLLAGE.tall}
              alt={copy.imageAlts.tall}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 45vw, 22vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1L6.6 10.8z" />
    </svg>
  );
}
