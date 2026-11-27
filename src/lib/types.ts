export type Locale = "ar" | "en";

export interface NavItem {
  href: string;
  label: string;
}

export interface HeroSlide {
  title: string;
  description: string;
  image: string;
  /** Full designed banner — skip text/dark overlay so artwork stays readable */
  isBanner?: boolean;
}

export interface IntroCopy {
  heading: string;
  subheading: string;
  city: string;
  body: string;
  callLabel: string;
  whatsappLabel: string;
  imageAlts: {
    top: string;
    bottom: string;
    tall: string;
  };
}

export interface CoverageCity {
  id: string;
  name: string;
  blurb: string;
  href?: string;
}

export interface CoverageMapCopy {
  kicker: string;
  heading: string;
  body: string;
  mapLabel: string;
  gulfLabel: string;
  coverageHint: string;
  callLabel: string;
  whatsappLabel: string;
  cities: CoverageCity[];
}

export interface LocationBandCopy {
  id: string;
  variant: "orange" | "white";
  heading: string;
  city: string;
  body: string;
  callLabel: string;
  whatsappLabel: string;
  image: string;
  imageAlt: string;
}

export interface CityServiceCard {
  title: string;
  body: string;
  image: string;
  imageAlt: string;
}

export interface ServiceItem {
  slug: string;
  number: string;
  title: string;
  short: string;
  description: string;
  image: string;
  seoTitle: string;
  seoDescription: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  paragraphs: string[];
}

export interface ContactCopy {
  heroTitle: string;
  formTitle: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  send: string;
  sending: string;
  success: string;
  error: string;
}

export interface Dictionary {
  siteName: string;
  siteTagline: string;
  nav: NavItem[];
  callNow: string;
  contactUs: string;
  readMore: string;
  servicesHeading: string;
  servicesIntro: string;
  slides: HeroSlide[];
  intro: IntroCopy;
  coverage: CoverageMapCopy;
  locations: LocationBandCopy[];
  cityCardsHeading: string;
  cityCards: CityServiceCard[];
  services: ServiceItem[];
  packingCardsHeading: string;
  packingCards: CityServiceCard[];
  blogHeroTitle: string;
  blogHeroImage: string;
  posts: BlogPost[];
  contact: ContactCopy;
  footerNav: NavItem[];
  footerCopyright: string;
  address: string;
  languageLabel: string;
}
