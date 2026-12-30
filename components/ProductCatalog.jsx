"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import AccessCard from "./AccessCard";
import Icon from "./Icon";
import Logo from "./brand/Logo";
import Raya from "./brand/Raya";
import { useShop } from "./ShopProvider";
import { categories, fullName } from "../data/products";
import { useI18n } from "./I18nProvider";
import JellyRadio from "./reactbits/JellyRadio";
import Select from "./Select";
import ProductView from "./store/ProductView";

// Un recurso sin ESX ni QBCore (mapeados, ropa) no depende del framework: aparece con cualquiera.
const fitsFramework = (product, framework) => framework === "all" || product.compat.includes(framework) || !product.compat.some(item => item === "ESX" || item === "QBCore");
const normalize = value => value.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

// Abre un producto con ?p=<id> y aplica una categoría con ?cat=<id> (enlaces desde la portada).
function DeepLink({ products, onSelect, onCategory }) {
  const params = useSearchParams();
  const id = params.get("p");
  const cat = params.get("cat");
  useEffect(() => { const match = products.find(product => product.id === id); if (match) onSelect(match); }, [id, products, onSelect]);
  useEffect(() => { if (cat && categories[cat]) onCategory(cat); }, [cat, onCategory]);
  return null;
}

export default function ProductCatalog({ products }) {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const [framework, setFramework] = useState("all");
  const [selected, setSelected] = useState(null);
  const { cart, add } = useShop();
  const { lang, t, category: categoryOf, describe } = useI18n();
  const c = t.catalog;
  const filters = [["all", c.all], ...Object.keys(categories).map(value => [value, t.categories[value].plural])];
  const SORTS = ["featured", "price-asc", "price-desc", "name"].map(value => ({ value, label: c.sorts[value] }));
  const FRAMEWORKS = [{ value: "all", label: c.frameworkAll }, { value: "ESX", label: "ESX" }, { value: "QBCore", label: "QBCore" }];
  const visible = useMemo(() => {
    const filtered = products.filter(product => (filter === "all" || product.category === filter) && fitsFramework(product, framework) && normalize(`${product.name} ${product.resource} ${categoryOf(product).label} ${describe(product).description}`).includes(normalize(query)));
    return sort === "price-asc" ? filtered.sort((a, b) => a.price - b.price) : sort === "price-desc" ? filtered.sort((a, b) => b.price - a.price) : sort === "name" ? filtered.sort((a, b) => a.name.localeCompare(b.name, lang)) : filtered;
  }, [products, filter, query, sort, framework, lang]);
  const reset = () => { setFilter("all"); setQuery(""); setSort("featured"); setFramework("all"); };
  // Identidad estable: DeepLink vuelve a ejecutarse si cambia.
  const open = useCallback(product => setSelected(product), []);

  return <section className="catalogPageStore" id="catalogo" aria-labelledby="catalog-title">
    <Suspense fallback={null}><DeepLink products={products} onSelect={open} onCategory={setFilter}/></Suspense>
    <div className="sectionHeading"><h2 id="catalog-title" data-split>{c.title}</h2></div>
    <div className="catalogControls" data-reveal="fade"><div className="filters"><JellyRadio items={filters.filter(([value]) => value === "all" || products.some(product => product.category === value)).map(([value, label]) => ({ value, label: <>{value !== "all" && <Raya band={categories[value].band}/>}{label}<span className="filterCount">{products.filter(product => value === "all" || product.category === value).length}</span></> }))} value={filter} onChange={setFilter} ariaLabel={c.filter} chipColor="var(--paper-2)" activeColor="var(--ink)" textColor="var(--nav-text)" activeTextColor="var(--ink-contrast)" size="md" gap={4} radius={18} swell={0.14} barge={4} shrink={0.04} jelly={1} bounce={0.28} stagger={20} stiffness={560}/></div><label className="search"><Icon name="search" size={18}/><input value={query} onChange={event => setQuery(event.target.value)} type="search" placeholder={c.search} aria-label={c.searchLabel}/></label></div>
    <div className="catalogMeta"><p role="status" aria-live="polite">{c.count(visible.length)} <span>{c.sample}</span></p><div className="catalogSelects"><Select label={c.framework} value={framework} options={FRAMEWORKS} onChange={setFramework}/><Select label={c.sortBy} value={sort} options={SORTS} onChange={setSort}/></div></div>
    <div className="productGrid" data-batch>{visible.map((product, index) => <article className="productCard" key={product.id} style={{ "--i": index }}>
      <button className="productOpen" onClick={() => open(product)} aria-label={c.view(fullName(product))}><AccessCard product={product} sizes="(max-width: 600px) 92vw, (max-width: 1100px) 46vw, 30vw"/></button>
      <div className="productInfo"><div><h3><button onClick={() => open(product)}>{fullName(product)}</button></h3><p className="productSummary">{describe(product).description}</p></div><div className="productActions"><button className={`quickAdd ${cart.includes(product.id) ? "isAdded" : ""}`} onClick={() => add(product)} aria-label={cart.includes(product.id) ? c.inCart(product.name) : c.add(product.name)}><Icon name={cart.includes(product.id) ? "check" : "plus"} size={18}/></button></div></div>
    </article>)}</div>
    {!visible.length && <div className="emptyResults"><Logo variant="isotipo" x={26}/><h3>{c.emptyTitle}</h3><p>{c.emptyText}</p><button className="button darkButton" onClick={reset}>{c.reset} <Icon name="refresh" size={18}/></button></div>}
    <div className="catalogNotice" data-reveal="fade"><span className="statusDot"/><p>{c.notice}</p></div>
    {selected && <ProductView products={products} id={selected.id} onClose={() => setSelected(null)}/>}
  </section>;
}
