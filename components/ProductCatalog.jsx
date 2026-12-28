"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import AccessCard from "./AccessCard";
import Dialog from "./Dialog";
import Icon from "./Icon";
import Logo from "./brand/Logo";
import Raya from "./brand/Raya";
import { money, useShop } from "./ShopProvider";
import { categories, categoryOf, fullName, formatDate } from "../data/products";
import ProductLike from "./ProductLike";
import JellyRadio from "./reactbits/JellyRadio";
import Select from "./Select";

const filters = [["all", "Todo"], ...Object.entries(categories).map(([value, category]) => [value, category.plural])];
const SORTS = [{ value: "featured", label: "Selección del estudio" }, { value: "price-asc", label: "Menor precio" }, { value: "price-desc", label: "Mayor precio" }, { value: "name", label: "Nombre A–Z" }];
const FRAMEWORKS = [{ value: "all", label: "Todos" }, { value: "ESX", label: "ESX" }, { value: "QBCore", label: "QBCore" }];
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
  const [flipped, setFlipped] = useState(false);
  const { cart, add } = useShop();
  const visible = useMemo(() => {
    const filtered = products.filter(product => (filter === "all" || product.category === filter) && fitsFramework(product, framework) && normalize(`${product.name} ${product.resource} ${categoryOf(product).label} ${product.description}`).includes(normalize(query)));
    return sort === "price-asc" ? filtered.sort((a, b) => a.price - b.price) : sort === "price-desc" ? filtered.sort((a, b) => b.price - a.price) : sort === "name" ? filtered.sort((a, b) => a.name.localeCompare(b.name, "es")) : filtered;
  }, [products, filter, query, sort, framework]);
  const reset = () => { setFilter("all"); setQuery(""); setSort("featured"); setFramework("all"); };
  // Stable identity: DeepLink re-runs its effect when this changes, which would reset the flip.
  const open = useCallback(product => { setFlipped(false); setSelected(product); }, []);

  return <section className="catalogPageStore" id="catalogo" aria-labelledby="catalog-title">
    <Suspense fallback={null}><DeepLink products={products} onSelect={open} onCategory={setFilter}/></Suspense>
    <div className="sectionHeading"><h2 id="catalog-title" data-split>Catálogo</h2></div>
    <div className="catalogControls" data-reveal="fade"><div className="filters"><JellyRadio items={filters.filter(([value]) => value === "all" || products.some(product => product.category === value)).map(([value, label]) => ({ value, label: <>{value !== "all" && <Raya band={categories[value].band}/>}{label}<span className="filterCount">{products.filter(product => value === "all" || product.category === value).length}</span></> }))} value={filter} onChange={setFilter} ariaLabel="Filtrar catálogo" chipColor="var(--paper-2)" activeColor="var(--ink)" textColor="var(--nav-text)" activeTextColor="var(--ink-contrast)" size="md" gap={4} radius={18} swell={0.14} barge={4} shrink={0.04} jelly={1} bounce={0.28} stagger={20} stiffness={560}/></div><label className="search"><Icon name="search" size={18}/><input value={query} onChange={event => setQuery(event.target.value)} type="search" placeholder="Buscar un producto…" aria-label="Buscar producto"/></label></div>
    <div className="catalogMeta"><p role="status" aria-live="polite">{visible.length} {visible.length === 1 ? "producto" : "productos"} <span>· Precios de muestra</span></p><div className="catalogSelects"><Select label="Framework" value={framework} options={FRAMEWORKS} onChange={setFramework}/><Select label="Ordenar por" value={sort} options={SORTS} onChange={setSort}/></div></div>
    <div className="productGrid" data-batch>{visible.map((product, index) => <article className="productCard" key={product.id} style={{ "--i": index }}>
      <button className="productOpen" onClick={() => open(product)} aria-label={`Ver ${fullName(product)}`}><AccessCard product={product} sizes="(max-width: 600px) 92vw, (max-width: 1100px) 46vw, 30vw"/></button>
      <div className="productInfo"><div><h3><button onClick={() => open(product)}>{fullName(product)}</button></h3><p className="productSummary">{product.description}</p></div><div className="productActions"><ProductLike product={product} size={20}/><button className={`quickAdd ${cart.includes(product.id) ? "isAdded" : ""}`} onClick={() => add(product)} aria-label={cart.includes(product.id) ? `${product.name} ya está en la cesta` : `Añadir ${product.name} a la cesta`}><Icon name={cart.includes(product.id) ? "check" : "plus"} size={18}/></button></div></div>
    </article>)}</div>
    {!visible.length && <div className="emptyResults"><Logo variant="isotipo" x={26}/><h3>No encontramos ese producto.</h3><p>Prueba con otro nombre o vuelve a la colección completa.</p><button className="button darkButton" onClick={reset}>Limpiar filtros <Icon name="refresh" size={18}/></button></div>}
    <div className="catalogNotice" data-reveal="fade"><span className="statusDot"/><p>La compra y la activación aún no están disponibles.</p></div>
    {selected && <Dialog className="productDialog" labelId="product-title" onClose={() => setSelected(null)}><div className="productDialogInner">
      <button className="iconButton dialogClose" onClick={() => setSelected(null)} aria-label="Cerrar detalles"><Icon name="close"/></button>
      <div className="modalStage"><AccessCard product={selected} flipped={flipped} eager sizes="(max-width: 800px) 92vw, 50vw"/><button className="flipButton" onClick={() => setFlipped(value => !value)} aria-pressed={flipped}><Icon name="refresh" size={16}/>{flipped ? "Ver el frente" : "Girar la tarjeta"}</button></div>
      <div className="modalBody">
        <p className="kicker"><Raya band={categoryOf(selected).band}/>{categoryOf(selected).label} · {selected.gameLabel} · {selected.resource}</p>
        <h2 id="product-title">{fullName(selected)}</h2>
        <p className="description">{selected.description}</p>
        <dl className="specs"><div><dt>Versión</dt><dd>v{selected.version}</dd></div><div><dt>Compatible con</dt><dd>{selected.compat.join(" / ")}</dd></div><div><dt>Dependencias</dt><dd>{selected.dependencies.join(", ")}</dd></div><div><dt>Actualizado</dt><dd>{formatDate(selected.updated)}</dd></div></dl>
        <div className="modalPrice"><strong>{money(selected.price)}</strong><ProductLike product={selected} size={22}/></div>
        <button className="button darkButton full" onClick={() => add(selected)}>{cart.includes(selected.id) ? "En tu selección" : "Guardar en mi cesta"}<Icon name={cart.includes(selected.id) ? "check" : "plus"}/></button>
        <span className="srOnly" role="status" aria-live="polite">{cart.includes(selected.id) ? `${fullName(selected)} guardado en tu cesta.` : ""}</span>
        <p className="previewNote">La licencia y las condiciones de uso se comunican antes de habilitar la compra de cada producto.</p>
      </div>
    </div></Dialog>}
  </section>;
}
