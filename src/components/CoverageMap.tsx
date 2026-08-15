"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";
import type { CoverageCity } from "@/lib/types";
import { useLocale } from "./LocaleProvider";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface PinLayout {
  id: string;
  x: number;
  y: number;
  label: "left" | "right" | "bottom";
}

const PINS: PinLayout[] = [
  { id: "ras-tanura", x: 71, y: 16, label: "left" },
  { id: "safwa", x: 32, y: 22, label: "right" },
  { id: "qatif", x: 38, y: 36, label: "right" },
  { id: "dammam", x: 52, y: 51, label: "bottom" },
  { id: "dhahran", x: 30, y: 69, label: "right" },
  { id: "khobar", x: 68, y: 74, label: "left" },
];

export function CoverageMap() {
  const { t } = useLocale();
  const copy = t.coverage;
  const [activeId, setActiveId] = useState(copy.cities[0]?.id ?? "dammam");
  const activeCity = copy.cities.find((city) => city.id === activeId) ?? copy.cities[0];

  return (
    <section
      id="coverage"
      className="border-b-2 border-brand bg-zinc-50 py-10 sm:py-16"
      aria-labelledby="coverage-heading"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">{copy.kicker}</p>
          <h2
            id="coverage-heading"
            className="mt-2 text-xl font-extrabold leading-snug text-zinc-900 sm:text-3xl lg:text-[2rem]"
          >
            {copy.heading}
          </h2>
          <span className="mt-4 block h-px w-16 bg-brand" aria-hidden />
          <p className="mt-5 max-w-xl text-[15px] leading-7 text-zinc-700 sm:leading-8">{copy.body}</p>

          <ul className="mt-6 grid gap-2 sm:mt-7">
            {copy.cities.map((city) => {
              const selected = city.id === activeId;
              const className = `flex w-full min-w-0 items-start gap-3 rounded-xl border bg-white px-4 py-3 text-start shadow-sm transition ${
                selected
                  ? "border-brand ring-1 ring-brand"
                  : "border-zinc-200 hover:border-brand/50"
              }`;

              const inner = (
                <>
                  <span
                    className={`mt-1 grid h-2.5 w-2.5 shrink-0 place-items-center rounded-full ${
                      selected ? "bg-brand" : "bg-navy"
                    }`}
                    aria-hidden
                  />
                  <span className="min-w-0">
                    <h3 className="text-sm font-extrabold text-navy sm:text-[15px]">
                      {city.name}
                    </h3>
                    <span className="mt-0.5 block text-[13px] leading-6 text-zinc-600">
                      {city.blurb}
                    </span>
                  </span>
                </>
              );

              return (
                <li key={city.id}>
                  {city.href ? (
                    <a
                      href={city.href}
                      className={className}
                      onMouseEnter={() => setActiveId(city.id)}
                      onFocus={() => setActiveId(city.id)}
                    >
                      {inner}
                    </a>
                  ) : (
                    <button
                      type="button"
                      className={className}
                      onClick={() => setActiveId(city.id)}
                      onMouseEnter={() => setActiveId(city.id)}
                      onFocus={() => setActiveId(city.id)}
                      aria-pressed={selected}
                    >
                      {inner}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>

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

        <div className="min-w-0">
          <div
            className="relative overflow-hidden rounded-2xl border-4 border-navy bg-[#cfe4f4] shadow-lg sm:rounded-[2.5rem]"
            dir="ltr"
          >
            <div className="relative aspect-[4/5] sm:aspect-[3/4]">
              <EasternProvinceSvg />
              <p className="pointer-events-none absolute right-4 top-[40%] max-w-[7rem] text-right text-[11px] font-bold leading-4 text-navy/45">
                {copy.gulfLabel}
              </p>
              <p className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-brand shadow-sm ring-1 ring-brand/20">
                {copy.coverageHint}
              </p>
              {PINS.map((pin) => {
                const city = copy.cities.find((item) => item.id === pin.id);
                if (!city) return null;
                return (
                  <MapPin
                    key={pin.id}
                    pin={pin}
                    city={city}
                    active={city.id === activeId}
                    onActivate={() => setActiveId(city.id)}
                  />
                );
              })}
            </div>
            <span className="sr-only">{copy.mapLabel}</span>
          </div>
          {activeCity ? (
            <p className="mt-3 text-center text-sm font-semibold text-navy">
              {activeCity.name}
              <span className="font-medium text-zinc-500"> — {activeCity.blurb}</span>
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function MapPin({
  pin,
  city,
  active,
  onActivate,
}: {
  pin: PinLayout;
  city: CoverageCity;
  active: boolean;
  onActivate: () => void;
}) {
  const labelClass =
    pin.label === "left"
      ? "right-[calc(100%-2px)] top-1/2 -translate-y-1/2 pe-2"
      : pin.label === "right"
        ? "left-[calc(100%-2px)] top-1/2 -translate-y-1/2 ps-2"
        : "left-1/2 top-[calc(100%-4px)] -translate-x-1/2";

  const className = "absolute z-10 -translate-x-1/2 -translate-y-1/2";
  const style = { left: `${pin.x}%`, top: `${pin.y}%` };

  const body = (
    <span className="relative block h-11 w-11">
      {active ? (
        <span className="absolute inset-0 rounded-full bg-brand/25 animate-ping" aria-hidden />
      ) : null}
      <span
        className={`absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 bg-white shadow-md ${
          active ? "scale-125 border-brand" : "border-navy"
        }`}
      >
        <span
          className={`absolute inset-1 rounded-full ${active ? "bg-brand" : "bg-navy"}`}
          aria-hidden
        />
      </span>
      <span
        className={`pointer-events-none absolute z-20 whitespace-nowrap rounded-md bg-white/95 px-2 py-0.5 text-[11px] font-extrabold text-navy shadow-sm ring-1 ring-black/5 sm:text-xs ${labelClass}`}
      >
        {city.name}
      </span>
    </span>
  );

  if (city.href) {
    return (
      <a
        href={city.href}
        className={className}
        style={style}
        onMouseEnter={onActivate}
        onFocus={onActivate}
        aria-label={city.name}
      >
        {body}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={className}
      style={style}
      onClick={onActivate}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      aria-pressed={active}
      aria-label={city.name}
    >
      {body}
    </button>
  );
}

function EasternProvinceSvg() {
  return (
    <svg
      viewBox="0 0 400 520"
      className="absolute inset-0 h-full w-full"
      aria-hidden
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="gulf-water" x1="0" y1="0" x2="1" y2="0.2">
          <stop offset="0%" stopColor="#d7ebf7" />
          <stop offset="55%" stopColor="#b9d8ee" />
          <stop offset="100%" stopColor="#8ec4e4" />
        </linearGradient>
        <linearGradient id="land-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f6f0e4" />
          <stop offset="100%" stopColor="#eadfcd" />
        </linearGradient>
        <filter id="land-shadow" x="-5%" y="-5%" width="120%" height="120%">
          <feDropShadow dx="2" dy="0" stdDeviation="3" floodColor="#01407a" floodOpacity="0.12" />
        </filter>
      </defs>

      <rect width="400" height="520" fill="url(#gulf-water)" />

      <path
        d="M0 0 H228 C248 8 258 28 252 48 C248 62 268 58 322 72 C352 82 358 98 348 112 C336 128 304 124 286 138 C268 154 252 164 246 186 C258 196 298 208 296 238 C294 268 308 292 318 312 C338 336 366 348 358 376 C352 402 338 428 308 452 C284 472 268 496 252 520 H0 Z"
        fill="url(#land-fill)"
        filter="url(#land-shadow)"
      />

      <path
        d="M228 0 C248 8 258 28 252 48 C248 62 268 58 322 72 C352 82 358 98 348 112 C336 128 304 124 286 138 C268 154 252 164 246 186 C258 196 298 208 296 238 C294 268 308 292 318 312 C338 336 366 348 358 376 C352 402 338 428 308 452 C284 472 268 496 252 520"
        fill="none"
        stroke="#9bb8c9"
        strokeWidth="2"
      />

      <path
        d="M358 376 C372 372 388 368 400 366"
        fill="none"
        stroke="#d9cbb6"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M358 376 C372 372 388 368 400 366"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.5"
        strokeDasharray="6 5"
      />

      <path
        d="M70 30 V500 M140 20 V510 M200 40 V470"
        fill="none"
        stroke="#d7cbb8"
        strokeWidth="1.2"
      />
      <path
        d="M20 90 H240 M10 180 H230 M16 270 H250 M24 360 H270 M30 440 H240"
        fill="none"
        stroke="#e2d6c3"
        strokeWidth="1"
      />

      <ellipse cx="200" cy="248" rx="148" ry="198" fill="#f56901" fillOpacity="0.07" />
      <ellipse
        cx="200"
        cy="248"
        rx="148"
        ry="198"
        fill="none"
        stroke="#f56901"
        strokeWidth="2.5"
        strokeDasharray="10 8"
        className="[animation:coverage-dash_18s_linear_infinite]"
      />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1L6.6 10.8z" />
    </svg>
  );
}
