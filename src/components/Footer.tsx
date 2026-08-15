"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/site";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useLocale } from "./LocaleProvider";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Footer() {
  const { t } = useLocale();
  const pathname = usePathname();
  const links = t.footerNav.filter((item) => item.href !== "/contact");
  const callLink = t.footerNav.find((item) => item.href === "/contact");

  return (
    <footer className="bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-[1fr_2fr_1fr] lg:gap-8">
        <Link href="/" className="flex justify-center lg:justify-start" aria-label={t.siteName}>
          <Image
            src="/images/logo.png"
            alt={t.siteName}
            width={2005}
            height={494}
            className="h-12 w-auto max-w-[220px] object-contain sm:h-20 sm:max-w-none"
          />
        </Link>

        <nav className="flex flex-col items-center" aria-label="Footer">
          <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-x-6 sm:gap-y-3">
            {links.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`text-[15px] font-semibold ${
                      active
                        ? "text-brand underline decoration-navy decoration-2 underline-offset-8"
                        : "text-zinc-900 hover:text-brand"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          {callLink ? (
            <Link
              href={callLink.href}
              className={`mt-5 text-[15px] font-semibold ${
                pathname === "/contact" ? "text-brand" : "text-zinc-900 hover:text-brand"
              }`}
            >
              {callLink.label}
            </Link>
          ) : null}
        </nav>

        <ul className="mx-auto max-w-sm space-y-3 px-2 text-sm font-medium text-zinc-900 lg:mx-0 lg:max-w-none lg:px-0">
          <li>
            <a href={SITE.phoneHref} className="inline-flex items-center gap-2 hover:text-brand">
              <PhoneIcon />
              <span dir="ltr">{SITE.phone}</span>
            </a>
          </li>
          <li>
            <a
              href={SITE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-brand"
            >
              <WhatsAppIcon size={16} />
              <span dir="ltr">{SITE.whatsapp}</span>
            </a>
          </li>
          <li className="inline-flex items-start gap-2">
            <PinIcon />
            <span>{t.address}</span>
          </li>
        </ul>
      </div>

      <div className="bg-brand text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 px-4 py-4 pe-16 sm:flex-row sm:justify-between sm:px-6 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <LanguageSwitcher variant="inline" />
            <a
              href={SITE.developerWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white/95 hover:underline"
            >
              Developed By {SITE.developer}
            </a>
          </div>
          <p dir="ltr" className="text-center text-sm text-white/95">
            {t.footerCopyright}
          </p>
        </div>
      </div>
    </footer>
  );
}

function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1L6.6 10.8z" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden className="mt-0.5 shrink-0">
      <path d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5c-1.4 0-2.5-1.1-2.5-2.5S10.6 6.5 12 6.5s2.5 1.1 2.5 2.5S13.4 11.5 12 11.5z" />
    </svg>
  );
}
