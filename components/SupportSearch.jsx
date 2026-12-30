"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";
import { useI18n } from "./I18nProvider";

// Quita tildes y mayúsculas para que «instalacion» encuentre «Instalación».
const plain = text => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/*
 * Buscador de Soporte: filtra a la vista las preguntas y los Docs (los elementos con data-search)
 * y oculta los bloques que se quedan vacíos. Sin buscar, todo se ve como siempre.
 */
export default function SupportSearch() {
  const { t } = useI18n();
  const s = t.support;
  const [query, setQuery] = useState("");
  const [empty, setEmpty] = useState(false);
  useEffect(() => {
    const words = plain(query.trim()).split(/\s+/).filter(Boolean);
    let shown = 0;
    document.querySelectorAll("[data-search]").forEach(item => {
      const match = words.every(word => plain(item.textContent).includes(word));
      item.hidden = !match;
      if (match) shown += 1;
    });
    document.querySelectorAll("[data-search-group]").forEach(group => { group.hidden = words.length > 0 && !group.querySelector("[data-search]:not([hidden])"); });
    setEmpty(words.length > 0 && shown === 0);
  }, [query]);
  return <div className="supportSearch">
    <label className="supportSearchField"><Icon name="search" size={18}/><span className="srOnly">{s.searchLabel}</span>
      <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder={s.searchPlaceholder} autoComplete="off"/>
    </label>
    <p className="supportSearchEmpty" role="status">{empty ? s.searchEmpty : ""}</p>
  </div>;
}
