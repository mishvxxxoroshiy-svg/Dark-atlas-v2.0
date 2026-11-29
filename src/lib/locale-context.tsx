"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { dict, LOCALES } from "./i18n";
import { pick as pickText } from "./types";
import type { Locale, LocalizedText } from "./types";

type LocaleContextValue = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (typeof dict extends (l: Locale) => infer D ? D : never)["ui"];
  nav: (typeof dict extends (l: Locale) => infer D ? D : never)["nav"];
  map: (typeof dict extends (l: Locale) => infer D ? D : never)["map"];
  L: (text: LocalizedText) => string;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({
  initialLocale,
  children,
}: {
  initialLocale: Locale;
  children: ReactNode;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    document.cookie = `da-locale=${l};path=/;max-age=31536000;samesite=lax`;
  }, []);

  const value = useMemo<LocaleContextValue>(() => {
    const d = dict(locale);
    return {
      locale,
      setLocale,
      t: d.ui,
      nav: d.nav,
      map: d.map,
      L: (text: LocalizedText) => pickText(text, locale),
    };
  }, [locale, setLocale]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used inside LocaleProvider");
  return ctx;
}

export { LOCALES };
