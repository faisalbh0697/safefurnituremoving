"use client";

import Image from "next/image";
import { SITE } from "@/lib/site";
import type { LocationBandCopy } from "@/lib/types";
import { useLocale } from "./LocaleProvider";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function LocationBands() {
  const { t } = useLocale();

  return (
    <>
      {t.locations.map((location) =>
        location.variant === "orange" ? (
          <OrangeLocation key={location.id} location={location} />
        ) : (
          <WhiteLocation key={location.id} location={location} />
        ),
      )}
    </>
  );
}

function OrangeLocation({ location }: { location: LocationBandCopy }) {
  const headingId = `location-${location.id}`;

  return (
    <section className="border-b-4 border-navy bg-brand py-10 sm:py-16" aria-labelledby={headingId} id={location.id}>
      <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12">
        <div className="min-w-0 text-white">
          <h2 id={headingId} className="text-xl font-extrabold leading-snug sm:text-3xl">
            {location.heading}{" "}
            <a href={SITE.phoneHref} className="inline-block text-white" dir="ltr">
              {SITE.phone}
            </a>{" "}
            <span className="underline decoration-white decoration-2 underline-offset-4 sm:underline-offset-8">
              {location.city}
            </span>
          </h2>
          <p className="mt-4 max-w-xl text-[15px] leading-7 text-white/95 sm:mt-5 sm:leading-8">
            {location.body}
          </p>
          <LocationButtons
            callLabel={location.callLabel}
            whatsappLabel={location.whatsappLabel}
            tone="orange"
          />
        </div>
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border-4 border-navy shadow-lg sm:rounded-[2.5rem]">
          <Image
            src={location.image}
            alt={location.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

function WhiteLocation({ location }: { location: LocationBandCopy }) {
  const headingId = `location-${location.id}`;

  return (
    <section className="bg-white py-10 sm:py-16" aria-labelledby={headingId} id={location.id}>
      <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12">
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-zinc-300 shadow-lg">
          <Image
            src={location.image}
            alt={location.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="min-w-0">
          <h2
            id={headingId}
            className="text-xl font-extrabold leading-snug text-zinc-900 sm:text-3xl"
          >
            {location.heading}{" "}
            <a href={SITE.phoneHref} className="inline-block text-zinc-900" dir="ltr">
              {SITE.phone}
            </a>
          </h2>
          <p className="mt-3 text-2xl font-bold text-zinc-400 sm:text-4xl">{location.city}</p>
          <span className="mt-4 block h-px w-20 bg-zinc-200" aria-hidden />
          <p className="mt-4 max-w-xl text-[15px] leading-7 text-zinc-800 sm:mt-5 sm:leading-8">
            {location.body}
          </p>
          <LocationButtons
            callLabel={location.callLabel}
            whatsappLabel={location.whatsappLabel}
            tone="white"
          />
        </div>
      </div>
    </section>
  );
}

function LocationButtons({
  callLabel,
  whatsappLabel,
  tone,
}: {
  callLabel: string;
  whatsappLabel: string;
  tone: "orange" | "white";
}) {
  const callClass =
    tone === "orange"
      ? "inline-flex w-full items-center justify-center rounded-lg bg-navy px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-navy/90 sm:w-auto sm:py-2.5"
      : "inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-zinc-900 shadow-md ring-1 ring-black/10 transition hover:bg-zinc-50 sm:w-auto sm:py-2.5";

  return (
    <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap">
      <a href={SITE.phoneHref} className={callClass}>
        {tone === "white" ? <PhoneIcon /> : null}
        {callLabel}
      </a>
      <a
        href={SITE.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-whatsapp px-5 py-3 text-sm font-bold text-white shadow-md transition hover:brightness-95 sm:w-auto sm:py-2.5"
      >
        <WhatsAppIcon />
        {whatsappLabel}
      </a>
    </div>
  );
}

function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1L6.6 10.8z" />
    </svg>
  );
}
