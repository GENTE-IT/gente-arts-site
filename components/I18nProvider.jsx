"use client";

import { createContext, useContext, useMemo } from "react";
import { i18n } from "../lib/translate";
import { DEFAULT_LOCALE } from "../lib/i18n";

const I18nContext = createContext(null);

export default function I18nProvider({ lang, children }) {
  const value = useMemo(() => i18n(lang), [lang]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export const useI18n = () => useContext(I18nContext) ?? i18n(DEFAULT_LOCALE);
