"use client";

import { PageHero } from "@/components/PageHero";
import { ServicesSerial } from "@/components/ServicesSerial";
import { useLocale } from "@/components/LocaleProvider";

export function ServicesListView() {
  const { t } = useLocale();

  return (
    <>
      <PageHero title={t.servicesHeading} image="/images/crew-truck-sofa.jpg" />
      <ServicesSerial hideHeader />
    </>
  );
}
