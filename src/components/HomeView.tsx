"use client";

import { CityCards } from "./CityCards";
import { Gallery } from "./Gallery";
import { HeroSlider } from "./HeroSlider";
import { IntroSection } from "./IntroSection";
import { LocationBands } from "./LocationBands";
import { PackingCards } from "./PackingCards";
import { ServiceCards } from "./ServiceCards";

export function HomeView() {
  return (
    <>
      <HeroSlider />
      <IntroSection />
      <LocationBands />
      <CityCards />
      <ServiceCards />
      <PackingCards />
      <Gallery />
    </>
  );
}
