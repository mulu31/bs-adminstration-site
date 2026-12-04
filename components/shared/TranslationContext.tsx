"use client";

import { createContext, useContext } from "react";
import type { Translations } from "@/lib/translations";
import type { Locale } from "@/lib/locale";

interface TranslationContextType {
  t: Translations;
  locale: Locale;
}

const TranslationContext = createContext<TranslationContextType>({
  t: {} as Translations,
  locale: "en",
});

export function TranslationProvider({
  children,
  t,
  locale,
}: {
  children: React.ReactNode;
  t: Translations;
  locale: Locale;
}) {
  return (
    <TranslationContext.Provider value={{ t, locale }}>
      {children}
    </TranslationContext.Provider>
  );
}

export function useTranslations() {
  return useContext(TranslationContext);
}
