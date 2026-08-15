"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "./LocaleProvider";
import type { Locale } from "@/lib/types";

const OPTIONS: { id: Locale; label: string; flag: string }[] = [
  { id: "ar", label: "AR", flag: "🇸🇦" },
  { id: "en", label: "EN", flag: "🇬🇧" },
];

export function LanguageSwitcher() {
  const { locale, setLocale } = useLocale();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const current = OPTIONS.find((o) => o.id === locale) ?? OPTIONS[0];

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] start-[max(0.75rem,env(safe-area-inset-left))] z-50"
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-800 shadow-lg"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label="Language"
      >
        <span aria-hidden>{current.flag}</span>
        {current.label}
        <span aria-hidden className="text-[10px]">
          ▲
        </span>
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
