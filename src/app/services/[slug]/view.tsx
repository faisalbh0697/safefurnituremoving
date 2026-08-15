"use client";

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useLocale } from "@/components/LocaleProvider";
import { PageHero } from "@/components/PageHero";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { SITE } from "@/lib/site";

export function ServiceDetailView({ slug }: { slug: string }) {
  const { t } = useLocale();
  const service = t.services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  const others = t.services.filter((item) => item.slug !== slug);

  return (
    <>
      <PageHero title={service.title} image={service.image} />
      <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
        <p className="text-sm font-extrabold tracking-widest text-brand">{service.number}</p>
        <h2 className="mt-2 text-xl font-extrabold text-navy sm:text-3xl">{service.title}</h2>
        <p className="mt-5 text-[16px] leading-7 text-zinc-700 sm:mt-6 sm:leading-8">{service.description}</p>
        <div className="relative my-6 aspect-[16/9] overflow-hidden rounded-xl sm:my-8">
          <Image
            src={service.image}
            alt={service.title}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={SITE.phoneHref}
            className="inline-flex w-full items-center justify-center rounded-md bg-brand px-5 py-3 text-sm font-bold text-white hover:bg-brand-dark sm:w-auto sm:py-2.5"
          >
            {t.callNow} · <span dir="ltr">{SITE.phone}</span>
          </a>
          <a
            href={SITE.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#25D366] px-5 py-3 text-sm font-bold text-white sm:w-auto sm:py-2.5"
          >
            <WhatsAppIcon />
            WhatsApp
          </a>
        </div>
      </article>

      <section className="border-t border-black/5 bg-zinc-50 py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-xl font-extrabold text-navy">{t.servicesHeading}</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/services/${item.slug}`}
                  className="block rounded-xl bg-white p-5 ring-1 ring-black/5 transition hover:ring-brand"
                >
                  <span className="text-xs font-extrabold text-brand">{item.number}</span>
                  <h3 className="mt-1 font-bold text-navy">{item.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-zinc-600">{item.short}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
