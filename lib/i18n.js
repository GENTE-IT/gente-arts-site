// Idiomas del sitio. Cada página vive bajo /<idioma>/…; proxy.js redirige las direcciones sin idioma
// según la cookie NEXT_LOCALE (idioma elegido a mano) o, si no hay, el idioma del navegador o del dispositivo.
export const LOCALES = ["en", "es", "pt", "fr"];
export const DEFAULT_LOCALE = "en";
export const LOCALE_COOKIE = "NEXT_LOCALE";
export const LOCALE_NAMES = { en: "English", es: "Español", pt: "Português", fr: "Français" };
// Etiqueta regional para fechas y precios.
export const INTL = { en: "en-GB", es: "es-ES", pt: "pt-BR", fr: "fr-FR" };
export const OG_LOCALE = { en: "en_GB", es: "es_ES", pt: "pt_BR", fr: "fr_FR" };

export const hasLocale = value => LOCALES.includes(value);

// «es-ES,es;q=0.9,en;q=0.8» → el primer idioma admitido, por orden de preferencia.
export function pickLocale(header) {
  if (!header) return DEFAULT_LOCALE;
  const ranked = header.split(",").map((part, index) => {
    const [tag, ...params] = part.trim().split(";");
    const q = params.find(param => param.trim().startsWith("q="));
    return { lang: tag.trim().toLowerCase().split("-")[0], q: q ? Number(q.trim().slice(2)) || 0 : 1, index };
  }).sort((a, b) => b.q - a.q || a.index - b.index);
  return ranked.find(item => hasLocale(item.lang))?.lang ?? DEFAULT_LOCALE;
}

// "/gta-v#catalogo" → "/es/gta-v#catalogo"; "/" → "/es"; "/#tienda" → "/es#tienda".
export function localize(path, lang) {
  if (typeof path !== "string" || !path.startsWith("/") || path.startsWith("//")) return path;
  if (LOCALES.some(locale => path === `/${locale}` || path.startsWith(`/${locale}/`) || path.startsWith(`/${locale}#`) || path.startsWith(`/${locale}?`))) return path;
  if (path === "/") return `/${lang}`;
  if (path.startsWith("/#") || path.startsWith("/?")) return `/${lang}${path.slice(1)}`;
  return `/${lang}${path}`;
}

// "/es/gta-v" → "/gta-v"; "/es" → "/".
export function stripLocale(pathname = "/") {
  const [, first, ...rest] = pathname.split("/");
  return hasLocale(first) ? `/${rest.join("/")}` : pathname;
}

// Enlaces canónicos y alternativos para los metadatos de cada página.
export function alternates(path, lang) {
  const at = locale => (path === "/" ? `/${locale}` : `/${locale}${path}`);
  return { canonical: at(lang), languages: { ...Object.fromEntries(LOCALES.map(locale => [locale, at(locale)])), "x-default": at(DEFAULT_LOCALE) } };
}

export const formatMoney = (value, lang) => new Intl.NumberFormat(INTL[lang] ?? INTL.es, { style: "currency", currency: "EUR" }).format(value);
export const formatDay = (iso, lang) => new Date(`${iso}T00:00:00`).toLocaleDateString(INTL[lang] ?? INTL.es, { day: "2-digit", month: "2-digit", year: "numeric" });
