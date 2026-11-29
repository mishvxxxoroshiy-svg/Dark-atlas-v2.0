"use client";

import { LOCALES, useLocale } from "@/lib/locale-context";

export function LanguageSwitcher() {
  const { locale, setLocale } = useLocale();

  return (
    <div
      className="hidden items-center border border-border bg-card/60 sm:flex"
      role="group"
      aria-label="Language"
    >
      {LOCALES.map((l) => (
        <button
          key={l.id}
          type="button"
          onClick={() => setLocale(l.id)}
          aria-pressed={locale === l.id}
          className={`px-2 py-1.5 font-mono text-[10px] tracking-[0.2em] transition-colors ${
            locale === l.id
              ? "bg-primary/20 text-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {l.short}
        </button>
      ))}
    </div>
  );
}
