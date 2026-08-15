"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";
import { useLocale } from "./LocaleProvider";
import { WhatsAppIcon } from "./WhatsAppIcon";
import type { Locale } from "@/lib/types";

export function Header() {
  const { t, locale, setLocale } = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:h-[76px] sm:gap-3 sm:px-6">
        <Link href="/" className="flex min-w-0 shrink items-center" aria-label={t.siteName}>
          <Image
            src="/images/logo.png"
            alt="Furniture Moving — Faiez Hammoudest"
            width={2005}
            height={494}
            className="h-8 w-auto max-w-[min(158px,42vw)] object-contain sm:h-14 sm:max-w-[220px]"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {t.nav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[15px] font-semibold transition-colors ${
                  active ? "text-brand" : "text-navy hover:text-brand"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-lg bg-brand text-white lg:hidden"
            aria-expanded={open}
            aria-label="Menu Toggle"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>

          <a
            href={SITE.phoneHref}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand px-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-brand-dark sm:h-11 sm:px-4"
          >
            <PhoneIcon />
            <span className="hidden sm:inline" dir="ltr">
              {SITE.phone}
            </span>
          </a>
        </div>
      </div>

      {open ? (
        <div className="border-t border-black/5 bg-white lg:hidden">
          <nav className="mx-auto flex max-h-[calc(100dvh-4rem)] max-w-7xl flex-col overflow-y-auto px-4 py-3" aria-label="Mobile">
            {t.nav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`border-b border-black/5 py-3.5 text-base font-semibold ${
                    active ? "text-brand" : "text-navy"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="mt-4 flex gap-2">
              {(["ar", "en"] as const).map((id: Locale) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setLocale(id)}
                  className={`flex-1 rounded-lg py-2.5 text-sm font-bold ${
                    locale === id
                      ? "bg-navy text-white"
                      : "bg-zinc-100 text-navy"
                  }`}
                >
                  {id === "ar" ? "العربية" : "English"}
                </button>
              ))}
            </div>

            <div className="mt-3 flex flex-col gap-2">
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-4 py-3 text-sm font-bold text-white"
              >
                <PhoneIcon />
                <span dir="ltr">{SITE.phone}</span>
              </a>
              <a
                href={SITE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-whatsapp px-4 py-3 text-sm font-bold text-white"
              >
                <WhatsAppIcon />
                WhatsApp
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function MenuIcon() {
  return (
    <svg width="22" height="16" viewBox="0 0 22 16" fill="none" aria-hidden>
      <path
        d="M1 1.5h20M1 8h20M1 14.5h20"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path
        d="M2 2l14 14M16 2L2 16"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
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
