import { ar } from "./ar";
import { en } from "./en";
import type { Dictionary, Locale } from "@/lib/types";

export const dictionaries: Record<Locale, Dictionary> = { ar, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
