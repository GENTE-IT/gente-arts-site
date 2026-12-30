import { getDictionary } from "../dictionaries";
import { categories } from "../data/products";
import { formatDay, formatMoney, localize } from "./i18n";

// Idioma de la página y ayudas para textos, precios, fechas, enlaces y datos de producto traducidos.
// Se usa igual en componentes de servidor (directamente) y de cliente (con useI18n).
export function i18n(lang) {
  const t = getDictionary(lang);
  return {
    lang, t,
    money: value => formatMoney(value, lang),
    date: iso => formatDay(iso, lang),
    href: path => localize(path, lang),
    category: product => ({ ...categories[product.category], ...t.categories[product.category] }),
    describe: product => t.products[product.id] ?? { description: product.description, features: product.features },
    deps: product => product.dependencies.map(item => (item === "Ninguna" ? t.common.none : item)),
  };
}
