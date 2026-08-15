export const SERVICE_SLUGS = [
  "house-moving",
  "ac-purchase",
  "furniture-purchase",
  "load-unload",
  "curtain-fitting",
  "house-cleaning",
] as const;

export type ServiceSlug = (typeof SERVICE_SLUGS)[number];
