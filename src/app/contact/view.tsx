"use client";

import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { useLocale } from "@/components/LocaleProvider";
import { SITE } from "@/lib/site";

export function ContactView() {
  const { t } = useLocale();

  return (
    <>
      <PageHero title={t.contact.heroTitle} image="/images/crew-truck-sofa.jpg" />
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-2 lg:gap-10">
        <ContactForm />
        <aside className="space-y-5">
            <h2 className="text-xl font-extrabold text-navy sm:text-2xl">{t.contact.formTitle}</h2>
          <ul className="space-y-4 text-lg font-bold">
            <li>
              <a href={SITE.phoneHref} className="text-brand" dir="ltr">
                {SITE.phone}
              </a>
            </li>
            <li>
              <a href={SITE.whatsappHref} className="text-brand" dir="ltr">
                {SITE.whatsapp}
              </a>
            </li>
            <li className="text-navy">{t.address}</li>
          </ul>
        </aside>
      </section>
    </>
  );
}
