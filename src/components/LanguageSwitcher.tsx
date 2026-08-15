"use client";

import { useState } from "react";
import { useLocale } from "./LocaleProvider";
import type { Locale } from "@/lib/types";

const OPTIONS: { id: Locale; label: string; flag: string }[] = [
  { id: "ar", label: "AR", flag: "🇸🇦" },
  { id: "en", label: "EN", flag: "🇬🇧" },
];

export function LanguageSwitcher({ variant = "floating" }: { variant?: "floating" | "inline" }) {
  const { locale, setLocale } = useLocale();
  const [open, setOpen] = useState(false);
  const current = OPTIONS.find((o) => o.id === locale) ?? OPTIONS[0];

  return (
    <div className={variant === "floating" ? "fixed bottom-5 start-4 z-50" : "relative"}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm font-semibold text-zinc-800 shadow-sm"
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <span aria-hidden>{current.flag}</span>
        {current.label}
        <span aria-hidden className="text-[10px]">▲</span>
      </button>
      {open ? (
        <ul
          role="listbox"
          className="absolute bottom-full mb-2 min-w-full overflow-hidden rounded-md border border-zinc-200 bg-white shadow-lg"
        >
          {OPTIONS.map((option) => (
            <li key={option.id}>
              <button
                type="button"
                role="option"
                aria-selected={option.id === locale}
                className="flex w-full items-center gap-2 px-3 py-2 text-sm hover:bg-zinc-50"
                onClick={() => {
                  setLocale(option.id);
                  setOpen(false);
                }}
              >
                <span aria-hidden>{option.flag}</span>
                {option.label}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
