"use client";

import { usePathname } from "next/navigation";
import HeaderMenu from "./HeaderMenu";
import Icon from "./Icon";
import { useI18n } from "./I18nProvider";
import { LOCALES, LOCALE_COOKIE, LOCALE_NAMES, localize, stripLocale } from "../lib/i18n";

// Guarda el idioma elegido (la detección automática deja de aplicarse) y abre la misma página en ese idioma.
// Es una carga completa: cambia el layout raíz (lang del html), que no debe volver a montarse en el cliente.
export function chooseLanguage(lang) {
  document.cookie = `${LOCALE_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`;
}

export const pathIn = (pathname, lang) => localize(stripLocale(pathname), lang) + (typeof window !== "undefined" ? window.location.search + window.location.hash : "");

// Icono de mundo en la cabecera; el panel lista los cuatro idiomas con su nombre.
export default function LanguageSelect() {
  const { lang, t } = useI18n();
  const pathname = usePathname();
  return <HeaderMenu className="langMenu" label={`${t.language.label}: ${LOCALE_NAMES[lang]}`} icon={<Icon name="globe" size={19}/>}>
    {() => <ul className="headerOptions" aria-label={t.language.label}>{LOCALES.map(code => <li key={code}>
      <a href={pathIn(pathname, code)} lang={code} hrefLang={code} aria-current={code === lang ? "true" : undefined} onClick={() => chooseLanguage(code)}>{LOCALE_NAMES[code]}<span className="headerCode">{code}</span></a>
    </li>)}</ul>}
  </HeaderMenu>;
}
